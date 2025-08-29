import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function CaseStudiesPage() {
    return (
        <div className="flex items-center justify-center h-full -mt-16">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                        <Briefcase className="h-12 w-12 text-muted-foreground" />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-2xl">Case Studies Coming Soon</CardTitle>
                    <p className="text-muted-foreground mt-2">
                        We are curating real-world case studies to help you connect theory with practice. Check back soon!
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
