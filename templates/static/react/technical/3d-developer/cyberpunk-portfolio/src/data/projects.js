const projects = [
    // --- SAMPLE TEMPLATE PROJECTS (Replace with your own) ---
    {
        id: "sheetpulse",
        title: "SHEETPULSE",
        subtitle: "Spreadsheet to Dashboard Tool",
        description: "Upload CSV or Excel files and turn them into searchable, filterable interactive dashboards with zero boilerplate.",
        type: "DATA_TOOL",
        status: "ACTIVE",
        statusColor: "text-blue-400",
        tags: ["React", "Dashboard", "SaaS", "PostgreSQL"],
        link: "https://example.com/sheetpulse",
        isFake: false
    },
    {
        id: "algolearn",
        title: "ALGOLEARN",
        subtitle: "Interactive CS Platform",
        description: "An interactive learning hub for computer science fundamentals, data structures, and visual algorithm walkthroughs.",
        type: "CORE_SYSTEM",
        status: "ACTIVE",
        statusColor: "text-primary",
        tags: ["React", "Education", "Algorithms", "CS"],
        link: "https://example.com/algolearn",
        isFake: false
    },
    {
        id: "typebench",
        title: "TYPEBENCH",
        subtitle: "Typing Speed Trainer",
        description: "A responsive typing practice web app with live WPM metrics, accuracy trends, and custom practice drills.",
        type: "WEB_APP",
        status: "ACTIVE",
        statusColor: "text-purple-400",
        tags: ["React", "Analytics", "Web App"],
        link: "https://example.com/typebench",
        isFake: false
    },
    {
        id: "deckforge",
        title: "DECKFORGE",
        subtitle: "Automated Slide Generator",
        description: "A developer utility that converts structured Markdown and Python scripts into clean slide decks automatically.",
        type: "AUTOMATION_TOOL",
        status: "ACTIVE",
        statusColor: "text-green-400",
        tags: ["Python", "Automation", "Web App"],
        link: "https://example.com/deckforge",
        isFake: false
    },
    {
        id: "chronicle-lab",
        title: "CHRONICLE LAB",
        subtitle: "Interactive Storytelling App",
        description: "A modern digital publishing experience for long-form essays, chapters, and scroll-reactive narratives.",
        type: "WEB_EXPERIENCE",
        status: "ACTIVE",
        statusColor: "text-purple-400",
        tags: ["Storytelling", "Interactive", "React"],
        link: "https://example.com/chronicle-lab",
        isFake: false
    },
    {
        id: "studio-north",
        title: "STUDIO NORTH",
        subtitle: "Brand Landing System",
        description: "A responsive product marketing site and component library template built for modern engineering teams.",
        type: "DESIGN_SYSTEM",
        status: "DEPLOYED",
        statusColor: "text-blue-400",
        tags: ["Design", "UI Kit", "Landing Page"],
        link: "https://example.com/studio-north",
        isFake: false
    },

    // --- FILLER NODES FOR 3D GALAXY / SKY VIEWS ---
    {
        id: "nexus-grid",
        title: "NEXUS GRID",
        subtitle: "Global Network Map",
        description: "A real-time 3D visualization concept for distributed network traffic.",
        type: "DATA_VISUALIZATION",
        status: "ACTIVE",
        statusColor: "text-primary",
        tags: ["WebGL", "Three.js"],
        link: "#",
        isFake: true
    },
    {
        id: "cipher-vault",
        title: "CIPHER VAULT",
        subtitle: "Encrypted File Vault",
        description: "Concept design for a zero-knowledge document archive and sharing service.",
        type: "ARCHIVE",
        status: "SECURE",
        statusColor: "text-green-400",
        tags: ["Cryptography", "Security"],
        link: "#",
        isFake: true
    },
    {
        id: "neon-pulse",
        title: "NEON PULSE",
        subtitle: "Audio Visualizer",
        description: "Translates live audio frequencies into reactive light geometry.",
        type: "MEDIA_ENGINE",
        status: "BETA",
        statusColor: "text-yellow-400",
        tags: ["WebAudio API", "Canvas"],
        link: "#",
        isFake: true
    },
    {
        id: "ghost-protocol",
        title: "GHOST PROTOCOL",
        subtitle: "Peer Messaging",
        description: "Browser-to-browser encrypted chat prototype using WebRTC data channels.",
        type: "COMM_RELAY",
        status: "OFFLINE",
        statusColor: "text-gray-400",
        tags: ["P2P", "WebRTC"],
        link: "#",
        isFake: true
    },
    {
        id: "signal-market",
        title: "SIGNAL EXCHANGE",
        subtitle: "Asset Marketplace",
        description: "Prototype order book and live pricing dashboard for digital assets.",
        type: "EXCHANGE",
        status: "ACTIVE",
        statusColor: "text-red-500",
        tags: ["TypeScript", "API"],
        link: "#",
        isFake: true
    },
    {
        id: "aegis-firewall",
        title: "AEGIS WALL",
        subtitle: "Log Anomaly Monitor",
        description: "Automated traffic inspection UI for reviewing rate limits and alerts.",
        type: "SECURITY",
        status: "DEPLOYED",
        statusColor: "text-primary",
        tags: ["AI", "Security"],
        link: "#",
        isFake: true
    },
    {
        id: "synth-weave",
        title: "SYNTH WEAVE",
        subtitle: "Adaptive UI Engine",
        description: "Experimental interface generator driven by structured layout tokens.",
        type: "UI_SYSTEM",
        status: "EXPERIMENTAL",
        statusColor: "text-purple-400",
        tags: ["Design Systems", "React"],
        link: "#",
        isFake: true
    },
    {
        id: "void-walker",
        title: "INDEX CRAWLER",
        subtitle: "Sitemap Auditor",
        description: "CLI and dashboard concept for auditing broken links and page metadata.",
        type: "CRAWLER",
        status: "ACTIVE",
        statusColor: "text-blue-500",
        tags: ["Node.js", "SEO"],
        link: "#",
        isFake: true
    },
    {
        id: "chronos-db",
        title: "CHRONOS STORAGE",
        subtitle: "Time-Series Engine",
        description: "High-throughput metrics viewer built for inspecting time-series logs.",
        type: "DATABASE",
        status: "ACTIVE",
        statusColor: "text-green-500",
        tags: ["Rust", "WASM"],
        link: "#",
        isFake: true
    }
];

export default projects;
