'use client';

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import { MICROECONOMICS_STRUCTURE, STUDY_MODULES } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import { saveQuizScore } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

type Question = {
    question: string;
    options: string[];
    correctAnswer: string;
};

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};


const Quiz = ({ questions, lessonTitle, onRestart, userId }: { questions: Question[], lessonTitle: string, onRestart: () => void, userId: string | undefined }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
    const { toast } = useToast();

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    useEffect(() => {
        if (currentQuestion) {
            setShuffledOptions(shuffleArray(currentQuestion.options));
        }
    }, [currentQuestion]);

    const handleFinish = async () => {
        // const pointsEarned = score;
        // if (pointsEarned > 0 && userId) {
        //     const response = await saveQuizScore(userId, lessonTitle, pointsEarned);
        //     if (response.success) {
        //         toast({
        //             title: "Score Saved!",
        //             description: `You earned ${pointsEarned} points!`,
        //         });
        //     } else {
        //         toast({
        //             variant: 'destructive',
        //             title: "Error",
        //             description: response.error,
        //         });
        //     }
        // }
        setIsFinished(true);
    };

    const handleNext = () => {
        if (!isAnswered) {
            if (selectedAnswer) {
                if (isCorrect) {
                    setScore(prev => prev + 10);
                }
                setIsAnswered(true);
            }
        } else {
            setIsAnswered(false);
            setSelectedAnswer(null);
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
            } else {
                handleFinish();
            }
        }
    };

    const handleQuizRestart = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setIsFinished(false);
        if (questions.length > 0) {
            setShuffledOptions(shuffleArray(questions[0].options));
        }
    };
    
    const handleRestartAndChooseLesson = () => {
        handleQuizRestart();
        onRestart();
    }


    if (isFinished) {
        return (
            <Card className="w-full max-w-lg text-center mt-6">
                <CardHeader>
                    <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
                    <CardDescription>{lessonTitle}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold mb-2">
                        {score} / {questions.length * 10}
                    </p>
                    <p className="text-muted-foreground mb-6">You answered {score / 10} out of {questions.length} questions correctly!</p>
                    <div className="flex gap-4 justify-center">
                        <Button onClick={handleQuizRestart}>Play Again</Button>
                        <Button asChild variant="outline" onClick={handleRestartAndChooseLesson}>
                            <Link href="#">Choose another lesson</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }
    
    if (!currentQuestion) {
        return (
             <Card className="w-full max-w-lg text-center mt-6">
                <CardHeader>
                    <CardTitle className="text-2xl">Loading Quiz...</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Please wait while we prepare your questions.</p>
                </CardContent>
            </Card>
        )
    }

    const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');

    return (
        <Card className="w-full max-w-2xl mx-auto mt-6">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>{lessonTitle}</span>
                    <Badge variant="secondary">{currentQuestionIndex + 1} / {questions.length}</Badge>
                </CardTitle>
                <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="mt-2" />
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <p className="text-xl text-foreground">{currentQuestion.question}</p>
                </div>
                <RadioGroup
                    value={selectedAnswer ?? ''}
                    onValueChange={setSelectedAnswer}
                    disabled={isAnswered}
                >
                    {shuffledOptions.map((option) => {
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
    );
}


export default function MicroeconomicsGamePage() {
    const module = STUDY_MODULES.find((m) => m.slug === 'microeconomics');
    const [selectedLesson, setSelectedLesson] = useState<{title: string, questions: Question[]} | null>(null);
    const { user } = useAuth();

    if (!module) {
        notFound();
    }
    
    const handleStartQuiz = (lesson: {title: string, questions: Question[], questionCount: number}) => {
        if(lesson.questionCount > 0) {
            const shuffledQuestions = shuffleArray(lesson.questions);
            setSelectedLesson({title: lesson.title, questions: shuffledQuestions});
        }
    }

    const handleRestart = () => {
        setSelectedLesson(null);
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

            {selectedLesson ? (
                <div className="flex justify-center">
                    <Quiz questions={selectedLesson.questions} lessonTitle={selectedLesson.title} onRestart={handleRestart} userId={user?.uid} />
                </div>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Microeconomics Challenge</CardTitle>
                        <CardDescription>Select a lesson to start the quiz.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full" defaultValue={MICROECONOMICS_STRUCTURE[0].id}>
                            {MICROECONOMICS_STRUCTURE.map(unit => (
                                <AccordionItem value={unit.id} key={unit.id}>
                                    <AccordionTrigger className="text-xl font-semibold">{unit.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="flex flex-col gap-2 pl-4">
                                            {unit.lessons.map(lesson => (
                                                <button
                                                    key={lesson.id}
                                                    onClick={() => handleStartQuiz(lesson)}
                                                    disabled={lesson.questionCount === 0}
                                                    className="flex justify-between items-center text-left p-4 rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    <div>
                                                        <p className="font-medium text-lg">{lesson.title}</p>
                                                        <p className="text-sm text-muted-foreground">{lesson.questionCount} questions</p>
                                                    </div>
                                                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                                                </button>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
