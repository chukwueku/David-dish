'use server';

import { UserData } from "@/services/user";
import { adminDb } from '@/lib/firebase-server';

export async function getLeaderboard(limit = 10): Promise<{ success: boolean; data?: (UserData & { rank: number })[]; error?: string }> {
    try {
        const usersRef = adminDb.collection('users');
        const querySnapshot = await usersRef.orderBy('points', 'desc').limit(limit).get();
        
        const users = querySnapshot.docs.map(doc => doc.data() as UserData);

        const rankedUsers = users.map((user, index) => ({
            ...user,
            rank: index + 1
        }));

        return { success: true, data: rankedUsers };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
