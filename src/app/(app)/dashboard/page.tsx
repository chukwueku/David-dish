import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Gamepad2, Lightbulb, Trophy, User, BookCopy } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { AppLogo } from "@/components/app-logo";

const features = [
  {
    title: "Play Game",
    slug: "modules",
    description: "Choose subjects and start your study challenge",
    icon: Gamepad2,
    href: "/dashboard" // Will link to modules page, but for now dashboard
  },
  {
    title: "AI Tutor",
    slug: "tutor",
    description: "Use EcoLearn Pro's AI to explain concepts, solve problems, and more.",
    icon: Lightbulb,
    href: "/tutor"
  },
  {
    title: "Study Guide",
    slug: "study-guide",
    description: "Select a subject to start your personalized study session.",
    icon: BookOpen,
    href: "/modules/microeconomics"
  },
  {
    title: "ECO-Dictionary",
    slug: "tools",
    description: "Flashcards, formulas, and other resources to supplement your learning.",
    icon: BookCopy,
    href: "/dictionary"
  },
  {
    title: "Leaderboard",
    slug: "leaderboard",
    description: "Compete with students worldwide",
    icon: Trophy,
    href: "/leaderboard"
  },
  {
    title: "Profile",
    slug: "profile",
    description: "View your profile and progress",
    icon: User,
    href: "/profile"
  }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-center mb-8">
            <AppLogo className="text-foreground" />
        </div>
      {features.map((feature) => (
        <Card key={feature.slug} className="bg-card/80 backdrop-blur-sm transition-all hover:shadow-lg">
          <Link href={feature.href} className="flex flex-col h-full">
            <CardHeader className="flex-1">
              <div className="flex items-center gap-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                  <div className="flex-1">
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="mt-1">{feature.description}</CardDescription>
                  </div>
              </div>
            </CardHeader>
          </Link>
        </Card>
      ))}
      </div>
    </div>
  );
}
