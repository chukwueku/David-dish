import { STUDY_MODULES } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function StudyGuidesPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Study Guides</h1>
          <p className="text-muted-foreground mt-2">Select a subject to start your personalized study session.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STUDY_MODULES.map((module) => (
          <Card key={module.slug} className="bg-card/80 backdrop-blur-sm transition-all hover:shadow-lg hover:-translate-y-1">
            <Link href={`/study-guides/${module.slug}`} className="flex flex-col h-full p-6">
                <div className="flex items-center gap-4">
                    <div className="bg-muted p-3 rounded-full">
                        <module.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                        <CardTitle className="text-xl">{module.title}</CardTitle>
                        <CardDescription className="mt-1">{module.description}</CardDescription>
                    </div>
                </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
