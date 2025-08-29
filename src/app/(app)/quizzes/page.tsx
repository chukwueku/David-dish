import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare } from "lucide-react";

export default function QuizzesPage() {
    return (
        <div className="flex items-center justify-center h-full -mt-16">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                        <CheckSquare className="h-12 w-12 text-muted-foreground" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-2xl">Interactive Quizzes Coming Soon</CardTitle>
                    <p className="text-muted-foreground mt-2">
                        Get ready to test your knowledge with practice quizzes and flashcards. This feature is currently in development.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
