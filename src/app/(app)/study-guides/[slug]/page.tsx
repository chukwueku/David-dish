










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
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Price Elasticity of Demand (PED)</h4>
                    <p>Price elasticity of demand measures the responsiveness of quantity demanded to a change in price. It is calculated as:</p>
                    <blockquote className="border-l-4 pl-4 italic">PED = (% Change in Quantity Demanded) / (% Change in Price)</blockquote>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong className="text-foreground">Elastic Demand (PED > 1):</strong> A small change in price leads to a large change in quantity demanded. Typical for luxuries or goods with many substitutes.</li>
                        <li><strong className="text-foreground">Inelastic Demand (PED < 1):</strong> A change in price leads to a smaller change in quantity demanded. Typical for necessities like medicine or gasoline.</li>
                        <li><strong className="text-foreground">Unit Elastic Demand (PED = 1):</strong> The percentage change in quantity demanded is equal to the percentage change in price.</li>
                    </ul>
                    <h5 className="font-semibold text-md mb-2 text-foreground">Lesson 2: Other Elasticities</h5>
                    <p><strong className="text-foreground">Income Elasticity of Demand (YED):</strong> Measures how quantity demanded changes as consumer income changes. Positive for normal goods, negative for inferior goods.</p>
                    <p><strong className="text-foreground">Cross-Price Elasticity of Demand (XED):</strong> Measures how the quantity demanded of one good changes when the price of another good changes. Positive for substitutes, negative for complements.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-4">
            <AccordionTrigger className="text-xl font-semibold">Unit 4: Consumer Behavior</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Utility Theory</h4>
                    <p>Utility is the satisfaction a consumer derives from a good or service. The <strong className="text-foreground">Law of Diminishing Marginal Utility</strong> states that as a consumer consumes more units of a good, the additional satisfaction (marginal utility) from each new unit decreases.</p>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Indifference Curve Analysis</h4>
                    <p>An <strong className="text-foreground">indifference curve</strong> shows all combinations of two goods that provide a consumer with the same level of satisfaction. A consumer's optimal choice is found where their <strong className="text-foreground">budget constraint</strong> (what they can afford) is tangent to the highest possible indifference curve.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
         <AccordionItem value="unit-5">
            <AccordionTrigger className="text-xl font-semibold">Unit 5: Production, Cost and Supply</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <h4 className="font-semibold text-lg text-foreground">Lesson 1: Theory of Production</h4>
                    <p>Production involves transforming inputs (labor, capital) into outputs. The <strong className="text-foreground">Law of Diminishing Marginal Returns</strong> states that as more of one input is added while others are held constant, the marginal product of that input will eventually decline.</p>
                    <h4 className="font-semibold text-lg text-foreground">Lesson 2: Costs of Production</h4>
                    <p>Costs can be <strong className="text-foreground">fixed</strong> (do not vary with output, e.g., rent) or <strong className="text-foreground">variable</strong> (change with output, e.g., raw materials). In the long run, all costs are variable. <strong className="text-foreground">Economies of scale</strong> occur when long-run average costs fall as output increases.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-6">
            <AccordionTrigger className="text-xl font-semibold">Unit 6: Perfect Competition</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <p>Perfect competition is a market structure with many buyers and sellers, identical products, and no barriers to entry. Firms are <strong className="text-foreground">price takers</strong>. In the short run, firms produce where Marginal Cost (MC) equals Marginal Revenue (MR). In the long run, new firms enter if profits exist, driving the price down to the minimum of the Average Total Cost (ATC) curve, resulting in zero economic profit.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-7">
            <AccordionTrigger className="text-xl font-semibold">Unit 7: Monopoly</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                 <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <p>A monopoly is a market with a single seller and high barriers to entry. The monopolist is a <strong className="text-foreground">price maker</strong> and faces the entire market demand curve. To maximize profit, the monopolist produces where MC = MR, but charges a price determined by the demand curve, resulting in a price higher than marginal cost. This leads to a <strong className="text-foreground">deadweight loss</strong>, representing a loss of economic efficiency compared to perfect competition.</p>
                </div>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="unit-8">
            <AccordionTrigger className="text-xl font-semibold">Unit 8: Monopolistic Competition and Oligopoly</AccordionTrigger>
            <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                    <h4 className="font-semibold text-lg text-foreground">Monopolistic Competition</h4>
                    <p>This market structure has many firms selling differentiated products (e.g., restaurants, clothing stores). Like monopoly, firms have some control over price. In the long run, freedom of entry and exit drives economic profit to zero, similar to perfect competition.</p>
                    <h4 className="font-semibold text-lg text-foreground">Oligopoly</h4>
                    <p>An oligopoly is a market dominated by a few large firms (e.g., airlines, mobile carriers). Firms are interdependent, meaning the actions of one firm significantly impact the others. This leads to strategic behavior, which is often analyzed using <strong className="text-foreground">game theory</strong>. Outcomes can range from competitive to collusive (acting like a monopoly).</p>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);

