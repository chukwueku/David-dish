
import { db, storage, auth } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, increment, collection, query, orderBy, limit, getDocs, serverTimestamp } from 'firebase/firestore';
import { User, updateProfile } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export interface UserData {
    uid: string;
    email: string | null;
    name: string;
    username: string;
    photoURL?: string;
    points?: number;
    completedModules?: string[];
}

export type AppUser = (User & UserData) | null;

export interface ScoreData {
    id: string;
    userId: string;
    lessonId: string;
    score: number;
    timestamp: Date;
}

export interface LeaderboardEntry extends ScoreData {
    user?: UserData;
}

export async function createUser(uid: string, data: Partial<UserData>) {
    const userRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
        const userData = {
            uid,
            points: 0,
            email: data.email || null,
            name: data.name || 'Anonymous',
            username: data.username || `user${uid.substring(0, 5)}`,
            photoURL: data.photoURL,
        };
        return setDoc(userRef, userData);
    }
    return userDoc.data();
}

export async function getUser(uid:string): Promise<UserData | null> {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
        return userDoc.data() as UserData;
    }
    return null;
}

export async function saveQuizScore(userId: string, lessonId: string, score: number) {
    if (!userId) {
        throw new Error("User not authenticated.");
    }
    const scoreId = `${userId}_${lessonId}_${Date.now()}`;
    const scoreRef = doc(db, 'scores', scoreId);
    await setDoc(scoreRef, {
        userId,
        lessonId,
        score,
        timestamp: serverTimestamp(),
    });

    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
        points: increment(score)
    });
}

export async function getLeaderboardScores(limitCount = 10): Promise<LeaderboardEntry[]> {
    const scoresRef = collection(db, 'scores');
    const q = query(scoresRef, orderBy('score', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    
    const scores: LeaderboardEntry[] = [];
    const userPromises: Promise<UserData | null>[] = [];

    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        scores.push({ id: docSnap.id, ...data } as LeaderboardEntry);
        userPromises.push(getUser(data.userId));
    });

    const users = await Promise.all(userPromises);
    const userMap = new Map<string, UserData>();
    users.forEach(user => {
        if(user) {
            userMap.set(user.uid, user);
        }
    });

    return scores.map(score => ({
        ...score,
        user: userMap.get(score.userId),
    }));
}


export async function uploadProfilePicture(userId: string, file: File): Promise<string> {
    const filePath = `profile-pictures/${userId}/${file.name}`;
    const storageRef = ref(storage, filePath);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
}

export async function updateUserProfile(userId: string, data: { name: string; username: string; photoURL?: string }) {
    const userRef = doc(db, 'users', userId);
    
    const updateData: Partial<UserData> = {
        name: data.name,
        username: data.username,
    };

    if (data.photoURL) {
        updateData.photoURL = data.photoURL;
    }

    await updateDoc(userRef, updateData);

    if (auth.currentUser && auth.currentUser.uid === userId) {
        await updateProfile(auth.currentUser, {
            displayName: data.name,
            photoURL: data.photoURL ?? auth.currentUser.photoURL,
        });
    }
}
