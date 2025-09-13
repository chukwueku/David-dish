
'use server';

import { getLeaderboardUsers } from "@/services/user";

export async function getLeaderboard() {
    try {
        const users = await getLeaderboardUsers(10);
        return { success: true, data: users };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
