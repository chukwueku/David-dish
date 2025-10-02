'use server';

import { db, storage, auth } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, increment, collection, query, orderBy, limit, getDocs, serverTimestamp, where } from 'firebase/firestore';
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

export interface LeaderboardEntry {
    userId: string;
    score: number;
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
    if (!uid) return null;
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

// Fetches all scores. User data will be joined in the server action.
export async function getScores(limitCount = 200): Promise<Omit<ScoreData, 'id'>[]> {
    const scoresRef = collection(db, 'scores');
    const q = query(scoresRef, orderBy('timestamp', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            userId: data.userId,
            lessonId: data.lessonId,
            score: data.score,
            timestamp: data.timestamp.toDate(),
        }
    });
}

export async function getAllUsers(): Promise<UserData[]> {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);
    return querySnapshot.docs.map(doc => doc.data() as UserData);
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
    
    // Check if username is already taken
    if (data.username) {
        const usernameQuery = query(collection(db, 'users'), where("username", "==", data.username));
        const usernameSnapshot = await getDocs(usernameQuery);
        if (!usernameSnapshot.empty && usernameSnapshot.docs[0].id !== userId) {
            throw new Error("Username is already taken.");
        }
    }

    const updateData: Partial<Omit<UserData, 'uid' | 'email'>> = {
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
