
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth, useUser } from "@/hooks/use-auth";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EditProfileDialog } from "@/components/edit-profile-dialog";

export default function ProfilePage() {
    const { user, refreshUser } = useAuth();
    const router = useRouter();
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };

    if (!user) {
        return null;
    }

    return (
        <>
            <div className="flex items-center justify-center h-full -mt-16">
                <Card className="w-full max-w-md p-6">
                    <CardHeader className="items-center text-center">
                        <Avatar className="h-24 w-24 mb-4">
                            <AvatarImage src={user.photoURL ?? "https://picsum.photos/100"} data-ai-hint="person avatar" alt="User Avatar" />
                            <AvatarFallback>{user.name?.charAt(0) ?? 'U'}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl">{user.name}</CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                    </CardHeader>
                    <CardContent className="mt-4">
                        <div className="space-y-4">
                           <div className="flex justify-between items-center">
                               <span className="text-muted-foreground">Username</span>
                               <span className="font-semibold">@{user.username}</span>
                           </div>
                           <div className="flex justify-between items-center">
                               <span className="text-muted-foreground">Points</span>
                               <span className="font-semibold">{user.points ?? 0}</span>
                           </div>
                           <div className="flex justify-between items-center">
                               <span className="text-muted-foreground">Rank</span>
                               <span className="font-semibold">#--</span>
                           </div>
                           <div className="flex justify-between items-center">
                               <span className="text-muted-foreground">Modules Completed</span>
                               <span className="font-semibold">{user.completedModules?.length ?? 0}</span>
                           </div>
                           {/* <Button variant="outline" className="w-full mt-4" onClick={() => setIsEditDialogOpen(true)}>Edit Profile</Button> */}
                           <Button variant="ghost" className="w-full" onClick={handleLogout}>Log Out</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            {/* {isEditDialogOpen && user && (
              <EditProfileDialog
                user={user}
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                onUpdate={refreshUser}
              />
            )} */}
        </>
    );
}
