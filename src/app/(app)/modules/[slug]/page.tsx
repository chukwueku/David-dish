
import { STUDY_MODULES } from "@/lib/data";
import { notFound } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import Link from "next/link";

const MicroeconomicsContent = () => (
    <div className="prose prose-lg max-w-none dark:prose-invert space-y-6">
        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 1: Introduction</h3>
            <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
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
                        <p>Every economy faces three fundamental problems due to resource scarcity: <strong>What to produce?</strong>, <strong>How to produce?</strong>, and <strong>For whom to produce?</strong> These questions address allocation, production methods, and distribution of output.</p>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 2: Demand and Supply</h3>
            <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Theory of Demand</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Demand is the quantity of a good that consumers are willing and able to buy at various prices. The Law of Demand states that, ceteris paribus, as the price of a good falls, the quantity demanded rises.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Theory of Supply</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Supply is the quantity of a good that producers are willing and able to sell at various prices. The Law of Supply states that, ceteris paribus, as the price of a good rises, the quantity supplied rises.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 3: Price Determination: Equilibrium of Demand and Supply</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Equilibrium occurs where the demand and supply curves intersect. At this point, the quantity demanded equals the quantity supplied, establishing the market price.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 3: Elasticity of Demand</h3>
             <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Elasticity of Demand</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Price elasticity of demand measures the responsiveness of quantity demanded to a change in price. It can be elastic (responsive), inelastic (unresponsive), or unit elastic.</p>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 4: Consumer Behavior</h3>
             <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Introduction</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Consumer behavior studies how individuals make decisions to spend their available resources (time, money, effort) on consumption-related items.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: The Cardinal Utility Approach</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>This approach assumes that utility (satisfaction) can be measured in cardinal numbers. It is based on the law of diminishing marginal utility.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 3: Ordinal Utility Theory Indifference curves</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>This approach holds that utility cannot be measured but can be ranked in order of preference. Indifference curves represent combinations of goods that provide equal satisfaction.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 5: Production, Cost and Supply</h3>
             <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Concepts Related to Production</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Production transforms inputs (land, labor, capital) into outputs (goods and services). A production function shows the maximum output from a given set of inputs.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Short-run and Long-run Cost Curves</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>In the short run, some costs are fixed. In the long run, all costs are variable. Cost curves (e.g., MC, ATC, AVC) illustrate the relationship between output and cost.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 3: Laws of Returns</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>The law of diminishing returns states that adding more of one input while keeping others constant will eventually yield lower incremental output.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 6: Perfect Competition</h3>
            <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Characteristics of Perfect Competition, AR & MR Curves in Perfect Competition</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Perfect competition is a market with many buyers and sellers, identical products, and no barriers to entry. The firm's demand curve is perfectly elastic, so Price = AR = MR.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Equilibrium of a Competitive Firm</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>A competitive firm maximizes profit where Marginal Cost (MC) equals Marginal Revenue (MR). In the long run, firms earn zero economic profit.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 7: Monopoly</h3>
            <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Nature of Monopoly Market and AR and MR Curves in Monopoly Market</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>A monopoly is a market with a single seller and high barriers to entry. The monopolist's demand curve is the market demand curve (downward-sloping), and the MR curve lies below the AR (demand) curve.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Price and Output Determination under Monopoly: Equilibrium of Monopolist</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>A monopolist maximizes profit where MC = MR, but charges the price corresponding to that quantity on the demand curve, leading to higher prices and lower output than perfect competition.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 3: Monopoly Power, Regulating the Monopoly and the Comparison between Competitive and Monopoly Markets</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>Monopoly power is the ability to set price above marginal cost. Regulation may include price caps. Monopolies are generally less efficient than competitive markets, resulting in a deadweight loss.</p>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">Unit 8: Monopolistic Competition and Oligopoly</h3>
            <div className="pl-4 border-l-2 border-border ml-2 space-y-4">
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Monopolistic Competition</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>This market has many firms selling differentiated products. It combines features of monopoly (differentiated product) and perfect competition (many firms, free entry). Firms have some market power but face competition.</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Oligopoly</h4>
                    <div className="text-base text-muted-foreground leading-relaxed">
                        <p>An oligopoly is a market dominated by a few large firms. Firms are interdependent, meaning one firm's actions significantly impact the others. This leads to strategic behavior, often analyzed using game theory.</p>
                    </div>
                </div>
            </div>
        </div>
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
