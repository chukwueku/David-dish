'use server';

import { getScores, getAllUsers, UserData } from "@/services/user";

export async function getLeaderboard(limit = 10) {
    try {
        const [scores, users] = await Promise.all([getScores(), getAllUsers()]);
        
        const usersMap = new Map<string, UserData>();
        users.forEach(user => usersMap.set(user.uid, user));

        const userScores: { [userId: string]: { totalScore: number } } = {};
        scores.forEach(entry => {
            if (!userScores[entry.userId]) {
                userScores[entry.userId] = { totalScore: 0 };
            }
            userScores[entry.userId].totalScore += entry.score;
        });
        
        const aggregatedLeaderboard = Object.entries(userScores)
            .map(([userId, { totalScore }]) => ({
                id: userId,
                userId: userId,
                score: totalScore,
                user: usersMap.get(userId),
            }))
            .filter(item => item.user) // Filter out entries where user data might be missing
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((item, index) => ({
                ...item,
                rank: index + 1
            }));

        return { success: true, data: aggregatedLeaderboard };
    } catch (error) {
        console.error("Failed to get leaderboard:", error);
        return { success: false, error: "There was an error fetching the leaderboard." };
    }
}
