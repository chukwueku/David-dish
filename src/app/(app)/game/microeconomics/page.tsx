
'use client';

import { useState } from "react";
import { notFound } from "next/navigation";
import { MICROECONOMICS_QUESTIONS, STUDY_MODULES } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";

export default function MicroeconomicsGamePage() {
    const module = STUDY_MODULES.find((m) => m.slug === 'microeconomics');
    const questions = MICROECONOMICS_QUESTIONS;

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    if (!module) {
        notFound();
    }

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    const handleNext = () => {
        if (!isAnswered) {
            if (selectedAnswer) {
                if (isCorrect) {
                    setScore(prev => prev + 1);
                }
                setIsAnswered(true);
            }
        } else {
            setIsAnswered(false);
            setSelectedAnswer(null);
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
            } else {
                setIsFinished(true);
            }
        }
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setIsFinished(false);
    };

    if (isFinished) {
        return (
            <div className="flex flex-col items-center justify-center h-full -mt-16 pt-16">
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
                <Card className="w-full max-w-lg text-center mt-6">
                    <CardHeader>
                        <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
                        <CardDescription>You've finished the Microeconomics challenge.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold mb-2">
                            {score} / {questions.length}
                        </p>
                        <p className="text-muted-foreground mb-6">You scored {Math.round((score / questions.length) * 100)}%</p>
                        <div className="flex gap-4 justify-center">
                            <Button onClick={handleRestart}>Play Again</Button>
                            <Button asChild variant="outline">
                                <Link href="/game">Choose another subject</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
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
            
            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                        <span>Microeconomics Challenge</span>
                        <Badge variant="secondary">{currentQuestionIndex + 1} / {questions.length}</Badge>
                    </CardTitle>
                    <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <p className="font-semibold text-lg mb-2">{currentQuestion.unit}</p>
                        <p className="text-xl text-foreground">{currentQuestion.question}</p>
                    </div>

                    <RadioGroup
                        value={selectedAnswer ?? ''}
                        onValueChange={setSelectedAnswer}
                        disabled={isAnswered}
                    >
                        {currentQuestion.options.map((option) => {
                            const isSelected = selectedAnswer === option;
                            const isCorrectAnswer = currentQuestion.correctAnswer === option;
                            let stateClass = '';
                            if (isAnswered && isSelected) {
                                stateClass = isCorrect ? 'bg-green-100 dark:bg-green-900 border-green-500' : 'bg-red-100 dark:bg-red-900 border-red-500';
                            } else if (isAnswered && isCorrectAnswer) {
                                stateClass = 'bg-green-100 dark:bg-green-900 border-green-500';
                            }

                            return (
                                <Label key={option} className={cn("flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer", stateClass, !isAnswered && "hover:bg-muted/50")}>
                                    <RadioGroupItem value={option} id={option} />
                                    <span className="flex-1">{option}</span>
                                    {isAnswered && isSelected && isCorrect && <CheckCircle className="text-green-600" />}
                                    {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-600" />}
                                    {isAnswered && !isSelected && isCorrectAnswer && <CheckCircle className="text-green-600" />}
                                </Label>
                            );
                        })}
                    </RadioGroup>

                    <Button onClick={handleNext} disabled={!selectedAnswer} className="w-full">
                        {isAnswered ? (currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz') : 'Check Answer'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');
