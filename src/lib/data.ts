import { Banknote, BookCopy, Briefcase, Calculator, CheckSquare, FunctionSquare, Gamepad2, LayoutDashboard, Lightbulb, Ship, Sigma, Sprout, Trophy, TrendingUp, User, Users } from "lucide-react";

export const STUDY_MODULES = [
    { slug: "macroeconomics", title: "Macroeconomics", icon: TrendingUp, description: "Study of the economy as a whole, including inflation, unemployment, and economic growth." },
    { slug: "microeconomics", title: "Microeconomics", icon: Users, description: "Study of individual economic agents, including households and firms." },
    { slug: "development-economics", title: "Development Economics", icon: Sprout, description: "Study of the economic aspects of the development process in low-income countries." },
    { slug: "international-trade", title: "International Trade", icon: Ship, description: "Study of the exchange of goods and services between countries." },
    { slug: "international-finance", title: "International Finance", icon: Banknote, description: "Study of monetary and macroeconomic relations between countries." },
    { slug: "econometrics", title: "Econometrics", icon: FunctionSquare, description: "Application of statistical methods to economic data." },
    { slug: "mathematical-statistical-economics", title: "Mathematical & Statistical Economics", icon: Sigma, description: "Application of mathematical methods in economics." },
];

export const TOOLS_LINKS = [
    { href: "/game", label: "Play Game", icon: Gamepad2 },
    { href: "/tutor", label: "AI Tutor", icon: Lightbulb },
    { href: "/problem-solver", label: "Problem Solver", icon: Calculator },
    { href: "/dictionary", label: "Dictionary", icon: BookCopy },
    { href: "/case-studies", label: "Case Studies", icon: Briefcase },
    { href: "/quizzes", label: "Quizzes", icon: CheckSquare },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/profile", label: "Profile", icon: User },
]

export const DICTIONARY_TERMS = [
  { term: "Absolute Advantage", definition: "The ability of a party (an individual, or firm, or country) to produce a greater quantity of a good, product, or service than competitors, using the same amount of resources." },
  { term: "Aggregate Demand (AD)", definition: "The total demand for final goods and services in an economy at a given time. It specifies the amounts of goods and services that will be purchased at all possible price levels." },
  { term: "Balance of Payments (BOP)", definition: "The record of all economic transactions between the residents of a country and the rest of the world in a particular period (over a quarter of a year or more commonly over a year)." },
  { term: "Comparative Advantage", definition: "An economic term that refers to an economy's ability to produce goods and services at a lower opportunity cost than that of trade partners." },
  { term: "Elasticity", definition: "A measure of a variable's sensitivity to a change in another variable. In economics, elasticity refers to the degree to which individuals, consumers, or producers change their demand or the amount supplied in response to price or income changes." },
  { term: "Gross Domestic Product (GDP)", definition: "A monetary measure of the market value of all the final goods and services produced in a specific time period by countries." },
  { term: "Inflation", definition: "A quantitative measure of the rate at which the average price level of a basket of selected goods and services in an economy increases over some period of time." },
  { term: "Opportunity Cost", definition: "The loss of potential gain from other alternatives when one alternative is chosen." },
  { term: "Law of Supply and Demand", definition: "A theory that explains the interaction between the sellers of a resource and the buyers for that resource. The theory defines what effect the relationship between the availability of a particular product and the desire (or demand) for that product has on its price." },
];
