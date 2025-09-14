

import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, updateDoc, increment, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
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

export async function createUser(uid: string, data: Omit<UserData, 'uid'>) {
    return setDoc(doc(db, 'users', uid), {
        uid,
        points: 0,
        ...data,
    });
}

export async function getUser(uid:string): Promise<UserData | null> {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
        return userDoc.data() as UserData;
    }
    return null;
}

export async function updateUserPoints(uid: string, points: number) {
    const userRef = doc(db, 'users', uid);
    return updateDoc(userRef, {
        points: increment(points)
    });
}

export async function getLeaderboardUsers(limitCount = 10): Promise<UserData[]> {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, orderBy('points', 'desc'), limit(limitCount));
    const querySnapshot = await getDocs(q);
    const users: UserData[] = [];
    querySnapshot.forEach((doc) => {
        users.push({ uid: doc.id, ...doc.data() } as UserData);
    });
    return users;
}
