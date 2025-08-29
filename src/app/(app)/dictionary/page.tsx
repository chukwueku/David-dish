'use client';
import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DICTIONARY_TERMS } from '@/lib/data';
import { Search } from 'lucide-react';

export default function DictionaryPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTerms = useMemo(() => {
        if (!searchTerm) {
            return DICTIONARY_TERMS;
        }
        return DICTIONARY_TERMS.filter(item =>
            item.term.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Economics Mini-Dictionary</CardTitle>
                <CardDescription>Search for key economic terms, definitions, and formulas.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative mb-6">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search for a term..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {filteredTerms.length > 0 ? (
                        filteredTerms.map((item) => (
                            <AccordionItem value={item.term} key={item.term}>
                                <AccordionTrigger className="text-lg">{item.term}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                                    {item.definition}
                                </AccordionContent>
                            </AccordionItem>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground py-8">No terms found for "{searchTerm}".</p>
                    )}
                </Accordion>
            </CardContent>
        </Card>
    );
}
