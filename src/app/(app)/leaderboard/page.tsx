import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
    return (
        <div className="flex items-center justify-center h-full -mt-16">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                        <Trophy className="h-12 w-12 text-muted-foreground" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-2xl">Leaderboard Coming Soon</CardTitle>
                    <p className="text-muted-foreground mt-2">
                        Compete with students worldwide. This feature is currently in development.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}