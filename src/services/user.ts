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
    // 1. Add a new document to the 'scores' collection for this quiz attempt
    const scoreRef = doc(collection(db, 'scores'));
    await setDoc(scoreRef, {
        userId,
        lessonId,
        score,
        timestamp: serverTimestamp(),
    });

    // 2. Atomically increment the user's total points in the 'users' collection
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
        points: increment(score)
    });
}

export async function getLeaderboardUsers(limitCount = 10): Promise<UserData[]> {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, orderBy('points', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);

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
