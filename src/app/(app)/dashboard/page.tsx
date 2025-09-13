import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Gamepad2, Lightbulb, User, BookCopy, Trophy, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { EconEduLogo } from "@/components/app-logo";

const features = [
  {
    title: "Play Game / Quizzes",
    slug: "game",
    description: "Choose a subject and test your knowledge with quizzes.",
    icon: Gamepad2,
    href: "/game"
  },
  {
    title: "Leaderboard",
    slug: "leaderboard",
    description: "See how you rank against other students.",
    icon: Trophy,
    href: "/leaderboard"
  },
  {
    title: "AI Tutor",
    slug: "tutor",
    description: "Use our AI to explain concepts, solve problems, and more.",
    icon: Lightbulb,
    href: "/tutor"
  },
  {
    title: "Study Guides",
    slug: "study-guides",
    description: "Select a subject to start your personalized study session.",
    icon: BookOpen,
    href: "/study-guides"
  },
  {
    title: "ECO-Dictionary",
    slug: "dictionary",
    description: "Look up economic terms and definitions.",
    icon: BookCopy,
    href: "/dictionary"
  },
  {
    title: "Profile",
    slug: "profile",
    description: "View your profile and progress.",
    icon: User,
    href: "/profile"
  }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-center mb-8">
            <EconEduLogo className="text-foreground" />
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
