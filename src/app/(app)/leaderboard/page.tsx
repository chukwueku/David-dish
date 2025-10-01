'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Loader2 } from "lucide-react";
import { getLeaderboard } from "./actions";
import { LeaderboardEntry } from '@/services/user';
import { useToast } from '@/hooks/use-toast';

export default function LeaderboardPage() {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchLeaderboard = async () => {
            setIsLoading(true);
            const result = await getLeaderboard();
            if (result.success && result.data) {
                // Aggregate scores for each user
                const userScores: { [userId: string]: { user: any, totalScore: number } } = {};
                result.data.forEach(entry => {
                    if (!userScores[entry.userId]) {
                        userScores[entry.userId] = { user: entry.user, totalScore: 0 };
                    }
                    userScores[entry.userId].totalScore += entry.score;
                });
                
                const aggregatedLeaderboard = Object.values(userScores)
                    .sort((a, b) => b.totalScore - a.totalScore)
                    .slice(0, 10);

                setLeaderboard(aggregatedLeaderboard.map((item, index) => ({
                    id: item.user.uid,
                    userId: item.user.uid,
                    lessonId: 'all',
                    score: item.totalScore,
                    timestamp: new Date(),
                    user: item.user
                })));

            } else {
                toast({
                    variant: "destructive",
                    title: "Failed to load leaderboard",
                    description: result.error,
                });
            }
            setIsLoading(false);
        };
        fetchLeaderboard();
    }, [toast]);

    const getTrophyColor = (rank: number) => {
        switch (rank) {
            case 0: return "text-yellow-400";
            case 1: return "text-gray-400";
            case 2: return "text-yellow-600";
            default: return "text-muted-foreground";
        }
    }

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Trophy className="h-10 w-10 text-primary" />
                        <div>
                            <CardTitle className="text-3xl">Leaderboard</CardTitle>
                            <CardDescription>See how you rank against other top learners.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin" />
                        </div>
                    ) : leaderboard.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-1/6 text-center">Rank</TableHead>
                                    <TableHead className="w-1/2">Player</TableHead>
                                    <TableHead className="w-1/3 text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {leaderboard.map((entry, index) => (
                                    <TableRow key={entry.id}>
                                        <TableCell className="text-center">
                                            <div className="flex items-center justify-center">
                                                <Trophy className={`h-6 w-6 ${getTrophyColor(index)}`} />
                                                <span className="ml-2 font-bold text-lg">{index + 1}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    <AvatarImage src={entry.user?.photoURL ?? `https://picsum.photos/seed/${entry.userId}/40`} data-ai-hint="person avatar" />
                                                    <AvatarFallback>{entry.user?.name?.charAt(0) ?? 'U'}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold">{entry.user?.name}</p>
                                                    <p className="text-sm text-muted-foreground">@{entry.user?.username}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right font-bold text-lg">{entry.score}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="text-center py-16 text-muted-foreground">
                            <p>No scores on the leaderboard yet.</p>
                            <p>Complete a quiz to get started!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
