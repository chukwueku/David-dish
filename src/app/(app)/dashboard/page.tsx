import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { STUDY_MODULES } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Welcome to EcoLearn Pro</h1>
        <p className="text-muted-foreground">Your journey to mastering economics starts here.</p>
      </div>
      
      <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Study Modules</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {STUDY_MODULES.map((module) => (
                <Card key={module.slug} className="flex flex-col transition-all hover:shadow-lg">
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <div className="bg-muted p-3 rounded-full">
                            <module.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle>{module.title}</CardTitle>
                            <CardDescription className="mt-1 line-clamp-3">{module.description}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="mt-auto">
                    <Button asChild className="w-full bg-primary/90 hover:bg-primary text-primary-foreground">
                        <Link href={`/modules/${module.slug}`}>
                            Start Learning <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
                </Card>
            ))}
            </div>
        </div>
      </div>
    </>
  );
}
