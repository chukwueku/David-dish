
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Crown, Trophy } from "lucide-react";
import { useUser } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';
import { getLeaderboardUsers, UserData } from '@/services/user';
import { useToast } from '@/hooks/use-toast';

const RankIcon = ({ rank }: { rank: number }) => {
  if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Trophy className="h-5 w-5 text-orange-400" />;
  return <span className="text-muted-foreground font-medium w-5 text-center">{rank}</span>;
};

const LoadingSkeleton = () => (
    <TableRow>
        <TableCell>
            <div className="flex items-center justify-center">
                <Skeleton className="h-5 w-5" />
            </div>
        </TableCell>
        <TableCell>
            <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="flex flex-col space-y-2">
                    <Skeleton className="h-4 w-[150px]" />
                </div>
            </div>
        </TableCell>
        <TableCell className="text-right">
            <Skeleton className="h-4 w-[50px] ml-auto" />
        </TableCell>
    </TableRow>
);


export default function LeaderboardPage() {
    const [leaderboard, setLeaderboard] = useState<UserData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const currentUser = useUser();
    const { toast } = useToast();

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                setIsLoading(true);
                const users = await getLeaderboardUsers();
                setLeaderboard(users);
            } catch (error) {
                console.error("Failed to fetch leaderboard:", error);
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'Could not load leaderboard data. Please try again later.',
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchLeaderboard();
    }, [toast]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-muted p-3 rounded-full">
                        <Crown className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-3xl">Leaderboard</CardTitle>
                        <CardDescription className="text-base mt-1">See who's at the top of the study game.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">Rank</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead className="text-right">Points</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <>
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                                <LoadingSkeleton />
                            </>
                        ) : (
                            leaderboard.map((user, index) => (
                                <TableRow key={user.uid} className={user.uid === currentUser?.uid ? 'bg-secondary' : ''}>
                                    <TableCell>
                                        <div className="flex items-center justify-center">
                                            <RankIcon rank={index + 1} />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={user.photoURL ?? `https://i.pravatar.cc/150?u=${user.uid}`} data-ai-hint="person avatar" alt={user.name} />
                                                <AvatarFallback>{user.name?.charAt(0) ?? 'U'}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{user.name}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold">{(user.points ?? 0).toLocaleString()}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
