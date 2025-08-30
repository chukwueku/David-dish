
'use server';

import { updateUserPoints } from "@/services/user";
import { auth } from "@/lib/firebase";

export async function saveQuizScore(score: number) {
    const user = auth.currentUser;
    if (user) {
        try {
            await updateUserPoints(user.uid, score);
            return { success: true };
        } catch (error) {
            console.error("Error updating points:", error);
            return { success: false, error: "Failed to save score." };
        }
    }
    return { success: false, error: "User not authenticated." };
}
