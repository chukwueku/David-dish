
import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, increment, collection, query, orderBy, limit, getDocs, serverTimestamp, where } from 'firebase/firestore';
import { User } from 'firebase/auth';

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

export async function createUser(uid: string, data: Omit<UserData, 'uid'>) {
    const userRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userRef);

    // Only create user if they don't exist
    if (!userDoc.exists()) {
        return setDoc(userRef, {
            uid,
            points: 0,
            ...data,
        });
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
    const scoreId = `${userId}_${lessonId}_${Date.now()}`;
    const scoreRef = doc(db, 'scores', scoreId);
    await setDoc(scoreRef, {
        userId,
        lessonId,
        score,
        timestamp: serverTimestamp(),
    });

    // Also update the total points on the user document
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

    querySnapshot.forEach((doc) => {
        const data = doc.data();
        scores.push({ id: doc.id, ...data } as LeaderboardEntry);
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
