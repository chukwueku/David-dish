
'use client';

import { useEffect, useState } from "react";
import { getLeaderboard } from "./actions";
import { UserData } from "@/services/user";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const TrophyIcon = ({ rank }: { rank: number }) => {
    let colorClass = "";
    switch (rank) {
        case 1:
            colorClass = "text-yellow-500";
            break;
        case 2:
            colorClass = "text-gray-400";
            break;
        case 3:
            colorClass = "text-yellow-700";
            break;
        default:
            return null;
    }
    return <Trophy className={`h-5 w-5 ${colorClass}`} />;
}

export default function LeaderboardPage() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchLeaderboard = async () => {
            setIsLoading(true);
            const result = await getLeaderboard();
            if (result.success && result.data) {
                setUsers(result.data);
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: result.error || 'Failed to load leaderboard.',
                });
            }
            setIsLoading(false);
        };

        fetchLeaderboard();
    }, [toast]);

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Leaderboard</CardTitle>
                    <CardDescription>See who's at the top of their game. Scores are updated based on quiz performance.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex items-center justify-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-16 text-center">Rank</TableHead>
                                    <TableHead>Player</TableHead>
                                    <TableHead className="text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.map((user, index) => (
                                    <TableRow key={user.uid} className={index < 3 ? 'font-bold bg-muted/50' : ''}>
                                        <TableCell className="text-center text-lg">
                                            <div className="flex items-center justify-center gap-2">
                                                {index + 1}
                                                {index < 3 && <TrophyIcon rank={index + 1} />}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    <AvatarImage src={user.photoURL ?? `https://picsum.photos/seed/${user.uid}/100`} data-ai-hint="person avatar" />
                                                    <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{user.name}</p>
                                                    <p className="text-sm text-muted-foreground">@{user.username}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right text-lg">{user.points ?? 0}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