const MacroeconomicsContent = () => (
    <Accordion type="single" collapsible className="w-full" defaultValue="part-1">
        <AccordionItem value="part-1">
            <AccordionTrigger className="text-xl font-semibold">Part I: Introduction</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4" defaultValue="chapter-1">
                    <AccordionItem value="chapter-1">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 1: The Nature and Scope of Macroeconomics</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                            <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Macroeconomics is concerned with the study of the economy as a whole. Unlike microeconomics, which looks at individual decision-making, macroeconomics examines aggregates such as national income, employment, and economic growth. The field became distinct after Keynes’s General Theory challenged the classical assumption of full employment.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Defining Macroeconomics</h5>
                                <p>Macroeconomics focuses on the big picture, analyzing the performance, structure, behavior, and decision-making of an economy as a whole. It examines aggregate variables such as national income (Y), employment (N), aggregate consumption (C), aggregate investment (I), general price level (P), and economic growth (G).</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Keynesian Revolution</h5>
                                <p>The field became prominent after John Maynard Keynes's *The General Theory of Employment, Interest and Money* (1936). Keynes challenged the classical view that economies naturally return to full employment. He argued that aggregate demand could be insufficient, leading to prolonged periods of high unemployment, a reality starkly demonstrated by the Great Depression.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Scope and Limitations</h5>
                                <p>The scope of macroeconomics includes:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>National Income Accounting:</strong> Frameworks for measuring a country's economic activity.</li>
                                    <li><strong>Economic Fluctuations:</strong> Explaining phenomena like unemployment, inflation, and business cycles.</li>
                                    <li><strong>Policy Formulation:</strong> Guiding government fiscal and monetary policies to achieve economic stability and growth.</li>
                                    <li><strong>Long-Run Growth:</strong> Studying the determinants of long-term economic development.</li>
                                </ul>
                                <p>A key limitation is the <strong>fallacy of composition</strong>: what holds true for an individual may not be true for the whole economy. For example, if one person saves more, they are better off; if everyone saves more, aggregate demand falls, potentially leading to a recession.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Analytical Tools</h5>
                                <p>Macroeconomists use several analytical approaches:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Macro Statics:</strong> Examines the equilibrium of the economy at a single point in time.</li>
                                    <li><strong>Comparative Statics:</strong> Compares two different equilibrium states, before and after a change or "shock."</li>
                                    <li><strong>Macro Dynamics:</strong> Studies the path and process of adjustment from one equilibrium to another, including time lags and multiplier effects.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Stock and Flow Variables</h5>
                                <p>It's crucial to distinguish between:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Stock variables:</strong> Measured at a specific point in time (e.g., a person's wealth, the amount of capital in an economy, the money supply).</li>
                                    <li><strong>Flow variables:</strong> Measured over a period of time (e.g., annual income, yearly investment, monthly savings).</li>
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-2">
            <AccordionTrigger className="text-xl font-semibold">Part II: National Income</AccordionTrigger>
            <AccordionContent>
                 <Accordion type="single" collapsible className="w-full pl-4" defaultValue="chapter-2">
                    <AccordionItem value="chapter-2">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 2: National Income – Meaning and Measurement</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                            <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'National income is the total market value of all final goods and services produced in a country annually. It can be measured using the output, income, or expenditure method. Common problems include double-counting and the exclusion of non-market activities.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Defining National Income</h5>
                                <p>National income represents the monetary value of the net output of all final goods and services produced by a country's economy in a year. Early definitions include Marshall's focus on net product, Pigou's emphasis on what can be measured with money, and Fisher's view centered on consumer services.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Methods of Measurement</h5>
                                <p>There are three primary ways to calculate national income, which should all yield the same result:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Output Method (Value-Added Approach):</strong> This method sums the value added at each stage of production. It calculates the total value of final goods and services, avoiding the double-counting of intermediate goods.</li>
                                    <li><strong>Income Method:</strong> This method sums all the incomes earned by the factors of production—wages and salaries, rent, interest, and profits.</li>
                                    <li><strong>Expenditure Method:</strong> This method sums the total spending on final goods and services. The formula is: <code className="font-bold">Y = C + I + G + (X – M)</code>, where C is Consumption, I is Investment, G is Government Spending, X is Exports, and M is Imports.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Challenges in Measurement</h5>
                                <p>Accurately measuring national income is difficult due to several problems:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Double-Counting:</strong> The value of intermediate goods must be excluded.</li>
                                    <li><strong>Non-Market Activities:</strong> Unpaid work, like household chores or volunteer services, is not included.</li>
                                    <li><strong>The Black Economy:</strong> Illegal or undeclared transactions are not recorded.</li>
                                    <li><strong>Data Reliability:</strong> Statistical data can be weak or incomplete, especially in developing countries.</li>
                                    <li><strong>Price Level Changes:</strong> It is essential to distinguish between nominal income (at current prices) and real income (adjusted for inflation).</li>
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-3">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 3: National Income and Economic Welfare</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                            <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'While often used as a proxy, national income is a flawed measure of economic welfare. A higher GDP does not automatically mean a better quality of life. Welfare also depends on income distribution, price stability, and non-material factors like health and environmental quality.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Beyond GDP</h5>
                                <p>A rising national income is often associated with increased well-being, but this is an oversimplification. Economic welfare is a broader concept that national income figures alone cannot capture.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Factors Affecting Welfare</h5>
                                <p>True welfare is influenced by:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Distribution of Income:</strong> A high GDP can mask severe inequality. A more equitable distribution of income generally contributes more to societal welfare.</li>
                                    <li><strong>Price Stability:</strong> High inflation can erode the real purchasing power of income, reducing welfare even if nominal income is rising.</li>
                                    <li><strong>Quality of Life:</strong> This includes non-material factors such as leisure time, environmental quality, public health, education levels, and personal freedom, none of which are directly measured by GDP.</li>
                                </ul>
                                <p>For these reasons, metrics like real per capita income, combined with social indicators (like the Human Development Index), provide a more complete picture of a nation's welfare.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-4">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 4: National Income Accounting</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                            <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Social accounting frameworks are used to record and analyze a nation\'s economic activity. Key tools include Input-Output analysis, Flow-of-Funds accounts, and Balance of Payments accounts, which help planners understand resource flows and inter-industry relationships.'} />
                                <p>Social or national income accounting provides a systematic framework for recording all economic transactions within a country. These accounts are vital for understanding the structure of the economy and for guiding policy.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Key Accounting Frameworks</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Input–Output Analysis:</strong> Developed by Wassily Leontief, this framework shows the interdependence between different industries. An input-output table tracks how the output of one industry is used as an input by another, revealing economic linkages and potential bottlenecks.</li>
                                    <li><strong>Flow-of-Funds Accounts:</strong> These accounts track the movement of financial resources between different sectors of the economy (households, firms, government, and the financial system). They show how saving in one sector is channeled to investment in another.</li>
                                    <li><strong>Balance of Payments (BOP) Accounts:</strong> This is a summary of all transactions between a country and the rest of the world, including trade in goods and services, financial flows, and transfers.</li>
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-5">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 5: Circular Flow of Income</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                            <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The circular flow model illustrates how income and spending move through the economy. Injections (Investment, Government Spending, Exports) increase the flow, while leakages (Savings, Taxes, Imports) decrease it. The economy is in equilibrium when total injections equal total leakages.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Modeling the Economy</h5>
                                <p>The circular flow model is a simplified representation of how money, goods, and services circulate through the economy. It can be expanded to include different sectors:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Two-Sector Model:</strong> Includes only households (which supply labor and consume) and firms (which produce goods and pay for labor).</li>
                                    <li><strong>Three-Sector Model:</strong> Adds the government sector. Taxes (T) are a leakage from the flow, while government spending (G) is an injection.</li>
                                    <li><strong>Four-Sector Model:</strong> Adds the foreign sector. Imports (M) are a leakage (money flows out), and exports (X) are an injection (money flows in).</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Equilibrium Condition</h5>
                                <p>For the economy to be in equilibrium, the total leakages from the circular flow must equal the total injections into it. In a four-sector economy, this gives the fundamental equilibrium condition:</p>
                                <blockquote className="border-l-4 pl-4 italic">
                                    <code className="font-bold">S + T + M = I + G + X</code>
                                </blockquote>
                                <p>If leakages exceed injections, national income will fall. If injections exceed leakages, national income will rise.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                 </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-3">
            <AccordionTrigger className="text-xl font-semibold">Part III: Macroeconomic Theory</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4" defaultValue="chapter-6">
                    <AccordionItem value="chapter-6">
                        <AccordionTrigger className="text-lg font-semibold">Chapters 6-7: Classical Theory and Say’s Law</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Classical economists believed that economies would automatically achieve full employment through flexible wages and prices. Say\'s Law, which states that "supply creates its own demand," was a cornerstone of this theory, suggesting that general overproduction was impossible.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Classical View</h5>
                                <p>Classical economists like Adam Smith, David Ricardo, and J.B. Say believed that markets were self-regulating. They argued that if there were unemployed workers, wages would fall until it became profitable for firms to hire them. Similarly, if there were unsold goods, prices would fall until consumers bought them. This flexibility was thought to ensure the economy always returned to full employment.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Say's Law</h5>
                                <p>The core of this belief was Say's Law, famously summarized as "supply creates its own demand." The act of producing goods generates income (wages, rent, profit) for the factors of production, and this income is then used to purchase the goods produced. Therefore, a general glut of goods or widespread unemployment was considered impossible, apart from temporary frictions.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Keynes's Critique</h5>
                                <p>Keynes fundamentally disagreed, arguing that there was no guarantee that all income earned would be spent. Savings represent a leakage from the circular flow. If planned savings do not equal planned investment, then aggregate demand can be less than aggregate supply, leading to unsold goods and persistent unemployment.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-8">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 8: The Principle of Effective Demand</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Keynes\'s principle of effective demand states that the level of employment is determined by the point where the aggregate demand curve intersects the aggregate supply curve. If this equilibrium occurs at a level below full employment, the economy can get stuck in an unemployment equilibrium.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Keynesian Framework</h5>
                                <p>Keynes's central argument was that the level of output and employment is determined by the level of aggregate demand (AD). He introduced the concept of **effective demand**, which is the point where the aggregate demand function intersects the aggregate supply function (AS). The AS curve shows the revenue firms need to receive to employ a certain number of workers, while the AD curve shows the revenue they expect to receive.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Unemployment Equilibrium</h5>
                                <p>Unlike the classicals, Keynes showed that this equilibrium point does not have to be at full employment. If aggregate demand is low, the economy can reach a stable equilibrium with high levels of "involuntary unemployment"—people who are willing to work at the current wage but cannot find jobs. This provided a powerful explanation for the Great Depression.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-9">
                        <AccordionTrigger className="text-lg font-semibold">Chapters 9-10: The Consumption Function</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The consumption function describes the relationship between income and consumption. Keynes proposed that consumption increases with income, but not as quickly. The formula C = a + bY captures this, where \'b\' is the marginal propensity to consume (MPC).'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Keynes's Psychological Law of Consumption</h5>
                                <p>Keynes posited that there is a stable relationship between consumption and income. His "fundamental psychological law" states that as income rises, consumption also rises, but by a smaller amount. This is captured by the consumption function:</p>
                                <blockquote className="border-l-4 pl-4 italic"><code className="font-bold">C = a + bY</code></blockquote>
                                <p>Here, 'a' is autonomous consumption (spending even with zero income), and 'b' is the **Marginal Propensity to Consume (MPC)**, or the fraction of each extra dollar of income that is spent (<code className="font-bold">ΔC/ΔY</code>).</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Modern Theories of Consumption</h5>
                                <p>Later economists refined this idea:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Relative Income Hypothesis (Duesenberry):</strong> People's consumption is influenced by their neighbors' spending ("keeping up with the Joneses") and their own past peak income.</li>
                                    <li><strong>Permanent Income Hypothesis (Friedman):</strong> Consumption depends not on current income, but on long-term expected "permanent" income.</li>
                                    <li><strong>Life-Cycle Hypothesis (Modigliani):</strong> Individuals plan their consumption and savings over their lifetime, saving during their working years to fund retirement.</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-11">
                        <AccordionTrigger className="text-lg font-semibold">Chapter 11: The Investment Function</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Investment decisions depend on a comparison between the expected rate of profit, known as the Marginal Efficiency of Capital (MEC), and the interest rate. Investment is undertaken as long as the MEC is greater than the interest rate.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The MEC and Interest Rates</h5>
                                <p>Keynes argued that firms decide whether to invest by comparing the expected rate of return from a new capital asset with the cost of borrowing funds to finance it (the interest rate). This expected return is called the **Marginal Efficiency of Capital (MEC)**. A firm will undertake an investment project if its MEC is greater than or equal to the market interest rate.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Modern Investment Theories</h5>
                                <p>Other factors also influence investment:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Accelerator Principle:</strong> Investment is not just autonomous but is also induced by changes in national income or output. Firms invest more when they expect demand to grow.</li>
                                    <li><strong>Tobin’s q Theory:</strong> Investment is related to the stock market. Tobin's q is the ratio of a firm's market value to the replacement cost of its assets. If q > 1, it's profitable to invest in new capital.</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-12">
                        <AccordionTrigger className="text-lg font-semibold">Chapters 12-15: The Multiplier and Accelerator</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The multiplier effect means that an initial change in spending (like investment) leads to a larger final change in national income. The accelerator principle states that investment increases when demand or output grows. Together, they explain the dynamics of business cycles.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Investment Multiplier</h5>
                                <p>Keynes's multiplier shows how an initial change in autonomous spending (e.g., investment) can have a magnified effect on national income. The size of the multiplier depends on the MPC:</p>
                                <blockquote className="border-l-4 pl-4 italic"><code className="font-bold">Multiplier (k) = 1 / (1 - MPC) = 1 / MPS</code></blockquote>
                                <p>Where MPS is the Marginal Propensity to Save.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Accelerator Principle</h5>
                                <p>The accelerator links the level of net investment to changes in the level of output. If demand for consumer goods rises, firms will need to invest in more capital goods to meet that demand.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Super-Multiplier</h5>
                                <p>The interaction of the multiplier and the accelerator can generate cyclical fluctuations in the economy. An initial increase in spending is amplified by the multiplier, which in turn induces more investment via the accelerator, leading to a self-reinforcing upswing (or downswing). This interaction is a key part of theories of the business cycle.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-4">
            <AccordionTrigger className="text-xl font-semibold">Part IV: Monetary Theory</AccordionTrigger>
            <AccordionContent>
                 <Accordion type="single" collapsible className="w-full pl-4" defaultValue="chapter-16">
                    <AccordionItem value="chapter-16">
                        <AccordionTrigger className="text-lg font-semibold">Quantity Theory and Keynesian Views</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Monetary theory deals with the role of money in the economy. Early theories focused on the direct link between money supply and prices, while Keynes introduced the role of interest rates and liquidity preference.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Quantity Theory of Money</h5>
                                <p>This classical view posits a direct relationship between the quantity of money and the price level. The Fisher equation of exchange is: <code className="font-bold">MV = PT</code>, where M is the money supply, V is the velocity of money, P is the price level, and T is the volume of transactions. The Cambridge cash-balance approach focuses on money demand: <code className="font-bold">M = kPY</code>, where k is the fraction of income people wish to hold as cash.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Keynes’s Liquidity Preference Theory</h5>
                                <p>Keynes argued that the demand for money (liquidity preference) arises from three motives: the transactions motive (for daily purchases), the precautionary motive (for unforeseen expenses), and the speculative motive (to hold money as an asset, expecting interest rates to rise and bond prices to fall). This speculative demand creates a 'liquidity trap' at very low interest rates, where monetary policy becomes ineffective.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-17">
                        <AccordionTrigger className="text-lg font-semibold">Modern Monetary Theories and Policies</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Modern monetarism, led by Milton Friedman, re-emphasized the role of the money supply in determining nominal income in the long run. Central banks use various tools to manage the money supply and achieve policy goals.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Friedman’s Monetarism</h5>
                                <p>Milton Friedman's modern quantity theory argues that "inflation is always and everywhere a monetary phenomenon." While short-run changes in money supply can affect output, in the long run, they primarily affect the price level. This led to policy recommendations for a steady, predictable growth in the money supply.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Money Supply Process</h5>
                                <p>The central bank controls the monetary base (high-powered money), but the total money supply is determined by the money multiplier, which depends on the currency-deposit ratio and the reserve-requirement ratio. Commercial banks create money through the process of lending.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Central Banking Tools</h5>
                                <p>Central banks use several tools to control the money supply: the Cash Reserve Ratio (CRR), the Statutory Liquidity Ratio (SLR), Open Market Operations (OMO), and the bank rate (or discount rate).</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                 </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-5">
            <AccordionTrigger className="text-xl font-semibold">Part V: Inflation and Business Cycles</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4">
                    <AccordionItem value="chapter-18">
                        <AccordionTrigger className="text-lg font-semibold">Inflation and The Phillips Curve</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Inflation is a sustained increase in the general price level. It can be caused by excess demand (demand-pull), rising production costs (cost-push), or structural issues in an economy. The Phillips Curve suggests a short-run trade-off between inflation and unemployment.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Theories of Inflation</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Demand-Pull Inflation:</strong> Occurs when aggregate demand outpaces aggregate supply, often described as "too much money chasing too few goods."</li>
                                    <li><strong>Cost-Push Inflation:</strong> Arises from an increase in the costs of production, such as wages or raw material prices, which forces firms to raise their prices.</li>
                                    <li><strong>Structural Inflation:</strong> Common in developing countries, this is caused by bottlenecks in specific sectors of the economy (e.g., agriculture) that lead to price rises.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Phillips Curve</h5>
                                <p>The original Phillips Curve showed a stable, inverse relationship between the rate of unemployment and the rate of wage inflation. This suggested a policy trade-off: policymakers could choose lower unemployment at the cost of higher inflation, or vice versa.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Stagflation</h5>
                                <p>In the 1970s, many economies experienced **stagflation**—simultaneously high inflation and high unemployment. This broke down the simple Phillips Curve relationship and led to the development of the expectations-augmented Phillips Curve, which posits that in the long run, there is no trade-off, and the economy returns to the 'natural rate of unemployment' regardless of the inflation rate.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-19">
                        <AccordionTrigger className="text-lg font-semibold">Business Cycles</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Business cycles are the recurrent, but not periodic, fluctuations in aggregate economic activity. The phases include expansion, peak, contraction (recession), and trough. Theories explain these cycles through factors like innovation, monetary policy, or the multiplier-accelerator interaction.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Phases of the Business Cycle</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Expansion (or Boom):</strong> A period of rising output, employment, and income.</li>
                                    <li><strong>Peak:</strong> The highest point of the expansion.</li>
                                    <li><strong>Contraction (or Recession):</strong> A period of falling output, employment, and income. A severe contraction is a depression.</li>
                                    <li><strong>Trough:</strong> The lowest point of the contraction, after which a new expansion begins.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Theories of Business Cycles</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Innovation Theory (Schumpeter):</strong> Major technological innovations occur in waves, leading to bursts of investment and growth, followed by periods of adjustment.</li>
                                    <li><strong>Monetary Theories (Hawtrey, Friedman):</strong> Changes in the money supply and credit conditions are the primary drivers of business cycles.</li>
                                    <li><strong>Multiplier-Accelerator Interaction (Samuelson, Hicks):</strong> The interaction between the multiplier (which amplifies spending) and the accelerator (which links investment to changes in output) can generate cyclical fluctuations.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Counter-Cyclical Policies</h5>
                                <p>Governments use counter-cyclical fiscal policy (e.g., increasing spending during a recession) and monetary policy (e.g., cutting interest rates during a recession) to smooth out the business cycle and stabilize the economy.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-6">
            <AccordionTrigger className="text-xl font-semibold">Part VI: Growth Models</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4">
                    <AccordionItem value="chapter-20">
                        <AccordionTrigger className="text-lg font-semibold">Harrod-Domar and Solow-Swan Models</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Economic growth models attempt to explain the long-run growth rate of an economy. The Harrod-Domar model emphasizes the roles of saving and capital, while the Solow-Swan model introduces diminishing returns and highlights the importance of technological progress.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Harrod-Domar Model</h5>
                                <p>This model suggests that the economy's growth rate depends directly on the national savings rate and inversely on the capital-output ratio. A key conclusion is that economies are inherently unstable and prone to a "knife-edge" problem, where any deviation from the stable growth path leads to either ever-increasing unemployment or persistent inflation.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Solow-Swan Model</h5>
                                <p>This neoclassical growth model introduces two key concepts: diminishing returns to capital and substitutability between capital and labor. Unlike Harrod-Domar, it predicts that economies will converge to a stable "steady-state" level of output per worker. In the long run, sustained growth in per capita income is only possible through technological progress, which is assumed to be exogenous (coming from outside the model).</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-21">
                        <AccordionTrigger className="text-lg font-semibold">Endogenous Growth and Golden Rule</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Endogenous growth theories explain long-run growth as an outcome of internal economic processes, like investment in human capital and R&D. The Golden Rule of Accumulation identifies the savings rate that maximizes consumption per person in the long run.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Endogenous Growth Theory</h5>
                                <p>Dissatisfied with the Solow model's reliance on exogenous technological progress, economists like Paul Romer and Robert Lucas developed endogenous growth theories. These models suggest that long-run growth can be sustained by internal factors like investment in human capital (education and skills), research and development (R&D), and knowledge spillovers. These factors can prevent the onset of diminishing returns to capital.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Golden Rule of Accumulation</h5>
                                <p>This concept identifies the specific steady-state savings rate that maximizes consumption per capita for all future generations. At the Golden Rule steady state, the marginal product of capital equals the rate of depreciation plus population growth. Saving more than this amount would increase output but reduce consumption, while saving less would increase current consumption at the expense of future generations.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-7">
            <AccordionTrigger className="text-xl font-semibold">Part VII: Macroeconomic Policies</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4">
                    <AccordionItem value="chapter-22">
                        <AccordionTrigger className="text-lg font-semibold">Monetary and Fiscal Policy</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'Monetary and fiscal policies are the two main tools governments use to manage the economy. Monetary policy involves managing the money supply and interest rates, while fiscal policy involves government spending and taxation.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Monetary Policy</h5>
                                <p>Conducted by the central bank, monetary policy aims to achieve price stability, full employment, and economic growth. Its primary tools include:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Open Market Operations (OMO):</strong> The buying and selling of government securities to change the money supply.</li>
                                    <li><strong>Reserve Requirements (CRR/SLR):</strong> The fraction of deposits that banks are required to hold in reserve.</li>
                                    <li><strong>Discount Rate (or Repo Rate):</strong> The interest rate at which the central bank lends to commercial banks.</li>
                                </ul>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Fiscal Policy</h5>
                                <p>Conducted by the government, fiscal policy uses government spending and taxation to influence aggregate demand. Expansionary fiscal policy (increased spending or lower taxes) is used to combat recessions, while contractionary policy (decreased spending or higher taxes) is used to fight inflation. A key debate is about "crowding out," where increased government borrowing raises interest rates and reduces private investment.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-23">
                        <AccordionTrigger className="text-lg font-semibold">The IS-LM Model and Policy Debates</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The IS-LM model integrates the goods market and the money market to show the joint determination of income and interest rates. It is a key framework for analyzing the effectiveness of monetary and fiscal policy, though it faces critiques regarding its assumptions about expectations.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The IS-LM Framework</h5>
                                <p>The **IS (Investment-Saving) curve** represents all combinations of interest rates and income where the goods market is in equilibrium. The **LM (Liquidity-Money) curve** represents equilibrium in the money market. Their intersection determines the overall macroeconomic equilibrium.</p>
                                <p>The model shows that the effectiveness of policy depends on the slopes of the curves. For example, fiscal policy is most effective when the LM curve is flat (high interest elasticity of money demand), while monetary policy is most effective when the IS curve is flat (high interest elasticity of investment).</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Lucas Critique</h5>
                                <p>Robert Lucas argued that traditional macroeconomic models like IS-LM were flawed because they failed to account for how people's expectations change in response to policy changes. If people anticipate a policy (like monetary expansion), they will adjust their behavior, potentially neutralizing the policy's intended effect. This critique highlighted the importance of expectations in macroeconomics.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-8">
            <AccordionTrigger className="text-xl font-semibold">Part VIII: Modern Macroeconomics</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4">
                    <AccordionItem value="chapter-24">
                        <AccordionTrigger className="text-lg font-semibold">New Classical and Real Business Cycle Theory</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'New Classical economics builds on the idea of rational expectations, arguing that predictable government policies are ineffective because people anticipate them. Real Business Cycle theory suggests that economic fluctuations are efficient responses to real shocks, like changes in technology.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Rational Expectations</h5>
                                <p>The rational expectations hypothesis assumes that people use all available information to make the best possible forecasts about the future. A key implication is the **Policy Ineffectiveness Proposition**, which states that systematic, predictable stabilization policies cannot affect real output or employment because they will be fully anticipated by rational agents.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Real Business Cycle (RBC) Theory</h5>
                                <p>RBC theory views business cycles as the economy's optimal response to real, unpredictable shocks to technology or productivity. In this view, recessions are periods where a negative productivity shock causes a voluntary reduction in work effort and output. RBC models assume perfectly flexible wages and prices and argue there is no role for government stabilization policy.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-25">
                        <AccordionTrigger className="text-lg font-semibold">New Keynesian Economics</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'New Keynesian economics provides microeconomic foundations for Keynesian conclusions, such as the idea that wages and prices can be "sticky." This stickiness justifies the use of stabilization policy to combat recessions.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Microfoundations for Stickiness</h5>
                                <p>While accepting rational expectations, New Keynesians argue that wages and prices do not adjust instantly. They provide several reasons for this "stickiness":</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Menu Costs:</strong> It can be costly for firms to change their prices.</li>
                                    <li><strong>Efficiency Wages:</strong> Firms may pay above-market wages to motivate workers, making them reluctant to cut wages during a downturn.</li>
                                    <li><strong>Coordination Failures:</strong> It may be in no single firm's interest to cut its price unless all other firms do so simultaneously.</li>
                                </ul>
                                <p>Because of these rigidities, a fall in aggregate demand can lead to a prolonged recession. This provides a rationale for active government intervention through monetary and fiscal policy to stabilize the economy.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="part-9">
            <AccordionTrigger className="text-xl font-semibold">Part IX: Open Economy Macroeconomics</AccordionTrigger>
            <AccordionContent>
                <Accordion type="single" collapsible className="w-full pl-4">
                    <AccordionItem value="chapter-26">
                        <AccordionTrigger className="text-lg font-semibold">Balance of Payments and Adjustment</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The Balance of Payments records a country\'s international transactions. Disequilibrium can be corrected through several mechanisms, including changes in exchange rates, domestic absorption, or money supply.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">The Balance of Payments (BOP)</h5>
                                <p>The BOP has two main components: the **Current Account** (trade in goods and services, income, transfers) and the **Capital and Financial Account** (trade in assets). A current account deficit must be financed by a capital account surplus (i.e., by borrowing from abroad).</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Adjustment Mechanisms</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Elasticity Approach:</strong> Devaluation of a currency can improve the trade balance if the sum of the elasticities of demand for imports and exports is greater than one (the Marshall-Lerner condition).</li>
                                    <li><strong>Absorption Approach:</strong> A trade deficit means a country is "absorbing" (consuming and investing) more than it produces. To fix this, the country must either increase its output or reduce its absorption.</li>
                                    <li><strong>Monetary Approach:</strong> This view treats the BOP as a monetary phenomenon. A deficit is caused by an excess supply of money in the domestic economy, which is corrected as people spend the excess money on foreign goods and assets.</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-27">
                        <AccordionTrigger className="text-lg font-semibold">Mundell-Fleming Model and Exchange Rates</AccordionTrigger>
                        <AccordionContent className="prose max-w-none dark:prose-invert">
                           <div className="pl-4 border-l-2 border-border ml-2 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <TextToSpeech text={'The Mundell-Fleming model is the open-economy version of the IS-LM model. It shows how policy effectiveness depends critically on the exchange rate regime (fixed vs. floating) and the degree of capital mobility.'} />
                                <h5 className="font-semibold text-md mb-2 text-foreground">Policy Effectiveness</h5>
                                <p>Under a **floating exchange rate** and high capital mobility, monetary policy is very effective, while fiscal policy is ineffective. An expansionary monetary policy lowers interest rates, causing capital outflow, which depreciates the currency and boosts net exports. Fiscal expansion, however, raises interest rates, causing an appreciation that "crowds out" net exports completely.</p>
                                <p>Under a **fixed exchange rate**, the opposite is true. Fiscal policy is very effective, while monetary policy is powerless. The central bank must use monetary policy to hold the exchange rate fixed, so it cannot simultaneously pursue other goals.</p>
                                <h5 className="font-semibold text-md mb-2 text-foreground">Exchange Rate Theories</h5>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Purchasing Power Parity (PPP):</strong> In the long run, exchange rates should adjust to equalize the price of a common basket of goods across countries.</li>
                                    <li><strong>Monetary Approach:</strong> The exchange rate is determined by the relative supply and demand for different national monies.</li>
                                    <li><strong>Portfolio Balance Approach:</strong> The exchange rate is determined by the supply and demand for a range of financial assets (domestic and foreign bonds).</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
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
                    <h4 className="font-semibold text-lg text-foreground">What is Econometrics?</h4>
                    <p>Econometrics is the application of statistical methods to economic data. It is the bridge between economic theory and real-world observation, allowing us to test hypotheses and estimate the magnitude of economic relationships. The core goal is often to infer causality—for example, does a change in one variable cause a change in another?</p>
                    
                    <h4 className="font-semibold text-lg text-foreground">The Econometric Model</h4>
                    <p>Analysis begins by translating an economic theory into an econometric model. For instance, to study the effect of education on wages, we might propose a simple linear model:</p>
                    <blockquote className="border-l-4 pl-4 italic">
                        wage = β₀ + β₁educ + u
                    </blockquote>
                    <p>Here, <i className="italic">wage</i> is the dependent variable, and <i className="italic">educ</i> is the independent variable. The parameter β₁ represents the return to an additional year of education. The term <i className="italic">u</i> is the error term, capturing all other unobserved factors that might affect wages (like innate ability, motivation, or luck).</p>
                    <p>A key goal is to estimate the parameters (the βs) under the <strong className="text-foreground">ceteris paribus</strong> assumption, which means "holding other factors constant."</p>

                    <h4 className="font-semibold text-lg text-foreground">Types of Economic Data</h4>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong className="text-foreground">Cross-Sectional Data:</strong> Observations on different units (individuals, firms, countries) at a single point in time. This is often assumed to be a random sample from the population.</li>
                        <li><strong className="text-foreground">Time Series Data:</strong> Observations on a single unit over multiple time periods (e.g., monthly GDP, annual inflation). The temporal ordering is crucial, and observations are often correlated over time (serial correlation).</li>
                        <li><strong className="text-foreground">Pooled Cross Sections:</strong> Combines two or more cross-sectional datasets from different time periods. Useful for evaluating the impact of a policy change.</li>
                        <li><strong className="text-foreground">Panel (or Longitudinal) Data:</strong> Follows the same individual units over time. This is a powerful data structure that allows for controlling for unobserved, time-invariant characteristics of each unit.</li>
                    </ul>

                    <h4 className="font-semibold text-lg text-foreground">Causality and Observational Data</h4>
                    <p>Unlike in the natural sciences, economists can rarely conduct controlled experiments. We primarily work with <strong className="text-foreground">observational data</strong>, where it is challenging to separate correlation from causation. Econometrics provides the tools to carefully build models that can get us closer to making causal inferences from such data.</p>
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
                                <h4 className="font-semibold text-lg text-foreground">The Model</h4>
                                <p>The simple linear regression model relates a dependent variable <i className="italic">y</i> to a single independent variable <i className="italic">x</i>:</p>
                                <blockquote className="border-l-4 pl-4 italic">
                                    y = β₀ + β₁x + u
                                </blockquote>

                                <h4 className="font-semibold text-lg text-foreground">Ordinary Least Squares (OLS)</h4>
                                <p>The parameters β₀ and β₁ are estimated by OLS, which minimizes the sum of squared residuals (SSR). The formulas for the OLS estimators are:</p>
                                <blockquote className="border-l-4 pl-4">
                                    <p className="italic">{"β̂₁ = Cov(x,y) / Var(x)"}</p>
                                    <p className="italic">{"β̂₀ = ȳ - β̂₁x̄"}</p>
                                </blockquote>
                                <p>Where x̄ and ȳ are the sample means.</p>

                                <h4 className="font-semibold text-lg text-foreground">Goodness-of-Fit</h4>
                                <p>The <strong className="text-foreground">R-squared (R²)</strong> measures the proportion of the total variation in <i className="italic">y</i> that is explained by the model. It ranges from 0 to 1.</p>
                                <blockquote className="border-l-4 pl-4 italic">
                                    R² = 1 - (SSR / SST)
                                </blockquote>

                                <h4 className="font-semibold text-lg text-foreground">Functional Form</h4>
                                <p>The chapter explores different functional forms, like log-transformations (log-level, level-log, log-log), which are crucial for modeling non-linear relationships and interpreting coefficients as semi-elasticities or elasticities.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-3">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 3: Multiple Regression Analysis: Estimation</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">The Model</h4>
                                <p>Multiple regression allows for multiple independent variables:</p>
                                <blockquote className="border-l-4 pl-4 italic">
                                    y = β₀ + β₁x₁ + β₂x₂ + ... + βₖxₖ + u
                                </blockquote>
                                <p>The coefficient βⱼ is interpreted as the change in <i className="italic">y</i> for a one-unit change in xⱼ, holding all other x variables constant (<i className="italic">ceteris paribus</i>).</p>

                                <h4 className="font-semibold text-lg text-foreground">Omitted Variable Bias</h4>
                                <p>If a relevant variable that is correlated with the included variables is omitted from the model, the OLS estimators will be biased.</p>

                                <h4 className="font-semibold text-lg text-foreground">Multicollinearity</h4>
                                <p>This occurs when independent variables are highly correlated with each other. It doesn't cause bias but inflates the variance (and standard errors) of the OLS estimators, making them imprecise.</p>

                                <h4 className="font-semibold text-lg text-foreground">Adjusted R-squared</h4>
                                <p>The <strong className="text-foreground">Adjusted R²</strong> is a modification of R² that penalizes the inclusion of additional, irrelevant variables, making it a better metric for comparing models with different numbers of predictors.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-4">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 4: Multiple Regression Analysis: Inference</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">Hypothesis Testing</h4>
                                <p>Under the classical linear model assumptions, we can perform hypothesis tests on the population parameters.</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-foreground">t-test:</strong> Used to test a hypothesis about a single coefficient (e.g., H₀: βⱼ = 0). The t-statistic is calculated as:
                                        <blockquote className="border-l-4 pl-4 italic mt-2">
                                            t = (β̂ⱼ - βⱼ,₀) / se(β̂ⱼ)
                                        </blockquote>
                                    </li>
                                    <li><strong className="text-foreground">F-test:</strong> Used to test joint hypotheses involving multiple coefficients (e.g., H₀: β₁ = 0 and β₂ = 0).</li>
                                </ul>
                                <h4 className="font-semibold text-lg text-foreground">Confidence Intervals</h4>
                                <p>A confidence interval provides a range of plausible values for a population parameter. For example, a 95% CI for βⱼ is calculated as:</p>
                                <blockquote className="border-l-4 pl-4 italic">
                                    CI(βⱼ) = β̂ⱼ ± tₑ * se(β̂ⱼ)
                                </blockquote>
                                <h4 className="font-semibold text-lg text-foreground">Statistical vs. Economic Significance</h4>
                                <p>A result can be statistically significant (low p-value) but have a very small magnitude, making it economically insignificant. It's crucial to interpret both.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-5">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 5: Multiple Regression Analysis: OLS Asymptotics</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">Asymptotic Properties</h4>
                                <p>This chapter deals with the properties of OLS estimators as the sample size (n) grows infinitely large.</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-foreground">Consistency:</strong> The OLS estimator β̂ⱼ is consistent for βⱼ, meaning it converges in probability to the true value as n → ∞.</li>
                                    <li><strong className="text-foreground">Asymptotic Normality:</strong> The distribution of the OLS estimator approaches a normal distribution in large samples. This is a powerful result because it means we can use t-tests and F-tests even if the underlying error term <i className="italic">u</i> is not normally distributed.</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-6">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 6: Multiple Regression Analysis: Further Issues</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">Functional Form Issues</h4>
                                <p>This chapter delves deeper into choosing the right functional form for the regression model, covering:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-foreground">Logarithmic Models:</strong> How to interpret coefficients in log-level, level-log, and log-log models (elasticities).</li>
                                    <li><strong className="text-foreground">Quadratic and Polynomial Terms:</strong> Used to model non-linear, diminishing, or increasing effects.</li>
                                    <li><strong className="text-foreground">Interaction Terms:</strong> Allow the effect of one independent variable on <i className="italic">y</i> to depend on the level of another independent variable.</li>
                                </ul>
                                <h4 className="font-semibold text-lg text-foreground">Model Specification</h4>
                                <p>It discusses the trade-offs in model selection and provides an overview of model selection criteria like Adjusted R² and information criteria (AIC, BIC).</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-7">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 7: Multiple Regression Analysis with Qualitative Information</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">Dummy Variables</h4>
                                <p>Qualitative information (e.g., gender, race, location) can be incorporated into regression models using <strong className="text-foreground">dummy (or binary) variables</strong>, which take a value of 0 or 1. This allows for testing for differences in intercepts or slopes between groups.</p>
                                <h4 className="font-semibold text-lg text-foreground">Linear Probability Model (LPM)</h4>
                                <p>When the dependent variable is binary, the <strong className="text-foreground">LPM</strong> is a simple approach where the OLS regression is run as usual. The predicted values are interpreted as predicted probabilities. While easy to use, the LPM has significant drawbacks (e.g., predicted probabilities can be outside the [0,1] range), leading to more advanced models like logit and probit.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-8">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 8: Heteroskedasticity</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">The Problem</h4>
                                <p><strong className="text-foreground">Heteroskedasticity</strong> occurs when the variance of the error term <i className="italic">u</i> is not constant across observations (i.e., Var(u|x) depends on x). While OLS remains unbiased and consistent, the standard errors become invalid, rendering t-tests and F-tests unreliable.</p>
                                <h4 className="font-semibold text-lg text-foreground">Detection and Correction</h4>
                                <p>Tests like the <strong className="text-foreground">Breusch-Pagan test</strong> and <strong className="text-foreground">White's test</strong> can detect heteroskedasticity. The standard solution is to use <strong className="text-foreground">heteroskedasticity-robust standard errors</strong>, which correct the standard errors to allow for valid inference even when heteroskedasticity is present.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-9">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 9: More on Specification and Data Issues</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <h4 className="font-semibold text-lg text-foreground">Model Misspecification</h4>
                                <p>This chapter addresses several advanced issues:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-foreground">Functional Form Misspecification:</strong> The <strong className="text-foreground">Ramsey RESET test</strong> can help detect if the model is missing important non-linearities.</li>
                                    <li><strong className="text-foreground">Measurement Error:</strong> Error in measuring variables can lead to biased estimates, often biasing coefficients toward zero (attenuation bias).</li>
                                </ul>
                                <h4 className="font-semibold text-lg text-foreground">Data Problems</h4>
                                <p>The chapter also discusses practical data problems like handling missing data, identifying influential outliers, and the problem of non-random sample selection, which can lead to <strong className="text-foreground">sample selection bias</strong>.</p>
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
                                <p>Time series data introduce new challenges due to their chronological ordering. This chapter covers the basics of handling trends and seasonality. A key assumption for OLS is <strong className="text-foreground">stationarity</strong> (meaning the series' statistical properties don't change over time). Including a time trend or seasonal dummy variables in the regression can often account for non-stationarity.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-11">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 11: Further Issues in Using OLS with Time Series Data</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter discusses <strong className="text-foreground">highly persistent</strong> time series, such as random walks. Regressing one random walk on another can lead to a <strong className="text-foreground">spurious regression</strong>—a high R² and significant t-statistic even when the variables are unrelated. Using <strong className="text-foreground">first-differences</strong> of the variables is a common way to address this. The chapter also introduces <strong className="text-foreground">lagged dependent variables</strong> to model dynamic relationships over time.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-12">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 12: Serial Correlation and Heteroskedasticity in Time Series Regressions</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p><strong className="text-foreground">Serial correlation</strong> (or autocorrelation) occurs when the error terms in a time series regression are correlated with each other over time. This makes OLS inefficient and standard errors invalid. Tests like the <strong className="text-foreground">Durbin-Watson</strong> and <strong className="text-foreground">Breusch-Godfrey</strong> tests can detect it. The solution is to use <strong className="text-foreground">Newey-West robust standard errors</strong> or to transform the model using Generalized Least Squares (GLS).</p>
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
                                <p>This chapter introduces methods for analyzing data that has both cross-sectional and time-series dimensions. A powerful tool for policy analysis using pooled cross sections is the <strong className="text-foreground">difference-in-differences (DiD)</strong> estimator, which compares the change in outcomes over time between a treatment group and a control group. The introduction to <strong className="text-foreground">panel data</strong> shows how having repeated observations on the same units over time can help control for unobserved heterogeneity.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-14">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 14: Advanced Panel Data Methods</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter covers two primary methods for panel data:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-foreground">Fixed Effects (FE) Model:</strong> This model eliminates time-invariant unobserved heterogeneity by "demeaning" the data—subtracting the time-average from each variable for each individual. It is consistent even if the unobserved effects are correlated with the regressors.</li>
                                    <li><strong className="text-foreground">Random Effects (RE) Model:</strong> This model assumes the unobserved effect is uncorrelated with the regressors and uses GLS for a more efficient estimation. The <strong className="text-foreground">Hausman test</strong> is used to choose between FE and RE.</li>
                                </ul>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-15">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 15: Instrumental Variables Estimation and Two Stage Least Squares</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>When a regressor is <strong className="text-foreground">endogenous</strong> (correlated with the error term), OLS is inconsistent. <strong className="text-foreground">Instrumental Variables (IV)</strong> estimation provides a solution. A valid instrument must be (1) correlated with the endogenous regressor (relevance) and (2) uncorrelated with the error term (exogeneity). <strong className="text-foreground">Two-Stage Least Squares (2SLS)</strong> is the most common IV method.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="chapter-16">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 16: Simultaneous Equations Models</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter deals with models where variables are determined simultaneously, such as a supply and demand system. Applying OLS to a single equation in such a system leads to <strong className="text-foreground">simultaneous equations bias</strong>. The chapter discusses the conditions for <strong className="text-foreground">identification</strong> (determining whether an equation's parameters can be estimated) and shows how 2SLS can be used to obtain consistent estimates.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-17">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 17: Limited Dependent Variable Models and Sample Selection Corrections</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter introduces models for dependent variables that are not continuous. <strong className="text-foreground">Logit and probit models</strong> are used for binary outcomes, <strong className="text-foreground">Tobit models</strong> for censored data, and <strong className="text-foreground">Poisson regression</strong> for count data. These models are typically estimated using Maximum Likelihood Estimation. The chapter also covers the <strong className="text-foreground">Heckman model</strong> for correcting sample selection bias.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-18">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 18: Advanced Time Series Topics</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>This chapter covers advanced time series concepts, including testing for <strong className="text-foreground">unit roots</strong> (non-stationarity) using the <strong className="text-foreground">Dickey-Fuller test</strong>. It introduces <strong className="text-foreground">cointegration</strong>, which describes a long-run equilibrium relationship between two or more non-stationary time series, and the corresponding <strong className="text-foreground">Error Correction Model (ECM)</strong> that links short-run dynamics to this long-run relationship.</p>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="chapter-19">
                        <AccordionTrigger className="text-xl font-semibold pl-4">Chapter 19: Carrying Out an Empirical Project</AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none dark:prose-invert">
                           <div className="pl-8 border-l-2 border-border ml-6 space-y-4 py-4 text-base text-muted-foreground leading-relaxed">
                                <p>The final chapter provides a practical roadmap for conducting empirical research. It covers all the stages, from formulating a research question and reviewing existing literature to collecting and cleaning data, estimating models, performing robustness checks, and finally, presenting the results in a clear and professional manner. The emphasis is on transparently reporting results, interpreting them in an economically meaningful way, and acknowledging the limitations of the analysis.</p>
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

    

    

