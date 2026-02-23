// Curriculum data structure
const CURRICULUM = {
    thesis: {
        title: "Thesis Development",
        icon: "📊",
        description: "Develop market intuition and quickly evaluate companies",
        items: [
            {
                id: "thesis-worksheet",
                title: "Thesis Worksheet",
                type: "exercise",
                file: "templates/thesis-worksheet.md",
                description: "Develop and pressure-test an investment thesis"
            },
            {
                id: "company-1",
                title: "Company #1: DataMesh (Obvious Pass)",
                type: "evaluation",
                file: "scenarios/company-snapshots/01-obvious-pass.md",
                description: "Practice recognizing clear no-gos"
            },
            {
                id: "company-2",
                title: "Company #2: ClearCompliance (Meeting)",
                type: "evaluation",
                file: "scenarios/company-snapshots/02-obvious-meeting.md",
                description: "Recognize founder-market fit"
            },
            {
                id: "company-3",
                title: "Company #3: HomeChef (Disagreement)",
                type: "evaluation",
                file: "scenarios/company-snapshots/03-disagreement-case.md",
                description: "Develop conviction on controversy"
            },
            {
                id: "company-4",
                title: "Company #4: BuildOps (Hidden Gem)",
                type: "evaluation",
                file: "scenarios/company-snapshots/04-hidden-gem.md",
                description: "Look past surface impressions"
            },
            {
                id: "company-5",
                title: "Company #5: Nexus AI (Pattern Trap)",
                type: "evaluation",
                file: "scenarios/company-snapshots/05-pattern-matching-trap.md",
                description: "Avoid credential bias"
            }
        ]
    },
    board: {
        title: "Board Participation",
        icon: "🏛️",
        description: "Practice decision-focused board work",
        items: [
            {
                id: "memo-template",
                title: "Decision Memo Template",
                type: "reference",
                file: "templates/decision-memo.md",
                description: "One-page format for board decisions"
            },
            {
                id: "company-payflow",
                title: "Portfolio: PayFlow (Fintech)",
                type: "case",
                file: "scenarios/portfolio-companies/company-a-fintech.md",
                description: "Series A fintech with VP Sales issues"
            },
            {
                id: "board-payflow",
                title: "Board Meeting: PayFlow",
                type: "simulation",
                file: "exercises/board/board-meeting-payflow.md",
                description: "Simulate PayFlow board decisions"
            },
            {
                id: "company-caresync",
                title: "Portfolio: CareSync (Healthtech)",
                type: "case",
                file: "scenarios/portfolio-companies/company-b-healthtech.md",
                description: "Series A healthtech with acquisition offer"
            },
            {
                id: "board-caresync",
                title: "Board Meeting: CareSync",
                type: "simulation",
                file: "exercises/board/board-meeting-caresync.md",
                description: "Simulate CareSync board decisions"
            },
            {
                id: "company-replyfast",
                title: "Portfolio: Replyfast (Legal Tech)",
                type: "case",
                file: "scenarios/portfolio-companies/company-c-saas.md",
                description: "Seed legal tech with enterprise opportunity"
            },
            {
                id: "board-replyfast",
                title: "Board Meeting: Replyfast",
                type: "simulation",
                file: "exercises/board/board-meeting-replyfast.md",
                description: "Lead your first board meeting"
            }
        ]
    },
    network: {
        title: "Founder Network",
        icon: "🤝",
        description: "Build relationships through helpfulness",
        items: [
            {
                id: "network-ex1",
                title: "Exercise 1: Time Allocation",
                type: "exercise",
                file: "exercises/network/exercise-1-time-allocation.md",
                description: "Prioritize relationship-building activities"
            },
            {
                id: "network-ex2",
                title: "Exercise 2: Founder Outreach",
                type: "exercise",
                file: "exercises/network/exercise-2-founder-outreach.md",
                description: "Write effective, non-transactional outreach"
            },
            {
                id: "network-ex3",
                title: "Exercise 3: Double-Opt-In Intro",
                type: "exercise",
                file: "exercises/network/exercise-3-intro-email.md",
                description: "Make high-quality introductions"
            },
            {
                id: "network-ex4",
                title: "Exercise 4: Hard Conversations",
                type: "exercise",
                file: "exercises/network/exercise-4-hard-conversations.md",
                description: "Practice saying no and giving feedback"
            },
            {
                id: "network-ex5",
                title: "Exercise 5: Reputation Reflection",
                type: "exercise",
                file: "exercises/network/exercise-5-reputation-reflection.md",
                description: "Audit your reputation trajectory"
            }
        ]
    }
};

// Founder personas for reference
const FOUNDER_PERSONAS = [
    { id: "alex-chen", name: "Alex Chen", file: "scenarios/founder-personas/01-alex-chen.md" },
    { id: "maya-patel", name: "Maya Patel", file: "scenarios/founder-personas/02-maya-patel.md" },
    { id: "jordan-williams", name: "Jordan Williams", file: "scenarios/founder-personas/03-jordan-williams.md" },
    { id: "sam-okonkwo", name: "Sam Okonkwo", file: "scenarios/founder-personas/04-sam-okonkwo.md" },
    { id: "rachel-kim", name: "Rachel Kim", file: "scenarios/founder-personas/05-rachel-kim.md" },
    { id: "marcus-thompson", name: "Marcus Thompson", file: "scenarios/founder-personas/06-marcus-thompson.md" },
    { id: "elena-vasquez", name: "Elena Vasquez", file: "scenarios/founder-personas/07-elena-vasquez.md" },
    { id: "david-park", name: "David Park", file: "scenarios/founder-personas/08-david-park.md" }
];
