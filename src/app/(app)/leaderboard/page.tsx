
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Crown, Medal, Trophy } from "lucide-react";

const leaderboardData = {
  weekly: [
    { rank: 1, name: "Sophia Chen", points: 1250, avatar: "https://i.pravatar.cc/150?img=1" },
    { rank: 2, name: "Liam O'Connor", points: 1100, avatar: "https://i.pravatar.cc/150?img=2" },
    { rank: 3, name: "Ava Garcia", points: 980, avatar: "https://i.pravatar.cc/150?img=3" },
    { rank: 4, name: "Noah Patel", points: 850, avatar: "https://i.pravatar.cc/150?img=4" },
    { rank: 15, name: "Alex Doe", points: 450, avatar: "https://picsum.photos/100", isCurrentUser: true },
    { rank: 5, name: "Isabella Kim", points: 720, avatar: "https://i.pravatar.cc/150?img=5" },
    { rank: 6, name: "Mason Williams", points: 680, avatar: "https://i.pravatar.cc/150?img=6" },
  ],
  monthly: [
    { rank: 1, name: "Liam O'Connor", points: 4800, avatar: "https://i.pravatar.cc/150?img=2" },
    { rank: 2, name: "Sophia Chen", points: 4500, avatar: "https://i.pravatar.cc/150?img=1" },
    { rank: 3, name: "Noah Patel", points: 4200, avatar: "https://i.pravatar.cc/150?img=4" },
    { rank: 4, name: "Ava Garcia", points: 3900, avatar: "https://i.pravatar.cc/150?img=3" },
    { rank: 28, name: "Alex Doe", points: 1250, avatar: "https://picsum.photos/100", isCurrentUser: true },
    { rank: 5, name: "Isabella Kim", points: 3500, avatar: "https://i.pravatar.cc/150?img=5" },
    { rank: 6, name: "James Johnson", points: 3300, avatar: "https://i.pravatar.cc/150?img=7" },
  ],
  allTime: [
    { rank: 1, name: "Ethan Martinez", points: 25000, avatar: "https://i.pravatar.cc/150?img=8" },
    { rank: 2, name: "Liam O'Connor", points: 23500, avatar: "https://i.pravatar.cc/150?img=2" },
    { rank: 3, name: "Sophia Chen", points: 22000, avatar: "https://i.pravatar.cc/150?img=1" },
    { rank: 4, name: "Olivia Brown", points: 21000, avatar: "https://i.pravatar.cc/150?img=9" },
    { rank: 42, name: "Alex Doe", points: 1250, avatar: "https://picsum.photos/100", isCurrentUser: true },
    { rank: 5, name: "Noah Patel", points: 19500, avatar: "https://i.pravatar.cc/150?img=4" },
    { rank: 6, name: "Ava Garcia", points: 18000, avatar: "https://i.pravatar.cc/150?img=3" },
  ],
};

type LeaderboardPeriod = keyof typeof leaderboardData;

const RankIcon = ({ rank }: { rank: number }) => {
  if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Trophy className="h-5 w-5 text-orange-400" />;
  return <span className="text-muted-foreground font-medium w-5 text-center">{rank}</span>;
};


export default function LeaderboardPage() {
    const [activeTab, setActiveTab] = useState<LeaderboardPeriod>('weekly');

    const sortedData = leaderboardData[activeTab].sort((a, b) => a.rank - b.rank);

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
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as LeaderboardPeriod)} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="weekly">This Week</TabsTrigger>
                        <TabsTrigger value="monthly">This Month</TabsTrigger>
                        <TabsTrigger value="allTime">All Time</TabsTrigger>
                    </TabsList>
                    <TabsContent value={activeTab}>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[80px]">Rank</TableHead>
                                    <TableHead>Student</TableHead>
                                    <TableHead className="text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sortedData.map((user) => (
                                    <TableRow key={user.name} className={user.isCurrentUser ? 'bg-secondary' : ''}>
                                        <TableCell>
                                            <div className="flex items-center justify-center">
                                                <RankIcon rank={user.rank} />
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarImage src={user.avatar} data-ai-hint="person avatar" alt={user.name} />
                                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="font-medium">{user.name}</span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right font-semibold">{user.points.toLocaleString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
