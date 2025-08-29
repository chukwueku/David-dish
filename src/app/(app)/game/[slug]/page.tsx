import { notFound } from "next/navigation";
import { STUDY_MODULES } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { redirect } from 'next/navigation';

export default function GameSubjectPage({ params }: { params: { slug: string } }) {
    if (params.slug === 'microeconomics') {
        redirect('/game/microeconomics');
    }
    
    const module = STUDY_MODULES.find((m) => m.slug === params.slug);

    if (!module) {
        notFound();
    }

    return (
        <div className="space-y-6">
             <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                          <Link href="/dashboard">Dashboard</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                          <Link href="/game">Game Hub</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>{module.title} Game</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center justify-center h-full -mt-16 pt-16">
                <Card className="w-full max-w-lg text-center">
                    <CardHeader>
                        <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                             <module.icon className="h-12 w-12 text-muted-foreground" />
                        </div>
                         <CardTitle className="text-2xl mt-4">Game: {module.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mt-2">
                            The game for this subject is not yet available. Please check back later!
                        </p>
                        <Button asChild className="mt-6">
                            <Link href="/game">Choose another subject</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
