'use server';

import { getLeaderboardScores } from "@/services/user";

export async function getLeaderboard(limit = 10, sort = 'desc') {
    try {
        const scores = await getLeaderboardScores(limit, sort);
        return { success: true, data: scores };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
