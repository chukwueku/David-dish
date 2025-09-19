




import { STUDY_MODULES } from "@/lib/data";
import { notFound } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TextToSpeech } from "@/components/text-to-speech";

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
                            <p className="mb-4">Every economy must confront fundamental challenges arising from scarcity—unlimited wants versus limited resources. This tension forces societies to make critical choices, which break down into three key questions: What to produce, how to produce it, and for whom? Different economic systems, like capitalism or socialism, offer frameworks for answering these questions.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">1. What to Produce? (Allocation of Resources)</h5>
                            <p className="mb-4">Societies must decide which goods and services to create with their finite resources. This involves trade-offs, as producing more of one good means producing less of another. The <strong className="text-foreground">Production Possibility Curve (PPC)</strong> graphically illustrates this, showing the maximum combination of two goods that can be produced with available resources. The curve's downward slope demonstrates <strong className="text-foreground">opportunity cost</strong>—the value of the next-best alternative forgone.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">2. How to Produce? (Choice of Production Method)</h5>
                            <p className="mb-4">This question deals with selecting the most efficient production techniques. A society must decide between <strong className="text-foreground">labor-intensive methods</strong> (more human workers) or <strong className="text-foreground">capital-intensive methods</strong> (more machinery). This choice is influenced by the availability and cost of inputs like labor and capital. An <strong className="text-foreground">isoquant curve</strong> shows different input combinations that yield the same output, helping firms find the most cost-effective method.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">3. For Whom to Produce? (Distribution of Goods)</h5>
                            <p className="mb-4">Once goods are produced, a society must determine their distribution among the population, which is fundamentally about income and wealth. In a market economy, this is determined by payments for resources (wages, rent, profit). In a planned economy, the government dictates distribution. This problem addresses equity and fairness.</p>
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
                            <h5 className="font-semibold text-md mb-2 text-foreground">Representing the Demand Relationship</h5>
                            <p className="mb-4">The relationship between price and quantity demanded can be shown using a <strong className="text-foreground">demand schedule</strong> (a table) or a <strong className="text-foreground">demand curve</strong> (a graph). The demand curve slopes downward, visually representing the Law of Demand. It's crucial to distinguish between a <strong className="text-foreground">change in quantity demanded</strong> (a movement along the curve due to a price change) and a <strong className="text-foreground">change in demand</strong> (a shift of the entire curve due to other factors). A demand curve is also known as a willingness-and-ability-to-pay curve.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Exceptions to the Law of Demand</h5>
                            <p className="mb-4">In some rare cases, the Law of Demand does not apply:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">Giffen Goods:</strong> These are cheap, inferior goods that make up a large portion of a poor household's income. If the price of a Giffen good rises, people may paradoxically buy more of it because they can no longer afford more expensive substitutes.</li>
                                <li><strong className="text-foreground">Veblen Goods (Prestigious Goods):</strong> These are luxury items where a higher price increases their desirability as a status symbol, leading to higher demand (e.g., rare art, designer clothing).</li>
                                <li><strong className="text-foreground">Future Price Expectations:</strong> If consumers expect a price to rise significantly in the future, they may buy more of the good now, even if its price is currently increasing.</li>
                            </ul>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Individual vs. Market Demand</h5>
                            <p>The <strong className="text-foreground">market demand</strong> is the horizontal summation of all individual consumer demands. To derive the market demand curve, you add the quantities demanded by every individual at each price level. Therefore, the market demand is influenced by the same factors as individual demand, with the addition of the total number of consumers in the market. Changes in market demand, caused by factors other than the good's own price, will shift the entire market demand curve.</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg text-foreground">Lesson 2: Theory of Supply</h4>
                        <div className="text-base text-muted-foreground leading-relaxed">
                            <p className="mb-4">In economics, <strong className="text-foreground">supply</strong> refers to the amount of a product that a producer is willing and able to produce and offer for sale at various prices over a specific period. It's important to distinguish desired sales (quantity supplied) from actual sales (quantity exchanged), as they may not always be equal.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Determinants of Quantity Supplied</h5>
                            <p className="mb-4">The quantity of a good that firms plan to produce and sell is influenced by several key factors:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">The Commodity's Own Price:</strong> This is the primary determinant. A higher price typically incentivizes producers to supply a larger quantity of the good.</li>
                                <li><strong className="text-foreground">Prices of Related Goods in Production:</strong>
                                    <ul className="list-disc pl-5 mt-2">
                                        <li><strong className="text-foreground">Substitutes in Production:</strong> If the price of a substitute good (e.g., potatoes) rises, producers may shift resources to produce more of it, thereby decreasing the supply of the original good (e.g., wheat).</li>
                                        <li><strong className="text-foreground">Complements in Production:</strong> These are goods produced together (e.g., beef and cowhide). An increase in the price of one complement increases the supply of the other.</li>
                                    </ul>
                                </li>
                                <li><strong className="text-foreground">Prices of Factors of Production:</strong> An increase in the cost of inputs like labor, raw materials, or capital will increase the cost of production, leading to a decrease in supply.</li>
                                 <li><strong className="text-foreground">The Goals of the Firm:</strong> While profit maximization is the primary goal, firms might also consider risk, size, or social image, which can influence their supply decisions.</li>
                                <li><strong className="text-foreground">The State of Technology:</strong> Technological advancements that lower production costs or improve efficiency will increase supply.</li>
                                <li><strong className="text-foreground">Expected Future Prices:</strong> If producers expect the price of their product to rise in the future, they may reduce the current supply to sell more later at the higher price.</li>
                                <li><strong className="text-foreground">Number of Suppliers:</strong> An increase in the number of firms in the market leads to a greater market supply.</li>
                                <li><strong className="text-foreground">Taxes and Subsidies:</strong> Taxes on production increase costs and reduce supply, while subsidies lower costs and increase supply.</li>
                            </ul>
                            <h5 className="font-semibold text-md mb-2 text-foreground">The Law of Supply</h5>
                            <p className="mb-4">The <strong className="text-foreground">Law of Supply</strong> states that, other things being equal, there is a direct relationship between the price of a good and the quantity supplied. As the price rises, the quantity supplied increases, and as the price falls, the quantity supplied decreases. This occurs because producers are willing to incur higher opportunity costs to produce more of a good only if they are compensated with a higher price.</p>
                            <h5 className="font-semibold text-md mb-2 text-foreground">Representing the Supply Relationship</h5>
                             <p className="mb-4">The relationship between price and quantity supplied is depicted using a <strong className="text-foreground">supply schedule</strong> (a table) and a <strong className="text-foreground">supply curve</strong> (a graph). The supply curve is typically upward-sloping. It's vital to differentiate between a <strong className="text-foreground">change in quantity supplied</strong> (a movement along the curve from a price change) and a <strong className="text-foreground">change in supply</strong> (a shift of the entire curve from other factors).</p>
                             <h5 className="font-semibold text-md mb-2 text-foreground">Market Supply</h5>
                            <p>The <strong className="text-foreground">market supply</strong> is the horizontal summation of the quantities supplied by all individual producers in the market at each price. Its determinants are the same as for individual supply, but also include the total number of suppliers. Changes in these determinants can shift the entire market supply curve.</p>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-lg text-foreground">Lesson 3: Price Determination: Equilibrium of Demand and Supply</h4>
                        <div className="text-base text-muted-foreground leading-relaxed">
                            <p className="mb-4">In a free market, price acts as a regulator, coordinating the decisions of buyers and sellers. While consumers and producers have desired quantities they wish to buy or sell at various prices, these desires don't always align. <strong className="text-foreground">Equilibrium</strong> is the point where these opposing forces balance. The <strong className="text-foreground">equilibrium price</strong> is the unique price where the quantity demanded by consumers equals the quantity supplied by producers. This is also called the market-clearing price because there is no leftover surplus or unmet shortage.</p>
                            
                            <h5 className="font-semibold text-md mb-2 text-foreground">Disequilibrium: Surplus and Shortage</h5>
                            <p className="mb-4">When the market price is not at equilibrium, a state of disequilibrium occurs:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">Excess Supply (Surplus):</strong> If the price is set above the equilibrium price, producers will supply more of the good than consumers are willing to buy. This surplus creates downward pressure on the price as sellers compete to offload their excess inventory. The price will fall until it reaches equilibrium.</li>
                                <li><strong className="text-foreground">Excess Demand (Shortage):</strong> If the price is below the equilibrium price, consumers will demand more of the good than producers are supplying. This shortage leads to upward pressure on the price, as buyers may be willing to pay more to get the product. The price will rise until it reaches equilibrium.</li>
                            </ul>

                            <h5 className="font-semibold text-md mb-2 text-foreground">Effects of Changes in Demand and Supply</h5>
                            <p className="mb-4">The equilibrium point can change if either the demand or supply curve shifts:</p>
                            <ul className="list-disc pl-5 mb-4 space-y-2">
                                <li><strong className="text-foreground">Change in Demand:</strong> An increase in demand (a rightward shift of the demand curve) leads to a higher equilibrium price and a higher equilibrium quantity. A decrease in demand (a leftward shift) causes a lower equilibrium price and quantity.</li>
                                <li><strong className="text-foreground">Change in Supply:</strong> An increase in supply (a rightward shift of the supply curve) results in a lower equilibrium price and a higher equilibrium quantity. A decrease in supply (a leftward shift) leads to a higher equilibrium price and a lower equilibrium quantity.</li>
                                <li><strong className="text-foreground">Simultaneous Changes:</strong> When both curves shift, the effect on price and quantity depends on the direction and magnitude of the shifts. For example, if both demand and supply increase by the same amount, the equilibrium quantity will increase, but the price may remain unchanged.</li>
                            </ul>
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

const MacroeconomicsContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="part-1">
        <AccordionItem value="part-1">
            <AccordionTrigger className="text-xl font-semibold">Part I – Introduction</AccordionTrigger>
            <AccordionContent>
                <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Meaning, scope, and importance of macroeconomics</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Micro vs. macroeconomics</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">National income: concepts, measurement, and limitations</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-2">
            <AccordionTrigger className="text-xl font-semibold">Part II – National Income &amp; Accounting</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Methods of measuring GDP/GNP</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Problems in measurement</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Circular flow of income</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-3">
            <AccordionTrigger className="text-xl font-semibold">Part III – Macroeconomic Theories</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Classical theory of employment</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Keynesian theory of income and employment</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Consumption function, investment function</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                     <h4 className="font-semibold text-lg text-foreground">Multiplier and accelerator</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-4">
            <AccordionTrigger className="text-xl font-semibold">Part IV – Money, Inflation &amp; Business Cycles</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Theories of money and interest</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Inflation, deflation, stagflation</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Business cycles: causes and theories</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-5">
            <AccordionTrigger className="text-xl font-semibold">Part V – Growth Models</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Harrod–Domar model</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Solow–Swan model</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Endogenous growth theory</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-6">
            <AccordionTrigger className="text-xl font-semibold">Part VI – Macroeconomic Policies</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Monetary policy: tools and effectiveness</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Fiscal policy: objectives and instruments</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Stabilization policies</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-7">
            <AccordionTrigger className="text-xl font-semibold">Part VII – Modern Macroeconomics</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">IS–LM analysis</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Monetarist vs. Keynesian approaches</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">New Classical &amp; New Keynesian economics</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Rational expectations, Real Business Cycle theory</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-8">
            <AccordionTrigger className="text-xl font-semibold">Part VIII – Open Economy Macroeconomics</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Balance of payments</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Exchange rate determination</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Mundell–Fleming model</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-9">
            <AccordionTrigger className="text-xl font-semibold">Part IX – Contemporary Issues</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Complex multipliers</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Saving–investment dynamics</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Policy debates in modern macroeconomics</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);


const DevelopmentEconomicsContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="part-1">
        <AccordionItem value="part-1">
            <AccordionTrigger className="text-xl font-semibold">Part One: Basic Problems</AccordionTrigger>
            <AccordionContent>
                <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Economics of Development: Concepts &amp; Approaches</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Economic Growth &amp; Income Distribution: The Kuznets Hypothesis; Sustainable Development</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Characteristics of underdeveloped countries; Obstacles to development</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Factors of economic growth (economic and non-economic)</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Patterns of structural change (Chenery’s)</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Meaning &amp; characteristics of modern economic growth</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-2">
            <AccordionTrigger className="text-xl font-semibold">Part Two: Theories of Economic Development</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Classical, Ricardian, Malthusian, Millian theories etc.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                    <h4 className="font-semibold text-lg text-foreground">Marxian, Schumpeterian, Keynesian theories; stages of growth (Rostow etc); dual economy models; migration/unemployment models like Harris-Todaro; dependency and other underdevelopment theories.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-3">
            <AccordionTrigger className="text-xl font-semibold">Part Three: Growth Models</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Harrod-Domar, Solow model, technical change, steady state, Golden rule etc.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-4">
            <AccordionTrigger className="text-xl font-semibold">Part Four: Domestic Measures for Development</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Capital formation; role of agriculture &amp; industry; monetary and fiscal policy; population, human capital; entrepreneurship; state’s role.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-5">
            <AccordionTrigger className="text-xl font-semibold">Part Five: International Measures</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Foreign trade &amp; development, foreign aid &amp; capital, multinationals, New International Economic Order, etc.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-6">
            <AccordionTrigger className="text-xl font-semibold">Part Six: Problems of Development Planning</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Economic planning, shadow prices, cost-benefit analysis; transfer of technology; investment criteria; impact of WTO etc.</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Content coming soon.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);


const InternationalFinanceContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="part-1">
        <AccordionItem value="part-1">
            <AccordionTrigger className="text-xl font-semibold">Part I: Introduction to International Finance</AccordionTrigger>
            <AccordionContent>
                <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Meaning, Scope, and Importance of International Finance</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">International Finance is a branch of economics that studies the dynamics of exchange rates, foreign investment, and how these affect international trade. It also deals with the management of financial assets and liabilities in a global context, examining the financial relationships between countries and the institutions that govern them. Its importance has grown immensely with globalization, as countries have become more interconnected through trade, capital flows, and investment.</p>
                    <h4 className="font-semibold text-lg text-foreground">Balance of Payments (BOP)</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">The Balance of Payments is a systematic record of all economic transactions between the residents of a country and the rest of the world over a specified period. It is divided into three main accounts: the Current Account (trade in goods and services, income, and current transfers), the Capital Account (capital transfers and non-financial assets), and the Financial Account (foreign investment and central bank reserves). A BOP surplus or deficit has significant implications for a country's exchange rate and economic stability.</p>
                     <h4 className="font-semibold text-lg text-foreground">The Foreign Exchange Market</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">The foreign exchange (Forex or FX) market is a global marketplace for exchanging national currencies. It is the largest and most liquid financial market in the world. Key functions include transferring purchasing power, providing credit for international trade, and facilitating hedging to manage exchange rate risk. Major participants include commercial banks, central banks, multinational corporations, and individual speculators.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-2">
            <AccordionTrigger className="text-xl font-semibold">Part II: Exchange Rate Determination &amp; Regimes</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">Theories of Exchange Rate Determination</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Several theories attempt to explain how exchange rates are determined. <strong className="text-foreground">Purchasing Power Parity (PPP)</strong> suggests that exchange rates will adjust to equalize the price of a basket of goods between countries. <strong className="text-foreground">Interest Rate Parity (IRP)</strong> posits that the difference in interest rates between two countries is equal to the expected change in exchange rates. Modern approaches include the monetary approach and the portfolio balance approach, which consider money supply, inflation, and asset preferences.</p>
                    <h4 className="font-semibold text-lg text-foreground">Exchange Rate Regimes</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Countries can adopt various exchange rate systems. A <strong className="text-foreground">fixed exchange rate</strong> regime pegs the currency's value to another currency or a commodity like gold. A <strong className="text-foreground">floating exchange rate</strong> is determined by market forces of supply and demand. In between, there are managed floats, crawling pegs, and currency boards. The choice of regime is a critical policy decision, known as the "impossible trinity" or trilemma, where a country cannot simultaneously have a fixed exchange rate, free capital movement, and an independent monetary policy.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-3">
            <AccordionTrigger className="text-xl font-semibold">Part III: Open-Economy Macroeconomics</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">The Mundell-Fleming Model</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">The Mundell-Fleming model is an extension of the IS-LM model for an open economy. It analyzes the effectiveness of monetary and fiscal policy under different exchange rate regimes and levels of capital mobility. Under a floating exchange rate with perfect capital mobility, monetary policy is highly effective, while fiscal policy is ineffective. The reverse is true under a fixed exchange rate regime.</p>
                    <h4 className="font-semibold text-lg text-foreground">International Financial Crises</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">History is marked by numerous international financial crises, such as the Asian Financial Crisis of 1997-98 and the Global Financial Crisis of 2008. These crises often involve rapid capital outflows, currency devaluations, and banking system collapses. Understanding their causes—including speculative attacks, moral hazard, and systemic risk—is crucial for developing preventive measures and effective crisis management strategies.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-4">
            <AccordionTrigger className="text-xl font-semibold">Part IV: International Financial Institutions</AccordionTrigger>
            <AccordionContent>
                 <div className="prose prose-lg max-w-none dark:prose-invert pl-4 ml-2 py-4 border-l-2 border-border space-y-4">
                    <h4 className="font-semibold text-lg text-foreground">The International Monetary Fund (IMF)</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">Established after World War II, the IMF's primary role is to ensure the stability of the international monetary system. It does so by monitoring the global economy, providing policy advice to its member countries, and offering financial assistance to countries experiencing balance of payments difficulties. IMF loans are often conditional on the implementation of specific economic reforms (structural adjustment programs).</p>
                     <h4 className="font-semibold text-lg text-foreground">The World Bank</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">The World Bank is a development-focused institution that provides financial and technical assistance to developing countries. Its primary goal is to reduce poverty. It is composed of two main institutions: the International Bank for Reconstruction and Development (IBRD), which lends to middle-income countries, and the International Development Association (IDA), which provides interest-free loans and grants to the poorest countries.</p>
                    <h4 className="font-semibold text-lg text-foreground">The World Trade Organization (WTO)</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">While primarily a trade organization, the WTO plays a key role in international finance by setting the rules for global trade and resolving trade disputes between nations. Stable trade relationships are fundamental to predictable international financial flows. The WTO agreements cover goods, services, and intellectual property, aiming to create a more open and fair global trading system.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);

const EconometricsContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="chapter-1">
        <AccordionItem value="chapter-1">
            <AccordionTrigger className="text-xl font-semibold">Chapter 1: The Nature of Econometrics and Economic Data</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <p>Econometrics lies at the heart of empirical economics, combining economic theory, mathematics, and statistics to analyze real-world data. This opening chapter makes clear that econometrics is not just about running regressions — it is about using data to answer causal questions and test economic theories. Econometric analysis begins with a clearly stated question, such as whether a job training program improves wages or whether campaign spending affects election results. The next step is to translate the economic idea into a formal model. For instance, a simple wage model may be written as:</p>
                    <p className="text-center italic">wage = β₀ + β₁educ + u</p>
                    <p>where <i className="italic">educ</i> represents years of education and <i className="italic">u</i> contains other unobserved factors like ability or motivation. The goal is to estimate β₁, the return to education, holding other factors constant. This “holding other factors constant” idea is known as <i className="italic">ceteris paribus</i> — and it is a central theme throughout econometrics.</p>
                    <p>The chapter then introduces the major types of economic data. Cross-sectional data consist of observations on many units (individuals, firms, cities) at a single point in time. These data are often treated as independently and identically distributed (i.i.d.), which simplifies analysis. Time series data, in contrast, track a single unit (like GDP for a country) over multiple time periods. Here, observations are not independent — they are ordered in time and can be serially correlated. Pooled cross sections combine cross-sectional data from different time periods, allowing comparison of outcomes before and after a policy change. Panel data, also called longitudinal data, follow the same units over time, giving more power to control for unobserved characteristics and study dynamics.</p>
                    <p>The final part of the chapter stresses the challenge of inferring causality from observational data. Because economists cannot usually perform controlled experiments, they must rely on statistical techniques to mimic experimental conditions. This is why econometric models are built carefully to separate correlation from causation, often by including additional variables, using special data structures, or finding instruments that help isolate exogenous variation.</p>
                </div>
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-1-header">
            <AccordionTrigger className="text-2xl font-bold bg-muted/50 px-4">Part 1: Regression Analysis with Cross-Sectional Data</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="chapter-2">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 2: The Simple Regression Model</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter lays the foundation for all regression analysis. The simple linear regression model is:</p>
                                <p className="text-center italic">y = β₀ + β₁x + u</p>
                                <p>where <i className="italic">y</i> is the dependent variable, <i className="italic">x</i> the independent variable, and <i className="italic">u</i> the error term capturing unobserved factors. The parameters β₀ and β₁ are estimated by Ordinary Least Squares (OLS), which chooses coefficients to minimize the sum of squared residuals (SSR).</p>
                                <p>The goodness-of-fit is measured by the coefficient of determination, R², which tells us the proportion of variation in <i className="italic">y</i> explained by <i className="italic">x</i>. The chapter also discusses the assumptions under which OLS is unbiased, such as linearity, random sampling, and zero conditional mean E(u|x) = 0. It also explores functional form issues, like using log transformations.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-3">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 3: Multiple Regression Analysis: Estimation</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>The multiple regression model generalizes to include multiple independent variables. The interpretation of a coefficient βⱼ is now <i className="italic">ceteris paribus</i>: it measures the change in <i className="italic">y</i> for a one-unit change in xⱼ, holding other factors constant. The chapter explains omitted variable bias and multicollinearity. Goodness-of-fit is generalized through R² and adjusted R², which penalizes including irrelevant regressors.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-4">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 4: Multiple Regression Analysis: Inference</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter covers hypothesis testing. The t-test is used for a single coefficient, while the F-test is used for joint hypotheses. P-values and confidence intervals are introduced as tools for inference. A key point is that statistical significance does not always imply economic significance.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-5">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 5: Multiple Regression Analysis: OLS Asymptotics</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter discusses the properties of OLS estimators as the sample size grows large. OLS estimators are consistent (converge to the true values) and asymptotically normal. This justifies using t- and F-tests in large samples even if the errors are not normally distributed.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-6">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 6: Multiple Regression Analysis: Further Issues</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>The focus is on choosing the correct model functional form, such as log-level, log-log, quadratic, and interaction models. Model selection criteria like adjusted R² and information criteria (AIC, BIC) are discussed. The chapter also covers prediction and confidence intervals for predictions.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-7">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 7: Multiple Regression Analysis with Qualitative Information</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter explains how to include categorical information using dummy (or binary) variables. It also covers models with qualitative dependent variables, introducing the Linear Probability Model (LPM) and its uses and drawbacks.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-8">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 8: Heteroskedasticity</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>Heteroskedasticity occurs when the error variance depends on the independent variables. This makes standard errors invalid. The chapter presents detection methods (Breusch-Pagan test, White's test) and correction methods like heteroskedasticity-robust standard errors or weighted least squares (WLS).</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-9">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 9: More on Specification and Data Issues</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter covers various model misspecification issues, including omitted variables, wrong functional form (checked with the Ramsey RESET test), and measurement error. It also discusses how to handle missing data, sample selection bias, and influential observations.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-2-header">
            <AccordionTrigger className="text-2xl font-bold bg-muted/50 px-4">Part 2: Regression Analysis with Time Series Data</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="chapter-10">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 10: Basic Regression Analysis with Time Series Data</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>Time series data introduce new challenges because they are ordered chronologically. Key assumptions include stationarity and no serial correlation in errors. The chapter shows how to handle trends and seasonality with time trends or seasonal dummies.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-11">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 11: Further Issues in Using OLS with Time Series Data</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter discusses weak dependence and highly persistent series like random walks, which can lead to spurious regressions. First-differencing is a common solution. Lagged dependent variables are introduced to model dynamics.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-12">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 12: Serial Correlation and Heteroskedasticity in Time Series Regressions</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>Serial correlation (autocorrelation) makes OLS inefficient. The Durbin-Watson and Breusch-Godfrey tests are used for detection. Solutions include Newey-West robust standard errors or GLS procedures like Cochrane-Orcutt.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-3-header">
            <AccordionTrigger className="text-2xl font-bold bg-muted/50 px-4">Part 3: Advanced Topics</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="chapter-13">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 13: Pooling Cross Sections Across Time: Simple Panel Data Methods</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter introduces methods for combining data. Pooled cross-sections allow for before-after comparisons, leading to the powerful difference-in-differences estimator. Panel data, which follow the same units over time, are introduced as a way to control for unobserved heterogeneity.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-14">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 14: Advanced Panel Data Methods</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter covers the fixed effects model (which removes time-invariant heterogeneity by demeaning data) and the random effects model (which uses GLS for efficiency). The Hausman test helps choose between these models.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-15">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 15: Instrumental Variables Estimation and Two Stage Least Squares</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>When regressors are endogenous, OLS is inconsistent. Instrumental Variables (IV) and Two-Stage Least Squares (2SLS) are introduced as solutions. The chapter stresses the importance of finding relevant and valid instruments.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-16">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 16: Simultaneous Equations Models</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter deals with models where variables affect each other simultaneously (e.g., supply and demand), causing simultaneous equations bias in OLS. Identification conditions and consistent estimation via 2SLS are explained.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-17">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 17: Limited Dependent Variable Models and Sample Selection Corrections</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter introduces models for non-continuous dependent variables. Logit and probit models are used for binary outcomes, Tobit models for censored data, and Poisson regression for count data. The Heckman model for sample selection bias is also covered.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-18">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 18: Advanced Time Series Topics</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>This chapter covers infinite distributed lag models, unit root testing (Dickey-Fuller tests) to detect nonstationarity, and cointegration analysis to find long-run relationships between nonstationary variables. Forecasting methods are also discussed.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-19">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 19: Carrying Out an Empirical Project</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                               <p>The final chapter is a practical guide to empirical research: formulating a question, reviewing literature, collecting and cleaning data, estimating models, checking for robustness, and presenting results clearly and professionally.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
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


export default function StudyGuidePage({ params }: { params: { slug: string } }) {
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
                        <BreadcrumbLink asChild>
                          <Link href="/study-guides">Study Guides</Link>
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
                    ) : module.slug === 'macroeconomics' ? (
                        <MacroeconomicsContent />
                    ) : module.slug === 'development-economics' ? (
                        <DevelopmentEconomicsContent />
                    ) : module.slug === 'international-finance' ? (
                        <InternationalFinanceContent />
                    ) : module.slug === 'econometrics' ? (
                        <EconometricsContent />
                    ) : (
                        <DefaultModuleContent module={module} />
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

    

    
