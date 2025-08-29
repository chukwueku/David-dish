
import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, DocumentSnapshot } from 'firebase/firestore';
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

export type AppUser = User & UserData;

export async function createUser(uid: string, data: Omit<UserData, 'uid'>) {
    return setDoc(doc(db, 'users', uid), {
        uid,
        ...data,
    });
}

export async function getUser(uid: string): Promise<UserData | null> {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
        return userDoc.data() as UserData;
    }
    return null;
}
