import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
    return (
        <div className="flex items-center justify-center h-full -mt-16">
            <Card className="w-full max-w-md p-6">
                <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src="https://picsum.photos/100" data-ai-hint="person avatar" alt="User Avatar" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl">Alex Doe</CardTitle>
                    <CardDescription>alex.doe@example.com</CardDescription>
                </CardHeader>
                <CardContent className="mt-4">
                    <div className="space-y-4">
                       <div className="flex justify-between items-center">
                           <span className="text-muted-foreground">Points</span>
                           <span className="font-semibold">1,250</span>
                       </div>
                       <div className="flex justify-between items-center">
                           <span className="text-muted-foreground">Rank</span>
                           <span className="font-semibold">#42</span>
                       </div>
                       <div className="flex justify-between items-center">
                           <span className="text-muted-foreground">Modules Completed</span>
                           <span className="font-semibold">3</span>
                       </div>
                       <Button variant="outline" className="w-full mt-4">Edit Profile</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}