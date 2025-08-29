import { STUDY_MODULES } from "@/lib/data";
import { notFound } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import Link from "next/link";

export async function generateStaticParams() {
    return STUDY_MODULES.map((module) => ({
      slug: module.slug,
    }));
}

const MicroeconomicsContent = () => (
    <div className="prose prose-lg max-w-none dark:prose-invert">
        <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Contents</h2>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 1: Introduction</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Nature and Methodology of Economics</li>
            <li>Lesson 2: The Basic Problems of an Economy</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 2: Demand and Supply</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Theory of Demand</li>
            <li>Lesson 2: Theory of Supply</li>
            <li>Lesson 3: Price Determination: Equilibrium of Demand and Supply</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 3: Elasticity of Demand</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Elasticity of Demand</li>
        </ul>
        
        <h3 className="text-xl font-semibold mt-6 mb-3">Unit-4: Consumer Behavior</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Introduction</li>
            <li>Lesson 2: The Cardinal Utility Approach</li>
            <li>Lesson 3: Ordinal Utility Theory Indifference curves</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit-5: Production, Cost and Supply</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Concepts Related to Production</li>
            <li>Lesson 2: Short-run and Long-run Cost Curves</li>
            <li>Lesson 3: Laws of Returns</li>
        </ul>
        
        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 6: Perfect Competition</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Characteristics of Perfect Competition, AR & MR Curves in Perfect Competition</li>
            <li>Lesson 2: Equilibrium of a Competitive Firm</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 7: Monopoly</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Nature of Monopoly Market and AR and MR Curves in Monopoly Market</li>
            <li>Lesson 2: Price and Output Determination under Monopoly: Equilibrium of Monopolist</li>
            <li>Lesson 3: Monopoly Power, Regulating the Monopoly and the Comparison between Competitive and Monopoly Markets</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-3">Unit 8 Monopolistic Competition and Oligopoly</h3>
        <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Lesson 1: Monopolistic Competition</li>
            <li>Lesson 2: Oligopoly</li>
        </ul>
    </div>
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
