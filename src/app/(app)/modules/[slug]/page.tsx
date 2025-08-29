

import { STUDY_MODULES } from "@/lib/data";
import { notFound } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const MicroeconomicsContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="unit-1">
        <AccordionItem value="unit-1">
            <AccordionTrigger className="text-xl font-semibold">Unit 1: Introduction</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4">
                    <div>
                        <h4 className="font-semibold text-lg text-foreground">Lesson 1: Nature and Methodology of Economics</h4>
                        <div className="text-base text-muted-foreground leading-relaxed">
                            <p className="mb-4">Economics is a social science that studies how people allocate scarce resources to satisfy unlimited wants. This fundamental conflict between limited means and endless desires forces individuals and societies to make choices, which is the core of all economic activity. The definition by Professor L. Robbins captures this essence: "Economics is the science which studies human behavior as a relationship between ends and scarce means which have alternative uses."</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Methodology</h5>
                            <p className="mb-4">Economics uses scientific methods, primarily deductive and inductive reasoning, to understand human behavior. Unlike natural sciences, it cannot rely on controlled laboratory experiments, as it deals with people. It formalizes patterns in economic behavior despite its inherent randomness.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Positive vs. Normative Economics</h5>
                            <p className="mb-4"><strong className="text-foreground">Positive analysis</strong> describes "what is" in the economy, focusing on facts and cause-and-effect relationships without value judgments. <strong className="text-foreground">Normative analysis</strong>, conversely, deals with "what should be," incorporating value judgments and policy recommendations.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Microeconomics vs. Macroeconomics</h5>
                            <p><strong className="text-foreground">Microeconomics</strong> focuses on individual economic agents like consumers and firms, analyzing their decision-making and interactions in specific markets. <strong className="text-foreground">Macroeconomics</strong> looks at the economy as a whole, studying aggregate variables such as GNP, inflation, and unemployment.</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg text-foreground">Lesson 2: The Basic Problems of an Economy</h4>
                         <div className="text-base text-muted-foreground leading-relaxed">
                            <p className="mb-4">Due to the fundamental issue of scarcity—unlimited wants clashing with limited resources—every economy must answer three basic questions. Different economic systems (capitalist, socialist, mixed) provide different mechanisms to answer them.</p>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">1. What to Produce?</h5>
                            <p className="mb-4">This addresses the allocation of resources. Societies must decide which goods and services to produce and in what quantities. This choice involves trade-offs and can be visualized using a Production Possibility Curve (PPC), which shows the maximum combination of two goods that can be produced with available resources. Every point on the curve represents an efficient production level, and the curve's bowed-out shape illustrates the concept of increasing opportunity cost.</p>
                            <div className="my-6 flex justify-center">
                                <Image src="https://picsum.photos/600/400" data-ai-hint="production possibility curve" alt="Production Possibility Curve" width={600} height={400} className="rounded-lg border shadow-sm" />
                            </div>

                            <h5 className="font-semibold text-md mb-2 text-foreground">2. How to Produce?</h5>
                            <p className="mb-4">This concerns the method of production. Goods can be produced using different combinations of inputs, such as labor-intensive methods (more labor, less capital) or capital-intensive methods (more capital, less labor). The choice depends on the available technology and the relative prices of inputs. This decision is often illustrated with an isoquant, a curve showing all combinations of inputs that yield the same level of output.</p>
                            <div className="my-6 flex justify-center">
                                <Image src="https://picsum.photos/600/400" data-ai-hint="isoquant curve graph" alt="Isoquant Curve" width={600} height={400} className="rounded-lg border shadow-sm" />
                            </div>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">3. For Whom to Produce?</h5>
                            <p className="mb-4">This is the problem of distribution. Once goods are produced, a society must decide how they are distributed among its members. This is largely determined by the distribution of income and wealth. In market economies, this depends on the payments received for the resources (labor, capital, land) that individuals supply.</p>
                            <div className="my-6 flex justify-center">
                                <Image src="https://picsum.photos/600/400" data-ai-hint="income distribution chart" alt="Income Distribution" width={600} height={400} className="rounded-lg border shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-2">
            <AccordionTrigger className="text-xl font-semibold">Unit 2: Demand and Supply</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-3">
            <AccordionTrigger className="text-xl font-semibold">Unit 3: Elasticity of Demand</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-4">
            <AccordionTrigger className="text-xl font-semibold">Unit 4: Consumer Behavior</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
         <AccordionItem value="unit-5">
            <AccordionTrigger className="text-xl font-semibold">Unit 5: Production, Cost and Supply</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-6">
            <AccordionTrigger className="text-xl font-semibold">Unit 6: Perfect Competition</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-7">
            <AccordionTrigger className="text-xl font-semibold">Unit 7: Monopoly</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-8">
            <AccordionTrigger className="text-xl font-semibold">Unit 8: Monopolistic Competition and Oligopoly</AccordionTrigger>
            <AccordionContent>
                <p className="text-muted-foreground p-4">Content for this unit is coming soon.</p>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);


const DefaultModuleContent = ({ module }: { module: (typeof STUDY_MODULES)[0] }) => (
    <>
        <p className="text-lg text-muted-foreground mb-6">This is a comprehensive study module for {module.title}. Below you will find chapters, subtopics, practice problems, and real-world applications to help you master this area of economics.</p>
        
        <div className="aspect-video overflow-hidden rounded-lg border">
            <Image
                src="https://picsum.photos/1200/400"
                data-ai-hint="economics chart"
                alt="Abstract chart representing economic data"
                width={1200}
                height={400}
                className="object-cover w-full h-full"
            />
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Chapter 1: Introduction to {module.title}</h2>
        <p className="mb-4 leading-relaxed">This chapter provides a foundational understanding of the key principles and concepts within {module.title}. We will explore the basic terminology, theoretical frameworks, and historical context that are essential for further study in this field.</p>

        <h3 className="text-xl font-semibold mt-6 mb-3">1.1 Core Concepts</h3>
        <p className="mb-4 leading-relaxed">Here, we delve into the fundamental ideas that form the backbone of {module.title}. Understanding these core concepts is crucial for analyzing economic behavior and market dynamics. We will cover topics such as scarcity, opportunity cost, and the forces of supply and demand.</p>

        <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Chapter 2: Advanced Topics</h2>
        <p className="leading-relaxed">Building on the introductory material, this chapter explores more complex theories and applications. We will examine advanced models, policy implications, and contemporary research areas, providing a deeper and more nuanced perspective on the subject.</p>
    </>
);


export default function ModulePage({ params }: { params: { slug: string } }) {
    const module = STUDY_MODULES.find((m) => m.slug === params.slug);

    if (!module) {
        notFound();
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
                        <BreadcrumbPage>{module.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-muted p-3 rounded-full">
                           <module.icon className="w-10 h-10 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-3xl">{module.title}</CardTitle>
                            <CardDescription className="text-base mt-1">{module.description}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <h2 className="text-2xl font-bold mb-4 border-b pb-2">Contents</h2>
                    {module.slug === 'microeconomics' ? (
                        <MicroeconomicsContent />
                    ) : (
                        <DefaultModuleContent module={module} />
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
