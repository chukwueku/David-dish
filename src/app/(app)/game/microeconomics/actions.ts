
'use server';

import { saveQuizScore as saveScoreToDb } from "@/services/user";

export async function saveQuizScore(uid: string, lessonId: string, score: number) {
    if (!uid) {
        return { success: false, error: "User not authenticated." };
    }
    try {
        await saveScoreToDb(uid, lessonId, score);
        return { success: true };
    } catch (error) {
        console.error("Error saving score:", error);
        return { success: false, error: "Failed to save score." };
    }
}
