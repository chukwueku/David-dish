'use server';

import { getLeaderboardScores } from "@/services/user";

export async function getLeaderboard(limit = 10) {
    try {
        const scores = await getLeaderboardScores(limit);
        
        // Aggregate scores on the server
        const userScores: { [userId: string]: { user: any, totalScore: number } } = {};
        scores.forEach(entry => {
            if (!userScores[entry.userId]) {
                userScores[entry.userId] = { user: entry.user, totalScore: 0 };
            }
            userScores[entry.userId].totalScore += entry.score;
        });
        
        const aggregatedLeaderboard = Object.values(userScores)
            .sort((a, b) => b.totalScore - a.totalScore)
            .slice(0, limit)
            .map((item, index) => ({
                id: item.user.uid,
                userId: item.user.uid,
                score: item.totalScore,
                user: item.user,
                rank: index + 1
            }));

        return { success: true, data: aggregatedLeaderboard };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
