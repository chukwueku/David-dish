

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
                            <p className="mb-4">Every economy faces fundamental problems due to the core issue of scarcity—unlimited human wants clashing with limited resources. This forces societies to make choices, which can be summarized by three key questions: What to produce, how to produce it, and for whom to produce it. Different economic systems (like capitalism or socialism) offer different ways to answer these questions.</p>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">1. What to Produce? (Allocation of Resources)</h5>
                            <p className="mb-4">Societies must decide which goods and services to create with their limited resources, leading to trade-offs. The <strong className="text-foreground">Production Possibility Curve (PPC)</strong> illustrates this by showing the maximum combination of two goods that can be produced with available resources. The curve's shape demonstrates <strong className="text-foreground">opportunity cost</strong>—the value of the next-best alternative given up when making a choice.</p>

                            <h5 className="font-semibold text-md mb-2 text-foreground">2. How to Produce? (Choice of Production Method)</h5>
                            <p className="mb-4">This involves selecting the most efficient production techniques, whether labor-intensive (using more human labor) or capital-intensive (relying on machinery). This choice is influenced by technology and the relative prices of inputs. An <strong className="text-foreground">isoquant curve</strong> is used to show different combinations of inputs (like labor and capital) that yield the same quantity of output.</p>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">3. For Whom to Produce? (Distribution of Goods)</h5>
                            <p className="mb-4">Once goods are produced, a society must decide how they are distributed among its population. This is tied to the distribution of income and wealth. In market economies, it's determined by payments for resources (wages, rent, profit), while in centrally planned economies, the government usually dictates distribution.</p>
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-2">
            <AccordionTrigger className="text-xl font-semibold">Unit 2: Demand and Supply</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4">
                    <div>
                        <h4 className="font-semibold text-lg text-foreground">Lesson 1: Theory of Demand</h4>
                        <div className="text-base text-muted-foreground leading-relaxed">
                            <p className="mb-4">In economics, <strong className="text-foreground">demand</strong> is more than just a desire for a product; it represents the wants that consumers are both willing and able to satisfy. For demand to be effective, three conditions must be met: a consumer must have a want for the item, be willing to obtain it, and possess the necessary purchasing power to buy it.</p>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">Determinants of Demand</h5>
                            <p className="mb-4">The quantity demanded of a good is influenced by several factors:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">The Commodity's Own Price:</strong> This is the most significant factor. Generally, a lower price leads to a higher quantity demanded, and vice-versa.</li>
                                <li><strong className="text-foreground">Prices of Related Goods:</strong>
                                    <ul className="list-disc pl-5 mt-2">
                                        <li><strong className="text-foreground">Substitutes:</strong> Goods that can be used in place of another (e.g., beef and chicken). If the price of a substitute rises, the demand for the original good increases.</li>
                                        <li><strong className="text-foreground">Complements:</strong> Goods used together (e.g., cars and gasoline). If the price of a complement rises, the demand for the original good decreases.</li>
                                    </ul>
                                </li>
                                <li><strong className="text-foreground">Income:</strong> For most goods (normal goods), as consumer income rises, demand increases.</li>
                                <li><strong className="text-foreground">Tastes and Preferences:</strong> An individual's preference for a product directly affects their demand for it.</li>
                                <li><strong className="text-foreground">Population:</strong> An increase in population generally leads to a higher demand for goods and services.</li>
                                <li><strong className="text-foreground">Expectations:</strong> Beliefs about future prices, quality, or availability can influence current demand. For example, if a price drop is expected, current demand may fall.</li>
                            </ul>

                            <h5 className="font-semibold text-md mb-2 text-foreground">The Law of Demand</h5>
                            <p className="mb-4">The <strong className="text-foreground">Law of Demand</strong> states that, other things being equal, there is an inverse relationship between the price of a good and the quantity demanded. As the price falls, the quantity demanded rises, and as the price rises, the quantity demanded falls. This principle is based on several factors:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">Common Sense:</strong> People are naturally inclined to buy more of a product at a lower price.</li>
                                <li><strong className="text-foreground">Diminishing Marginal Utility:</strong> Each additional unit of a product consumed provides less satisfaction than the previous one. Therefore, consumers will only buy more if the price is reduced.</li>
                                <li><strong className="text-foreground">Income and Substitution Effects:</strong>
                                    <ul className="list-disc pl-5 mt-2">
                                        <li><strong className="text-foreground">Income Effect:</strong> A lower price increases a consumer's purchasing power, allowing them to buy more of the product.</li>
                                        <li><strong className="text-foreground">Substitution Effect:</strong> A lower price makes a product more attractive relative to its more expensive substitutes, encouraging consumers to switch.</li>
                                    </ul>
                                </li>
                            </ul>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">Portraying the Demand Relationship</h5>
                            <p className="mb-4">The relationship between price and quantity demanded can be shown using a <strong className="text-foreground">demand schedule</strong> (a table) or a <strong className="text-foreground">demand curve</strong> (a graph). The demand curve slopes downward, visually representing the Law of Demand. A key distinction is made between a <strong className="text-foreground">change in quantity demanded</strong>, which is a movement along the curve caused by a change in the good's own price, and a <strong className="text-foreground">change in demand</strong>, which is a shift of the entire curve caused by changes in other factors like income, tastes, or the prices of related goods.</p>

                            <h5 className="font-semibold text-md mb-2 text-foreground">Exceptions to the Law of Demand</h5>
                            <p className="mb-4">In some rare cases, the Law of Demand does not apply:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">Giffen Goods:</strong> These are cheap, inferior goods that make up a large portion of a poor household's income. If the price of a Giffen good rises, people may paradoxically buy more of it because they can no longer afford more expensive substitutes.</li>
                                <li><strong className="text-foreground">Veblen Goods (Prestigious Goods):</strong> These are luxury items where a higher price increases their desirability as a status symbol, leading to higher demand (e.g., rare art, designer clothing).</li>
                                <li><strong className="text-foreground">Future Price Expectations:</strong> If consumers expect a price to rise significantly in the future, they may buy more of the good now, even if its price is currently increasing.</li>
                            </ul>

                            <h5 className="font-semibold text-md mb-2 text-foreground">Individual vs. Market Demand</h5>
                            <p>The <strong className="text-foreground">market demand</strong> is the horizontal summation of all individual consumer demands. To derive the market demand curve, you add the quantities demanded by every individual at each price level. Therefore, the market demand is influenced by the same factors as individual demand, with the addition of the total number of consumers in the market.</p>
                        </div>
                    </div>
                </div>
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
