
'use server';

import { getLeaderboard as getLeaderboardData, UserData } from "@/services/user";

export async function getLeaderboard(limit = 10): Promise<{ success: boolean; data?: (UserData & { rank: number })[]; error?: string }> {
    try {
        const users = await getLeaderboardData(limit);
        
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
