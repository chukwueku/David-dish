'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getDefinition } from './actions';
import { DefineEconomicTermOutput } from '@/ai/flows/define-economic-term';

export default function DictionaryPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearchTerm, setSubmittedSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<DefineEconomicTermOutput | null>(null);
    const { toast } = useToast();

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;

        setIsLoading(true);
        setResult(null);
        setSubmittedSearchTerm(searchTerm);

        try {
            const response = await getDefinition({ term: searchTerm });
            if (response.success && response.data) {
                setResult(response.data);
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: response.error || 'Failed to get definition.',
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

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSearch();
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Economics Dictionary</CardTitle>
                    <CardDescription>Search for any economic term, and our AI will provide a definition.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleFormSubmit} className="flex gap-2">
                        <div className="relative flex-grow">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="e.g., 'Opportunity Cost'..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Search'}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {(isLoading || result) && (
                <Card>
                    <CardHeader>
                        <CardTitle>{isLoading ? 'Searching...' : `Definition of ${submittedSearchTerm}`}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading && (
                            <div className="flex items-center justify-center h-full py-16">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        )}
                        {result && result.definition && (
                            <div className="prose prose-lg max-w-none dark:prose-invert leading-relaxed">
                                <p>{result.definition}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
