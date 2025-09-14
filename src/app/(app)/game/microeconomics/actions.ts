
'use server';

import { updateUserPoints } from "@/services/user";

export async function saveQuizScore(uid: string, score: number) {
    if (!uid) {
        return { success: false, error: "User not authenticated." };
    }
    try {
        await updateUserPoints(uid, score);
        return { success: true };
    } catch (error) {
        console.error("Error updating points:", error);
        return { success: false, error: "Failed to save score." };
    }
}
