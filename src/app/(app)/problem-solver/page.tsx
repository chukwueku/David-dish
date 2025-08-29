'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getSolution } from './actions';
import { Loader2 } from 'lucide-react';
import { SolveEconomicsProblemOutput } from '@/ai/flows/solve-economics-problem';

export default function ProblemSolverPage() {
    const [problem, setProblem] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [solution, setSolution] = useState<SolveEconomicsProblemOutput | null>(null);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!problem.trim()) return;

        setIsLoading(true);
        setSolution(null);

        try {
            const response = await getSolution({ problem });

            if (response.success) {
                setSolution(response.data);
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

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight">Economics Problem Solver</h1>
                <p className="text-muted-foreground mt-2">Enter any economics problem, formula, or equation, and our AI will provide a step-by-step solution.</p>
            </div>
            
            <Card>
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid w-full items-center gap-2">
                            <Label htmlFor="problem-input" className="text-lg font-semibold">Your Problem</Label>
                            <Textarea
                                id="problem-input"
                                value={problem}
                                onChange={(e) => setProblem(e.target.value)}
                                placeholder="e.g., Given the demand function Qd = 100 - 2P and supply function Qs = 20 + 3P, find the equilibrium price and quantity."
                                rows={8}
                                required
                            />
                        </div>
                        <Button type="submit" disabled={isLoading} className="w-full">
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isLoading ? 'Solving...' : 'Solve Problem'}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {(isLoading || solution) && (
                <Card>
                    <CardHeader>
                        <CardTitle>Solution</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading && (
                            <div className="flex items-center justify-center h-full py-16">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        )}
                        {solution && (
                            <div className="max-w-none whitespace-pre-wrap leading-relaxed">
                                {solution.solution}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
