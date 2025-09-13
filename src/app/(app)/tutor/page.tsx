'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getExplanation, getSolution, getReadings, getAdvancedSolution } from './actions';
import { Loader2, Volume2 } from 'lucide-react';
import { ExplainEconomicConceptOutput } from '@/ai/flows/explain-economic-concept';
import { SolveEconomicsProblemOutput, AdvancedSolveEconomicsProblemOutput } from '@/ai/flows/solve-economics-problem';
import { SuggestFurtherReadingsOutput } from '@/ai/flows/suggest-further-readings';

type TutorMode = 'explain' | 'solve' | 'suggest' | 'advanced-solve';

export default function TutorPage() {
    const [mode, setMode] = useState<TutorMode>('explain');
    const [input, setInput] = useState('');
    const [context, setContext] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ExplainEconomicConceptOutput | SolveEconomicsProblemOutput | SuggestFurtherReadingsOutput | AdvancedSolveEconomicsProblemOutput | null>(null);
    const [audioSrc, setAudioSrc] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (audioSrc) {
            audioRef.current = new Audio(audioSrc);
        } else {
            audioRef.current = null;
        }
    }, [audioSrc]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        setIsLoading(true);
        setResult(null);
        setAudioSrc(null);

        let response;
        try {
            if (mode === 'explain') {
                response = await getExplanation({ concept: input });
            } else if (mode === 'solve') {
                response = await getSolution({ problem: input });
            } else if (mode === 'advanced-solve') {
                response = await getAdvancedSolution({ problem: input, context: context });
            } else {
                response = await getReadings({ topic: input });
            }

            if (response.success && response.data) {
                setResult(response.data);
                if (mode === 'explain' && 'audioExplanation' in response.data && response.data.audioExplanation) {
                  setAudioSrc(response.data.audioExplanation);
                }
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: response.error,
                });
            }
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'An unexpected error occurred',
                description: 'Please try again later.',
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const playAudio = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(err => {
                console.error("Audio play failed:", err);
                toast({
                    variant: 'destructive',
                    title: 'Audio Error',
                    description: 'Could not play audio.',
                });
            });
        }
    };

    const renderResult = () => {
        if (!result) return null;

        if (mode === 'explain') {
            const data = result as ExplainEconomicConceptOutput;
            return (
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-xl font-semibold">Explanation</h3>
                        {audioSrc && (
                            <Button variant="outline" size="icon" onClick={playAudio} aria-label="Play audio explanation">
                                <Volume2 className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                    <div className="whitespace-pre-wrap leading-relaxed">{data.explanation}</div>
                </div>
            );
        }
        if (mode === 'solve') {
            const data = result as SolveEconomicsProblemOutput;
            return (
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold mb-2">Solution</h3>
                    <p className="leading-relaxed whitespace-pre-wrap">{data.explanation}</p>
                    {data.solutionImage && (
                        <div className="p-4 bg-gray-900 rounded-lg">
                            <Image 
                                src={data.solutionImage} 
                                alt="Mathematical solution" 
                                width={800} 
                                height={400} 
                                className="w-full h-auto"
                            />
                        </div>
                    )}
                </div>
            );
        }
        if (mode === 'advanced-solve') {
            const data = result as AdvancedSolveEconomicsProblemOutput;
            return (
                <div className="space-y-4">
                    <div>
                        <h3 className="text-xl font-semibold mb-2">Advanced Solution</h3>
                         {data.model && (
                            <div className="mb-4">
                                <h4 className="font-semibold">Model:</h4>
                                <div className="whitespace-pre-wrap leading-relaxed">
                                   {data.model}
                                </div>
                            </div>
                        )}
                        {data.assumptions && (
                            <div className="mb-4">
                                <h4 className="font-semibold">Assumptions:</h4>
                                <div className="whitespace-pre-wrap leading-relaxed">
                                    {data.assumptions}
                                </div>
                            </div>
                        )}
                        <div>
                            <h4 className="font-semibold">Step-by-step Solution:</h4>
                            <div className="whitespace-pre-wrap leading-relaxed">
                                {data.solution}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
        if (mode === 'suggest') {
            const data = result as SuggestFurtherReadingsOutput;
            return (
                <div>
                    <h3 className="text-xl font-semibold mb-2">Further Readings</h3>
                    <ul className="list-disc pl-5 space-y-2">
                        {data.readings.map((reading, index) => (
                            <li key={index} className="leading-relaxed whitespace-pre-wrap">
                                {reading}
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }
        return null;
    };
    
    const placeholders = {
        explain: "e.g., 'Law of Supply and Demand'",
        solve: "e.g., 'Calculate the price elasticity of demand if...' or provide an equation.",
        suggest: "e.g., 'Behavioral Economics'",
        'advanced-solve': "e.g., 'Using the provided dataset, run a regression to determine the effect of interest rates on GDP...'",
    };

    const handleModeChange = (value: string) => {
        setMode(value as TutorMode);
        setInput('');
        setContext('');
        setResult(null);
        setAudioSrc(null);
    }

    return (
        <div className="grid md:grid-cols-2 gap-8 items-start">
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Tutor</CardTitle>
                    <CardDescription>Get instant help with economic concepts, problems, and more.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        <Tabs value={mode} onValueChange={handleModeChange} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
                                <TabsTrigger value="explain" className="py-2">Explain</TabsTrigger>
                                <TabsTrigger value="solve" className="py-2">Solve</TabsTrigger>
                                <TabsTrigger value="advanced-solve" className="py-2">Advanced</TabsTrigger>
                                <TabsTrigger value="suggest" className="py-2">Suggest</TabsTrigger>
                            </TabsList>
                        </Tabs>
                        <div className="grid w-full items-center gap-4 mt-4">
                            <Label htmlFor="tutor-input">Your Query</Label>
                            <Textarea
                                id="tutor-input"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={placeholders[mode]}
                                rows={mode === 'advanced-solve' ? 8 : 5}
                                required
                            />
                            {mode === 'advanced-solve' && (
                                <>
                                    <Label htmlFor="tutor-context">Additional Context (Optional)</Label>
                                     <Textarea
                                        id="tutor-context"
                                        value={context}
                                        onChange={(e) => setContext(e.target.value)}
                                        placeholder="e.g., Provide data sets, variable definitions, or specific conditions."
                                        rows={4}
                                    />
                                </>
                            )}
                        </div>
                        <Button type="submit" disabled={isLoading} className="mt-4 w-full">
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isLoading ? 'Thinking...' : 'Get Help'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
            <Card className="min-h-[400px]">
                <CardHeader>
                    <CardTitle>Tutor's Response</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <div className="flex items-center justify-center h-full pt-16">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    )}
                    {result && <div className="prose prose-sm max-w-none dark:prose-invert">{renderResult()}</div>}
                    {!isLoading && !result && <p className="text-muted-foreground text-center pt-16">The AI's response will appear here.</p>}
                </CardContent>
            </Card>
        </div>
    );
}
