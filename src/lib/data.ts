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

const MICROECONOMICS_UNITS = [
    { 
        id: "unit-1",
        title: "Unit 1: Introduction to Economics",
        lessons: [
            {
                id: "lesson-1",
                title: "Lesson 1: Nature and Methodology of Economics",
                questions: [
                    {
                        question: "Economics is primarily the study of:",
                        options: ["How to make money in the stock market", "How societies manage their scarce resources", "The role of government in business", "How to run a business successfully"],
                        correctAnswer: "How societies manage their scarce resources"
                    },
                    {
                        question: "The difference between microeconomics and macroeconomics is that:",
                        options: ["Microeconomics studies the economy as a whole, while macroeconomics studies individual markets.", "Microeconomics studies individual decision-making, while macroeconomics studies the economy's overall performance.", "Microeconomics is descriptive, while macroeconomics is prescriptive.", "Microeconomics deals with facts, while macroeconomics deals with opinions."],
                        correctAnswer: "Microeconomics studies individual decision-making, while macroeconomics studies the economy's overall performance."
                    },
                ]
            },
            {
                id: "lesson-2",
                title: "Lesson 2: The Basic Problems of an Economy",
                questions: [
                    {
                        question: "What is the fundamental economic problem that all societies face?",
                        options: ["Unlimited resources and limited wants", "Scarcity of resources and unlimited wants", "Technological advancement", "Distribution of income"],
                        correctAnswer: "Scarcity of resources and unlimited wants"
                    },
                    {
                        question: "The opportunity cost of a decision is defined as the value of the:",
                        options: ["Chosen alternative", "Best foregone alternative", "Sum of all alternatives", "Price of the chosen good"],
                        correctAnswer: "Best foregone alternative"
                    },
                    {
                        question: "A Production Possibility Curve (PPC) that is bowed outwards from the origin illustrates:",
                        options: ["Constant opportunity cost", "Decreasing opportunity cost", "Increasing opportunity cost", "Zero opportunity cost"],
                        correctAnswer: "Increasing opportunity cost"
                    },
                     {
                        question: "Which of the following is considered a 'how to produce' question?",
                        options: ["Choosing between producing more cars or more computers", "Deciding between using more machinery or more workers", "Determining who gets the produced goods", "Setting the price of a product"],
                        correctAnswer: "Deciding between using more machinery or more workers"
                    },
                ]
            }
        ]
    },
    {
        id: "unit-2",
        title: "Unit 2: Demand and Supply",
        lessons: [
            {
                id: "lesson-1",
                title: "Lesson 1: Theory of Demand",
                questions: [
                     {
                        question: "According to the Law of Demand, what is the relationship between the price of a good and the quantity demanded?",
                        options: ["Direct relationship", "Inverse relationship", "No relationship", "Logarithmic relationship"],
                        correctAnswer: "Inverse relationship"
                    },
                    {
                        question: "If the price of coffee (a substitute for tea) increases, what will happen to the demand for tea?",
                        options: ["Demand for tea will decrease", "Demand for tea will increase", "Demand for tea will remain unchanged", "Supply of tea will increase"],
                        correctAnswer: "Demand for tea will increase"
                    },
                     {
                        question: "Which of the following would cause the entire demand curve for a normal good to shift to the right?",
                        options: ["A decrease in the price of the good", "An increase in consumer income", "An increase in the price of a complementary good", "A decrease in the population"],
                        correctAnswer: "An increase in consumer income"
                    }
                ]
            },
            {
                id: "lesson-2",
                title: "Lesson 2: Theory of Supply",
                questions: [
                    {
                        question: "A movement along the supply curve is caused by a change in:",
                        options: ["Technology", "The price of the good itself", "The price of inputs", "The number of suppliers"],
                        correctAnswer: "The price of the good itself"
                    },
                    {
                        question: "According to the Law of Supply, an increase in the price of a good, ceteris paribus, leads to:",
                        options: ["An increase in supply", "A decrease in supply", "An increase in quantity supplied", "A decrease in quantity supplied"],
                        correctAnswer: "An increase in quantity supplied"
                    },
                ]
            },
            {
                id: "lesson-3",
                title: "Lesson 3: Price Determination",
                questions: [
                    {
                        question: "Market equilibrium occurs when:",
                        options: ["Quantity supplied is greater than quantity demanded", "Quantity demanded is greater than quantity supplied", "Quantity demanded equals quantity supplied", "The price is at its lowest possible point"],
                        correctAnswer: "Quantity demanded equals quantity supplied"
                    },
                    {
                        question: "If the market price is above the equilibrium price, what will occur?",
                        options: ["A shortage (excess demand)", "A surplus (excess supply)", "An increase in demand", "A decrease in supply"],
                        correctAnswer: "A surplus (excess supply)"
                    },
                ]
            }
        ]
    }
];


export const MICROECONOMICS_QUESTIONS = MICROECONOMICS_UNITS.flatMap(unit => 
    unit.lessons.flatMap(lesson => 
        lesson.questions.map(q => ({
            ...q,
            unit: unit.title,
            lesson: lesson.title,
        }))
    )
);

export const MICROECONOMICS_STRUCTURE = MICROECONOMICS_UNITS.map(unit => ({
    id: unit.id,
    title: unit.title,
    lessons: unit.lessons.map(lesson => ({
        id: lesson.id,
        title: lesson.title,
        questionCount: lesson.questions.length,
        questions: lesson.questions,
    }))
}));