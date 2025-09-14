
'use server';

import { getLeaderboardScores } from "@/services/user";

export async function getLeaderboard() {
    try {
        const scores = await getLeaderboardScores(10);
        return { success: true, data: scores };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
