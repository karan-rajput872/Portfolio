/**
 * ==========================================================================
 * PRIYANSHU KARAN — AUTHORITATIVE PORTFOLIO CONTENT & DATA MODEL
 * ==========================================================================
 * Single source of truth for profile, projects, research, hackathons,
 * skills, certifications, education, and dynamically computed metrics.
 *
 * Safeguards:
 * - Zero private emails, API keys, or registration IDs exposed client-side.
 * - All statuses, links, and metrics are strictly evidence-backed.
 */

window.portfolioData = {
    meta: {
        canonicalUrl: "https://portfolio-beta-eight-18.vercel.app/",
        title: "Priyanshu Karan | Computer Science Engineering Student & Full-Stack / AI Developer",
        description: "Developer portfolio of Priyanshu Karan, B.Tech CSE (AI & ML) student at KIIT. Full-stack applications, applied AI/ML, research explorations, hackathon projects, and verified credentials.",
        ogImage: "https://portfolio-beta-eight-18.vercel.app/assets/images/portfolio_website_cover.png"
    },

    profile: {
        name: "Priyanshu Karan",
        role: "Computer Science Engineering Student",
        specialization: "Artificial Intelligence & Machine Learning",
        headline: "Computer Science Engineering Student | Full-Stack Developer | AI/ML Enthusiast",
        degree: "B.Tech — Computer Science Engineering (AI & ML)",
        institution: "Kalinga Institute of Industrial Technology (KIIT)",
        location: "Bhubaneswar, Odisha, India",
        tagline: "Building, Learning & Exploring Technology.",
        heroHeadline: "Building Intelligent Software. Exploring What's Possible.",
        heroSummary: "Computer Science Engineering student exploring full-stack development, applied AI, and machine learning through practical software projects, research-oriented experimentation, and hackathons.",
        currentStatus: "Learning by Building",
        quote: "I believe the best way to learn technology is to build with it, test assumptions, understand failures, and improve through iteration.",
        aboutNarrative: [
            "I am currently pursuing a Bachelor of Technology in Computer Science Engineering at Kalinga Institute of Industrial Technology (KIIT), with a focus on Artificial Intelligence and Machine Learning.",
            "My development journey is driven by curiosity and practical experimentation. I enjoy understanding technical problems, designing structured solutions, and building applications that connect software engineering with real-world use cases.",
            "Through projects such as LearnLoop AI, FindIt, and BreatheWise AI, I have explored full-stack application architecture, REST API design, AI-assisted workflows with deterministic fallbacks, database-backed persistence, and interactive interfaces.",
            "I have also explored research-oriented machine learning in Planet Hunters (stellar light-curve classification) and evidence-first multi-agent orchestration in ProofStack AI, alongside backend cryptography in CLICKBAIT."
        ],
        interests: [
            "Full-Stack Web Development",
            "Applied AI & Agentic Systems",
            "Machine Learning & Feature Engineering",
            "Backend Security & Cryptography",
            "Data Structures & Algorithms",
            "Research-Oriented Experimentation"
        ]
    },

    socialLinks: {
        github: "https://github.com/karan-rajput872",
        linkedin: "https://www.linkedin.com/in/priyanshu-karan-417202390/",
        portfolio: "https://portfolio-beta-eight-18.vercel.app/"
    },

    // Kept for backwards compatibility with components reading contact social links (no email)
    contact: {
        location: "Bhubaneswar, Odisha, India",
        linkedin: "https://www.linkedin.com/in/priyanshu-karan-417202390/",
        github: "https://github.com/karan-rajput872",
        portfolio: "https://portfolio-beta-eight-18.vercel.app/"
    },

    resume: {
        headline: "Computer Science Engineering Student (AI & ML) | Full-Stack & Applied AI Developer",
        summary: "Second-year B.Tech Computer Science Engineering (AI & ML) student at KIIT building practical full-stack web applications, applied AI/agentic systems, and machine learning pipelines. Experienced across FastAPI, React/Next.js, TypeScript, PostgreSQL/SQLite, and gradient-boosted ML ensembles through projects and technical hackathons.",
        languages: ["English", "Hindi"],
        available: true,
        file: "assets/resume/Priyanshu_Karan_Resume.pdf",
        path: "assets/resume/Priyanshu_Karan_Resume.pdf"
    },

    skills: {
        categories: [
            {
                id: "programming",
                title: "Programming Languages",
                level: "Experienced through projects & coursework",
                items: [
                    { name: "Python", context: "Experienced through projects", note: "FastAPI backends, ML pipelines, data analysis" },
                    { name: "TypeScript", context: "Experienced through projects", note: "React, Next.js, Express/Prisma backends" },
                    { name: "JavaScript (ES6+)", context: "Experienced through projects", note: "DOM architecture, Node.js tooling" },
                    { name: "SQL", context: "Working knowledge", note: "PostgreSQL, SQLite schema & queries" },
                    { name: "C", context: "Working knowledge", note: "Procedural logic, memory & DSA fundamentals" }
                ]
            },
            {
                id: "frontend",
                title: "Frontend Development",
                level: "Experienced through projects",
                items: [
                    { name: "React (19)", context: "Experienced through projects", note: "SPAs in LearnLoop AI, FindIt, DPR Intelligence" },
                    { name: "Next.js (16)", context: "Experienced through projects", note: "App Router in BreatheWise AI & ProofStack AI" },
                    { name: "HTML5 & CSS3", context: "Experienced through projects", note: "Semantic markup, responsive design systems" },
                    { name: "Tailwind CSS", context: "Experienced through projects", note: "Utility-first UI & dark/light theming" },
                    { name: "Three.js & Leaflet", context: "Explored / applied", note: "WebGL 3D Earth & GIS mapping in BreatheWise AI" },
                    { name: "Recharts & @xyflow/react", context: "Working knowledge", note: "Analytics charts & interactive knowledge graphs" }
                ]
            },
            {
                id: "backend",
                title: "Backend & Security",
                level: "Experienced through projects",
                items: [
                    { name: "FastAPI & Uvicorn", context: "Experienced through projects", note: "Async REST APIs, Pydantic v2 validation" },
                    { name: "Node.js & Express", context: "Working knowledge", note: "REST services, serverless functions, bridges" },
                    { name: "REST API Design", context: "Experienced through projects", note: "Versioned endpoints, rate limiting, validation" },
                    { name: "Auth (JWT, Bcrypt, Scrypt)", context: "Experienced through projects", note: "Stateless & cookie session isolation" },
                    { name: "Ed25519 & SHA-256", context: "Explored / applied", note: "Cryptographic signing & verification in CLICKBAIT" }
                ]
            },
            {
                id: "databases",
                title: "Databases & Storage",
                level: "Experienced through projects",
                items: [
                    { name: "PostgreSQL & Neon", context: "Experienced through projects", note: "Production relational persistence" },
                    { name: "SQLite", context: "Experienced through projects", note: "Zero-config local & prototype persistence" },
                    { name: "SQLAlchemy & Alembic", context: "Experienced through projects", note: "ORM modeling & schema migrations" },
                    { name: "Prisma", context: "Working knowledge", note: "Type-safe PostgreSQL schema in CLICKBAIT" },
                    { name: "Supabase Storage & Cloudinary", context: "Explored / applied", note: "Object & image asset storage" }
                ]
            },
            {
                id: "aiml",
                title: "AI & Machine Learning",
                level: "Experienced through projects",
                items: [
                    { name: "Google Gemini API", context: "Experienced through projects", note: "Grounded reasoning with deterministic fallbacks" },
                    { name: "Multi-Agent Orchestration", context: "Experienced through projects", note: "Bounded tool loops & blackboard workflows" },
                    { name: "LightGBM / HistGB / CatBoost", context: "Explored / applied", note: "Heterogeneous 5-fold ensembles in Planet Hunters" },
                    { name: "Feature Engineering", context: "Explored / applied", note: "Time-series detrending & drift reduction" },
                    { name: "TF-IDF Semantic Matching", context: "Explored / applied", note: "Multi-signal item matching in FindIt" }
                ]
            },
            {
                id: "tools",
                title: "Tools, Testing & Platforms",
                level: "Working knowledge",
                items: [
                    { name: "Git & GitHub", context: "Experienced through projects", note: "Version control & collaborative repos" },
                    { name: "Vercel & Render", context: "Experienced through projects", note: "Frontend & API cloud deployments" },
                    { name: "Vite", context: "Experienced through projects", note: "Fast frontend bundling & HMR" },
                    { name: "Pytest, Vitest & Jest", context: "Working knowledge", note: "Backend API & frontend unit test suites" },
                    { name: "Irys SDK (Devnet)", context: "Experimental integration", note: "Provenance manifest bridge (prod-locked)" }
                ]
            }
        ],
        currentlyLearning: [
            {
                topic: "Data Structures & Algorithms",
                status: "Currently learning",
                description: "Algorithmic complexity, trees, graphs, and problem-solving patterns."
            },
            {
                topic: "System Architecture & Scalability",
                status: "Currently learning",
                description: "Designing maintainable multi-tier APIs, database migrations, and fault-tolerant fallbacks."
            },
            {
                topic: "Applied AI / ML & Agentic Systems",
                status: "Currently learning",
                description: "Evaluating LLM tool-calling reliability, structured outputs, and tabular ML validation."
            }
        ]
    },

    projects: [
        {
            id: "learnloop-ai",
            slug: "learnloop-ai",
            name: "LearnLoop AI",
            title: "LearnLoop AI — Adaptive Exam-Prep Tutor",
            subtitle: "\"Don't just learn the answers. Master the concepts.\"",
            category: "AI / EdTech / Full-Stack",
            filterTags: ["all", "ai-agentic", "full-stack"],
            projectType: "Full-Stack & Agentic AI",
            competition: "Product Space × Wispr Flow Agentic AI Hackathon '26 — Challenge 02",
            status: "Implemented & Live",
            statusType: "completed",
            verificationStatus: "Verified Repo & Live Deployment",
            featured: true,
            role: "Full-Stack & Agentic AI Developer",
            shortDescription: "An adaptive exam-preparation platform combining a 7-tool bounded agent loop, Bayesian learner modeling, misconception detection, and SM-2 spaced repetition.",
            detailedDescription: "LearnLoop AI is an agentic, concept-first exam preparation tutor built for Data Structures and Algorithms (DSA). Instead of grading multiple-choice answers as binary outcomes, it maintains a persistent Bayesian learner model across a 12-concept topological DAG, diagnoses cognitive misconceptions from student reasoning, and schedules SM-2 spaced-repetition reviews.",
            problemStatement: "Students memorizing rote answers often fail to spot underlying invariants, while traditional quiz platforms grade outcomes without diagnosing why a misconception occurred or scheduling retention reviews.",
            solution: "Combines a 7-tool bounded backend agent loop (Gemini 2.5 Flash + deterministic local pedagogical fallback), a 12-concept prerequisite DAG, a Wispr Flow speech disfluency parser, and a modified SM-2 spaced-repetition scheduler.",
            features: [
                "12-question diagnostic onboarding & topological 12-concept dependency DAG",
                "7-tool bounded agent loop diagnosing 15+ DSA misconceptions from natural-language reasoning",
                "5 Socratic quick actions (hint, analogy, worked example, Socratic challenge, simple explanation)",
                "Modified SM-2 spaced repetition scheduler & teacher cohort analytics dashboard",
                "Wispr Flow voice dictation cleaner & 100% functional offline deterministic fallback"
            ],
            architecture: "React 19 + TypeScript + Vite 8 frontend communicating with a FastAPI + SQLite3 backend orchestrating 7 bounded agent tools and persistent chat/attempt history.",
            technologies: ["React 19", "TypeScript", "FastAPI", "Python", "Tailwind CSS", "SQLite3", "Gemini API", "Recharts"],
            highlights: [
                "Seven specialized bounded tools with execution-time logging",
                "Zero-credential deterministic fallback when Gemini API is unconfigured",
                "Speech disfluency cleaning for dictated student reasoning"
            ],
            metrics: [
                "12-concept prerequisite DAG & 15+ DSA misconception rules",
                "7 bounded agent tools & 5 Socratic interaction modes"
            ],
            engineeringDecisions: "Implemented a deterministic local pedagogical engine alongside Gemini 2.5 Flash so 100% of diagnostic, misconception, and spaced-repetition workflows remain functional without external API keys.",
            challenges: "Preventing infinite agent loops and handling noisy spoken dictation (fillers, self-corrections) reliably before concept diagnosis.",
            limitations: "Teacher analytics operate on a 6-student demonstration cohort; historical backend audit tests were not re-executed during this portfolio update.",
            githubUrl: "https://github.com/karan-rajput872/learnloop-ai",
            liveUrl: "https://learnloop-ai-one.vercel.app/",
            detailUrl: "",
            image: "assets/images/learnloop_cover.png",
            images: ["assets/images/learnloop_cover.png", "assets/images/learnloop_dag.png"],
            imageAlt: "LearnLoop AI landing interface and adaptive exam-prep workspace"
        },
        {
            id: "findit",
            slug: "findit",
            name: "FindIt — Smart Lost & Found",
            title: "FindIt — Smart Campus Lost & Found",
            subtitle: "\"Don't lose hope. Find what matters.\"",
            category: "Full-Stack / Applied AI",
            filterTags: ["all", "full-stack", "ai-agentic"],
            projectType: "Full-Stack & Applied AI",
            competition: "Independent Campus Platform",
            status: "Implemented & Live",
            statusType: "completed",
            verificationStatus: "Verified Repo & Live Deployment",
            featured: true,
            role: "Full-Stack & Applied AI Developer",
            shortDescription: "A privacy-first campus lost-and-found platform featuring multi-signal semantic item matching, confidential ownership claims, and atomic handover workflows.",
            detailedDescription: "FindIt replaces fragmented campus lost-and-found boxes and noisy group chats with a structured full-stack recovery platform. Claimants submit private ownership proof behind a reviewer-only privacy boundary, while a multi-signal matching engine pairs lost and found listings transparently.",
            problemStatement: "Campus lost-and-found channels are fragmented and public posts often expose identifiable details that invite fraudulent claims.",
            solution: "A decoupled FastAPI + React 19 platform with JWT/Bcrypt role authentication, confidential claim verification, atomic handover transactions, and a multi-signal matching engine.",
            features: [
                "Multi-signal matching engine: TF-IDF semantic similarity + synonym expansion, brand/color attributes, and spatio-temporal proximity",
                "Confidential ownership claims hidden from public view and visible only to the item reporter/admin",
                "Atomic handover confirmation transitioning claim to completed and item to returned in one transaction",
                "Real-time in-app notifications, match feedback actions, and multipart image uploads"
            ],
            architecture: "React 19 + TypeScript + React Router v7 SPA backed by FastAPI, SQLAlchemy 2.0, Alembic migrations, and dual SQLite/PostgreSQL 16 persistence.",
            technologies: ["React 19", "TypeScript", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "PyJWT", "TF-IDF"],
            highlights: [
                "Pure-Python TF-IDF cosine similarity + campus synonym clusters with safe fallbacks",
                "Privacy-preserving claim firewall & atomic database handover state transitions",
                "Dual-database support (SQLite local dev / PostgreSQL 16 production)"
            ],
            metrics: [
                "4-signal matching pipeline (semantic, attribute, spatio-temporal, visual)",
                "Role-based access control (Student, Staff, Admin)"
            ],
            engineeringDecisions: "Built a zero-heavy-dependency TF-IDF + synonym-cluster matching fallback alongside perceptual visual checks to keep deployment lightweight and explainable.",
            challenges: "Designing atomic handover transitions and ensuring confidential proof fields never leak in public catalog API responses.",
            limitations: "Live deployment runs with configured campus demo constraints; no inflated real-world recovery metrics are claimed.",
            githubUrl: "https://github.com/karan-rajput872/findit-smart-lost-and-found",
            liveUrl: "https://findit-production.vercel.app/",
            detailUrl: "",
            image: "assets/images/findit_cover.png",
            images: ["assets/images/findit_cover.png"],
            imageAlt: "FindIt smart campus lost and found platform interface"
        },
        {
            id: "breathewise-ai",
            slug: "breathewise-ai",
            name: "BreatheWise AI",
            title: "BreatheWise AI — Environmental Intelligence",
            subtitle: "\"Your Family's Intelligent Air-Quality Companion\"",
            category: "AI / Geospatial / Web Engineering",
            filterTags: ["all", "ai-agentic", "web"],
            projectType: "AI & Geospatial Web Application",
            competition: "Hack2Skill Prompt Wars Challenge 06",
            status: "Implemented & Live",
            statusType: "completed",
            verificationStatus: "Verified Repo & Live Deployment",
            featured: true,
            role: "Full-Stack & Frontend Engineer",
            shortDescription: "An environmental intelligence platform combining CPCB 2014 AQI math, interactive 3D WebGL Earth & Leaflet GIS maps, and Gemini-assisted guidance.",
            detailedDescription: "BreatheWise AI translates raw pollutant measurements into household-level behavioral guidance. It pairs a custom Three.js WebGL 3D Earth and Leaflet GIS explorer with statutory Indian CPCB 2014 AQI interpolation, Sonntag90 dew point dynamics, indoor CADR purifier sizing, and an AI advisor grounded in measured telemetry.",
            problemStatement: "Raw AQI numbers rarely help families answer practical questions about outdoor safety, ventilation timing, or indoor purifier sizing.",
            solution: "Combines deterministic atmospheric calculations (CPCB 2014 sub-indices and Magnus-Tetens dew point) with interactive 3D/2D geospatial exploration and grounded Gemini advisory.",
            features: [
                "Interactive 3D WebGL Earth (normal elevation relief, ocean Fresnel specularity, Rayleigh rim) synced with 19 global hubs",
                "Leaflet GIS explorer with pollutant layers, diurnal inversion trends, and atmospheric moisture dynamics",
                "CPCB 2014 piecewise AQI calculator enforcing the 3-pollutant minimum rule",
                "Indoor CADR purifier optimizer, green commute simulator, and grounded Gemini advisor with deterministic fallback"
            ],
            architecture: "Next.js 16.4.6 + React 19.3 + TypeScript + Tailwind CSS v4 application with server-side Gemini API route and client-side privacy controls.",
            technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Three.js", "Leaflet", "Recharts", "Gemini API"],
            highlights: [
                "Strictly separates measured/statutory CPCB telemetry from generated AI explanations",
                "Includes clinical-refusal guardrails so AI guidance is never framed as medical advice",
                "Full prefers-reduced-motion compliance on 3D WebGL orbital animations"
            ],
            metrics: [
                "19 global monitoring hubs & 7 GIS pollutant layers",
                "CPCB 2014 statutory interpolation & Sonntag90 dew point engine"
            ],
            engineeringDecisions: "Enforced a deterministic rule-based advisor fallback when GEMINI_API_KEY is absent and isolated health risk profiles strictly client-side.",
            challenges: "Synchronizing WebGL Earth camera coordinates two-way with Leaflet 2D map bounds without frame drops.",
            limitations: "AI environmental guidance is informational only and explicitly disclaims medical diagnosis; historical Vitest suite was not re-executed here.",
            githubUrl: "https://github.com/karan-rajput872/breathewise-ai",
            liveUrl: "https://breathewise-ai-blush.vercel.app/",
            detailUrl: "",
            image: "assets/images/breathewise_cover.png",
            images: ["assets/images/breathewise_cover.png"],
            imageAlt: "BreatheWise AI 3D Earth and air quality intelligence dashboard"
        },
        {
            id: "planet-hunters",
            slug: "planet-hunters",
            name: "Planet Hunters — Round 1",
            title: "Planet Hunters — Stellar Light-Curve ML",
            subtitle: "\"Find New Worlds in Starlight\"",
            category: "Machine Learning / Research",
            filterTags: ["all", "ml", "research"],
            projectType: "Machine Learning & Scientific Research",
            competition: "Hack4Hack 2026 ML Challenge (Team Kaalchakra)",
            status: "Round 1 Complete · Shortlisted (R2 Not Completed)",
            statusType: "in-progress",
            verificationStatus: "Verified Repo, Live Dashboard & Case Study",
            featured: true,
            role: "Machine Learning Engineer & Dashboard Developer",
            shortDescription: "End-to-end 8-class astronomical photometry classification pipeline using camera/CCD cotrending, 88 engineered features, and a 5-fold tri-ensemble.",
            detailedDescription: "Built for Round 1 of the Hack4Hack 2026 ML Challenge, Planet Hunters classifies 1,315-cadence stellar light curves and 2D pixel centroids into 8 astrophysical categories. Camera/CCD cotrending reduced cross-sector feature drift by 60.3%, powering a 5-fold LightGBM/HistGradientBoosting/CatBoost ensemble.",
            problemStatement: "Exoplanet transit signals (<1% flux dips) are heavily obscured by spacecraft thermal jitter and astrophysical false positives like background eclipsing binaries.",
            solution: "Applied channel-wise Cotrending Basis Vector subtraction, 88 vectorized domain features (BLS SNR, astrometric centroid shifts, Fourier harmonics), and dual stratified/detector-aware cross-validation.",
            features: [
                "Channel-wise camera/CCD astronomical cotrending cutting cross-sector feature drift by 60.3%",
                "88 vectorized features covering 1-day rolling detrending, BLS SNR, and 2D centroid displacement vetting",
                "5-fold heterogeneous ensemble (50% LightGBM, 40% HistGradientBoosting, 10% CatBoost)",
                "Dual validation protocol: Standard Stratified OOF and Detector-Channel OOF with SHA-256 reproducibility"
            ],
            architecture: "Python scientific pipeline (NumPy, Pandas, SciPy, Numba, LightGBM, Scikit-learn, CatBoost) paired with a live interactive visualization dashboard.",
            technologies: ["Python", "LightGBM", "HistGradientBoosting", "CatBoost", "SciPy", "NumPy", "Plotly", "Streamlit"],
            highlights: [
                "Standard Stratified OOF Macro F1: 0.6455 | Detector-Channel OOF Macro F1: 0.6336",
                "60.3% reduction in Kolmogorov-Smirnov cross-sector feature drift",
                "100% bitwise deterministic inference with SHA-256 verification"
            ],
            metrics: [
                "Dataset: 18,000 train / 7,000 test stars (1,315 cadences each)",
                "OOF Macro F1: 0.6455 (Standard) / 0.6336 (Detector) | Portal Phase 4: 0.4214"
            ],
            engineeringDecisions: "Evaluated models under detector-channel grouping in addition to standard stratified K-fold to measure genuine generalization across unseen telescope cameras.",
            challenges: "Severe class imbalance under unweighted Macro F1 and separating shallow background binaries via millipixel centroid shifts.",
            limitations: "Competition transparency: the Round 1 portal deadline closed before the promoted Phase 5 champion could be uploaded; an earlier uncotrended Phase 4 model scored 0.4214. Shortlisted for Round 2, which was not completed.",
            githubUrl: "https://github.com/karan-rajput872/Planet-Hunters-Round1",
            liveUrl: "https://planet-hunters-round1.vercel.app/",
            detailUrl: "planet-hunters.html",
            image: "assets/images/planet-hunters/project_cover.png",
            images: [
                "assets/images/planet-hunters/project_cover.png",
                "assets/images/planet-hunters/architecture_diagram.png",
                "assets/images/planet-hunters/model_comparison.png",
                "assets/images/planet-hunters/confusion_matrix.png"
            ],
            imageAlt: "Planet Hunters astronomical light-curve ML classification cover"
        },
        {
            id: "proofstack-ai",
            slug: "proofstack-ai",
            name: "ProofStack AI",
            title: "ProofStack AI — Evidence-First Research Workspace",
            subtitle: "\"From AI-generated answers to evidence-backed intelligence.\"",
            category: "AI Research / Agentic Systems",
            filterTags: ["all", "ai-agentic", "research", "full-stack"],
            projectType: "Multi-Agent Research & Provenance System",
            competition: "Hack2Skill — IRYS Presents Prove & Build (Track 02)",
            status: "Deployed in Demo Mode",
            statusType: "in-progress",
            verificationStatus: "Verified Repo & Live Demo Deployment",
            featured: true,
            role: "Full-Stack & Agentic Systems Developer",
            shortDescription: "A 6-agent autonomous research workspace that collects sources, detects contradictions, maps claims in a knowledge graph, and exports verifiable reports.",
            detailedDescription: "ProofStack AI transforms AI research into a traceable, reproducible workflow. Six specialized agents coordinate around a structured blackboard to gather source-grounded excerpts, surface conflicting evidence instead of hiding it, construct an interactive @xyflow/react knowledge graph, and export SHA-256-checksummed reports.",
            problemStatement: "Standard AI chat tools generate confident prose without persistent source provenance, contradiction tracking, or reproducible run manifests.",
            solution: "A Next.js 16 + FastAPI workspace running a 6-agent pipeline (Planner, Analyst, Evidence, Contradiction, Verification, Synthesis) backed by Neon PostgreSQL, Supabase S3, and an optional Irys Devnet provenance bridge.",
            features: [
                "6-agent orchestrated pipeline with persisted execution events and partial-completion failure isolation",
                "PDF, DOCX, TXT, and CSV ingestion with SHA-256 checksums and SSRF-safe URL verification",
                "Contradiction & gap detection separating supporting, conflicting, and insufficient-evidence claims",
                "Interactive @xyflow/react Knowledge Graph and Markdown/PDF/DOCX report export"
            ],
            architecture: "Next.js 16.5 + React 19 + @xyflow/react frontend on Vercel connected to a FastAPI + SQLAlchemy + Alembic backend on Render, Neon PostgreSQL, Supabase S3, and an @irys/upload Node SDK bridge.",
            technologies: ["Next.js 16", "React 19", "TypeScript", "FastAPI", "PostgreSQL", "Neon", "@xyflow/react", "Supabase S3"],
            highlights: [
                "Immutable ResearchRun manifests supporting /manifest, /reproduce, and /compare",
                "Isolated guest demo workspaces, HttpOnly JWT auth, and CSRF origin checks",
                "Experimental Irys Devnet provenance bridge with strict gateway safety controls"
            ],
            metrics: [
                "6-agent research pipeline & 7 exportable report formats/templates",
                "Historical synthetic Devnet qualification recorded (production Irys locked)"
            ],
            engineeringDecisions: "Built strict production safety locks (IRYS_ENABLED=false, IRYS_ALLOW_MAINNET=false) and deterministic EXECUTION_MODE=demo so public visitors can explore the workspace safely without leaking keys or spending on-chain funds.",
            challenges: "Coordinating multi-agent state persistence with Alembic composite foreign keys and preventing DNS-rebinding/SSRF during external URL verification.",
            limitations: "Public Render backend runs in EXECUTION_MODE=demo (LLM_PROVIDER=none, IRYS_ENABLED=false). Does not perform live on-chain uploads or mainnet operations in production.",
            githubUrl: "https://github.com/karan-rajput872/ProofStack-AI",
            liveUrl: "https://proofstack-ai-zeta.vercel.app/",
            detailUrl: "",
            image: "assets/images/proofstack_cover.png",
            images: ["assets/images/proofstack_cover.png"],
            imageAlt: "ProofStack AI multi-agent research workspace interface"
        },
        {
            id: "dpr-intelligence",
            slug: "dpr-intelligence",
            name: "DPR Intelligence",
            title: "DPR Intelligence — Highway Report Validator",
            subtitle: "\"AI-Assisted Highway Detailed Project Report Validation\"",
            category: "AI / Document Engineering",
            filterTags: ["all", "ai-agentic", "full-stack"],
            projectType: "Repository / Multi-Stage Prototype",
            competition: "NHAI Innovation Hackathon 8.0",
            status: "Repository / Prototype",
            statusType: "development",
            verificationStatus: "Verified Repo (No Public Live Deployment)",
            featured: false,
            role: "Full-Stack & Document Engineering Developer",
            shortDescription: "A multi-stage FastAPI + React prototype for ingesting highway Detailed Project Reports (PDF/OCR), extracting engineering tables, and validating standards.",
            detailedDescription: "Developed for NHAI Innovation Hackathon 8.0, DPR Intelligence implements Stages 2–6 of an automated engineering document review pipeline: streaming PDF upload, page-level text/layout extraction, OCR fallback, cross-document consistency checks against a verified standards registry, human review observations, and PDF/DOCX/Excel reporting.",
            problemStatement: "Reviewing lengthy highway Detailed Project Reports manually across disparate PDFs, tables, and engineering standards is slow and error-prone.",
            solution: "A FastAPI + SQLAlchemy/Alembic + PyMuPDF/pdfplumber backend paired with a React + TypeScript + Vite frontend supporting structured entity extraction, validation rules, and multi-format audit exports.",
            features: [
                "Streaming PDF upload with size/signature validation and UUID-based private storage",
                "1-based page text extraction, table parsing (PyMuPDF/pdfplumber), and optional Tesseract OCR",
                "Conservative cross-document consistency validation gated by a VERIFIED standards registry",
                "Human review observations workflow and downloadable PDF, DOCX, and Excel reports"
            ],
            architecture: "FastAPI + SQLAlchemy 2.x + Alembic (SQLite/PostgreSQL) backend with ReportLab/python-docx/openpyxl exporters and a React + TypeScript + Vite frontend.",
            technologies: ["FastAPI", "Python", "React", "TypeScript", "SQLAlchemy", "Alembic", "PyMuPDF", "pdfplumber"],
            highlights: [
                "Multi-stage document ingestion, extraction, validation, and observation pipeline (Stages 2–6)",
                "Comprehensive backend test files covering auth, extraction, compliance, and storage authorization"
            ],
            metrics: [
                "Stages 2–6 implemented locally in repository"
            ],
            engineeringDecisions: "Separated deterministic extraction and standards-registry checks from review observations so unverified standards never pass automated compliance gates silently.",
            challenges: "Preserving 1-based page provenance and table coordinates across scanned and native PDFs.",
            limitations: "Local/repository prototype only; no public live deployment URL is currently hosted.",
            githubUrl: "https://github.com/karan-rajput872/NHAI",
            liveUrl: "",
            detailUrl: "",
            image: "",
            images: [],
            imageAlt: "DPR Intelligence repository prototype placeholder"
        },
        {
            id: "clickbait",
            slug: "clickbait",
            name: "CLICKBAIT",
            title: "CLICKBAIT — Cryptographic Notice Verification",
            subtitle: "\"Don't Guess. Verify.\"",
            category: "Security / Cryptography / Backend",
            filterTags: ["all", "security", "full-stack"],
            projectType: "Team Project — Backend / Cryptography / Security",
            competition: "Smart India Hackathon 2026 Internal Round",
            status: "Internal Round · Backend Phases 1–6",
            statusType: "completed",
            verificationStatus: "Verified Team Repo & Demo Reference",
            featured: false,
            role: "Backend / Cryptography / Security (Team Member)",
            shortDescription: "Backend cryptographic signing and verification architecture using Ed25519 signatures, SHA-256 canonicalization, and a trusted public-key registry.",
            detailedDescription: "CLICKBAIT is a team-built student verification platform for checking suspicious academic circulars, scholarship notices, and links. My contribution focused on Backend, Cryptography, and Security (Phases 1–6): deterministic JSON canonicalization, SHA-256 hashing, Ed25519 signing/verification, trusted issuer key registry, revocation, and a zero-PII blockchain provenance mock adapter.",
            problemStatement: "Students frequently receive unverified forwarded notices, fake fee alerts, and lookalike links with no deterministic way to verify institutional authenticity.",
            solution: "A TypeScript + Express + Prisma backend enabling authorized institutions to sign canonicalized notices with Ed25519 while students verify signatures against a trusted registry.",
            features: [
                "Deterministic JSON canonicalization inspired by RFC 8785 and timing-safe SHA-256 comparison",
                "Ed25519 key signing and verification against a trusted public-key issuer registry",
                "Notice lifecycle management with expiry and revocation checks",
                "Zero-PII blockchain provenance interface (in-memory mock adapter) & secret-redacted logging"
            ],
            architecture: "Node.js + TypeScript 5.7 + Express + Prisma 5.22 (PostgreSQL) + Zod validation + Helmet security middleware + Jest/Supertest.",
            technologies: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Ed25519", "SHA-256", "Jest"],
            highlights: [
                "Deterministic cryptographic verification always takes precedence over advisory heuristics",
                "Strict public-key origin enforcement rejecting user-supplied keys",
                "Team repository contribution (Shubham-singh1712/Clickbait)"
            ],
            metrics: [
                "Backend Phases 1–6 implemented (Auth, Registry, Signing, Verification, Revocation)"
            ],
            engineeringDecisions: "Enforced strict server-side public key lookup from the trusted issuer registry and zero student PII on the provenance contract.",
            challenges: "Ensuring canonical JSON serialization parity between signing and verification across varied notice payloads.",
            limitations: "Team repository built for SIH 2026 Internal Round; blockchain layer uses an in-memory mock adapter.",
            githubUrl: "https://github.com/Shubham-singh1712/Clickbait",
            liveUrl: "https://lnkd.in/g23EDkZE",
            detailUrl: "",
            image: "assets/images/clickbait_cover.png",
            images: ["assets/images/clickbait_cover.png"],
            imageAlt: "CLICKBAIT digital verification platform interface"
        },
        {
            id: "prompt-to-podium",
            slug: "prompt-to-podium",
            name: "Prompt to Podium — Dark Store Strategy",
            title: "Dark Store Private-Label Defence Strategy",
            subtitle: "\"Defending National FMCG Margins in Delhi NCR Quick Commerce\"",
            category: "Business Strategy / Research",
            filterTags: ["all", "strategy", "research"],
            projectType: "Strategy & Analytical Research Case Study",
            competition: "Unstop Prompt to Podium",
            status: "Completed / Participated",
            statusType: "completed",
            verificationStatus: "Verified Repo & Local Case Study",
            featured: false,
            role: "Lead Researcher & Strategy Analyst",
            shortDescription: "Strategic business case study and Python-verified 24-month cohort financial model analyzing quick-commerce private-label competition in Delhi NCR dairy.",
            detailedDescription: "Completed for Unstop Prompt to Podium, this analytical case study examines how national dairy brands can defend margins against quick-commerce private labels in Delhi NCR. Supported by a Python-verified 24-month financial cohort model, it reveals negative quick-commerce ROI (-50.6% base case) and proposes a 5-point channel realignment and freshness traceability strategy.",
            problemStatement: "Quick-commerce platforms act simultaneously as distribution partners and private-label competitors, squeezing national dairy contribution margins to ~4.5%.",
            solution: "A 5-point defence framework prioritizing Kirana/D2C profit engines (~25% margins), batch QR freshness traceability, high-margin convenience SKUs, and joint business plans.",
            features: [
                "Python-verified 24-month cohort financial model across Base, Downside, and Upside scenarios",
                "Channel contribution margin comparison (Quick Commerce 4.50% vs Kirana 25.04% vs D2C 25.56%)",
                "5-point strategic defence framework and 3-phase execution roadmap",
                "14-slide executive presentation created with Kreyato AI workflow assistance"
            ],
            architecture: "Standalone interactive HTML5/CSS3 case study report paired with Python financial cohort modeling.",
            technologies: ["Financial Modeling", "Python", "Competitive Strategy", "Cohort Analysis", "HTML5/CSS3"],
            highlights: [
                "Base-case 24-month quick-commerce ROI: -50.6% | 12-month LTV/CAC: 1.12x",
                "Transparently reports negative unit economics rather than inflating projections",
                "Includes standalone interactive case-study page"
            ],
            metrics: [
                "338,045 modeled orders | 45,000 acquired cohort customers (Base Case)"
            ],
            engineeringDecisions: "Preserved honest negative ROI findings (-50.6% base, -22.9% upside) to ground strategic recommendations in unit economics.",
            challenges: "Reconciling high-velocity dark store visibility against 4.5% net contribution margins.",
            limitations: "Strategy and research submission rather than a software product; Kreyato AI assisted the presentation workflow (not an event organizer).",
            attribution: {
                text: "Presentation & research workflow developed with assistance from Kreyato AI",
                url: "https://kreyato.ai/",
                label: "Kreyato AI"
            },
            githubUrl: "https://github.com/karan-rajput872/prompt-to-podium-dark-store-strategy",
            liveUrl: "",
            detailUrl: "dark-store-dairy-strategy.html",
            image: "assets/images/unstop_prompt_to_podium_cover.png",
            images: ["assets/images/unstop_prompt_to_podium_cover.png"],
            imageAlt: "Dark Store Private-Label Defence Strategy case study cover"
        },
        {
            id: "portfolio-website",
            slug: "portfolio-website",
            name: "Personal Portfolio Website",
            title: "Personal Portfolio Website",
            subtitle: "\"Modular Engineering & Technical Showcase\"",
            category: "Web Engineering",
            filterTags: ["all", "web", "full-stack"],
            projectType: "Web Engineering & Serverless Integration",
            competition: "Ongoing Engineering Project",
            status: "Live & Continuously Maintained",
            statusType: "completed",
            verificationStatus: "Verified Repo & Live Production Site",
            featured: false,
            role: "Sole Designer & Full-Stack Developer",
            shortDescription: "This portfolio itself — built with zero-framework HTML5/CSS3/ES6+, modular data architecture, Lenis smooth scroll, light/dark themes, and a Resend API.",
            detailedDescription: "An evolving personal engineering showcase engineered without heavy frontend frameworks. Features a centralized data model, dynamic filtering and search across projects and 16 certificates, WCAG-oriented modal & keyboard navigation, SEO structured data, and a hardened Vercel serverless contact API.",
            problemStatement: "Generic templates struggle to present diverse software, ML, research, and strategy work with accurate technical context and zero bloat.",
            solution: "A modular Vanilla JS + CSS design-token architecture with GPU-composited animations, Lenis smooth scrolling, and a rate-limited serverless Resend contact endpoint.",
            features: [
                "Centralized single-source-of-truth data model computing live metrics dynamically",
                "Interactive project & certificate filtering, modal viewers, and light/dark theme persistence",
                "Lenis smooth scrolling calibrated for zero layout thrashing and reduced-motion compliance",
                "Hardened Vercel /api/contact endpoint with honeypot spam trap, rate limiting, and server-side email privacy"
            ],
            architecture: "Modular HTML5 + CSS3 custom properties + Vanilla ES6+ JS + Lenis v1.1.18 + Vercel Serverless Function (Resend).",
            technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Lenis", "Vercel Serverless", "Resend API"],
            highlights: [
                "Zero frontend framework overhead with modular JS & CSS architecture",
                "Strict CSP & security headers in vercel.json",
                "Zero client-side exposure of private email addresses"
            ],
            metrics: [
                "9 verified projects & 16 certificate assets integrated dynamically"
            ],
            engineeringDecisions: "Avoided introducing a heavy bundler to keep asset delivery fast and transparent while still separating data, utilities, and UI modules.",
            challenges: "Eliminating scroll-tick layout thrashing and keeping dark/light token contrast accessible across modals and cards.",
            limitations: "Static frontend requires manual data updates when adding new repositories.",
            githubUrl: "https://github.com/karan-rajput872/Portfolio",
            liveUrl: "https://portfolio-beta-eight-18.vercel.app/",
            detailUrl: "",
            image: "assets/images/portfolio_website_cover.png",
            images: ["assets/images/portfolio_website_cover.png"],
            imageAlt: "Priyanshu Karan Personal Portfolio Website interface"
        }
    ],

    additionalWork: [
        {
            name: "Student Result System",
            category: "Academic C Exercise",
            description: "Structured console utility in C for storing student marks with structs, computing grade percentages, and printing tabular reports.",
            technologies: ["C", "File I/O", "Structs"],
            status: "Academic Exercise"
        },
        {
            name: "C Console Calculator",
            category: "Academic C Exercise",
            description: "Foundational procedural arithmetic program in C exploring control flow and input handling.",
            technologies: ["C", "CLI"],
            status: "Academic Exercise"
        }
    ],

    research: [
        {
            id: "res-planet-hunters",
            title: "Stellar Light-Curve Feature Engineering & Cross-Sector Drift Reduction",
            domain: "Machine Learning / Scientific Computing",
            relatedProject: "Planet Hunters — Round 1",
            relatedProjectId: "planet-hunters",
            question: "How can spacecraft instrumental systematics be separated from faint exoplanet transits (<1% flux dips) and background eclipsing binaries across unseen telescope cameras?",
            approach: "Applied channel-wise camera/CCD Cotrending Basis Vector (CBV) subtraction, engineered 88 vectorized time-series and 2D millipixel centroid features (BLS SNR, rolling detrending, Fourier harmonics), and validated with a 5-fold detector-channel-grouped tri-ensemble.",
            tools: ["Python", "LightGBM", "HistGradientBoosting", "CatBoost", "SciPy", "Numba"],
            findings: "Reduced cross-sector Kolmogorov-Smirnov feature drift by 60.3%, achieving 0.6455 Standard OOF Macro F1 and 0.6336 Detector-Channel OOF Macro F1 with 100% bitwise SHA-256 reproducibility.",
            limitations: "Promoted Phase 5 champion missed the Round 1 portal upload deadline (earlier Phase 4 scored 0.4214); Round 2 was not completed.",
            link: "planet-hunters.html"
        },
        {
            id: "res-learnloop",
            title: "Adaptive Learning, Prerequisite DAGs & Misconception-Aware Spaced Repetition",
            domain: "Agentic AI / Educational Technology",
            relatedProject: "LearnLoop AI",
            relatedProjectId: "learnloop-ai",
            question: "How can an AI tutor diagnose why a student chose a wrong DSA answer rather than simply revealing the solution, while remaining usable offline?",
            approach: "Designed a 7-tool bounded agent loop operating over a 12-concept prerequisite DAG, pairing Gemini 2.5 Flash with a deterministic local misconception taxonomy (15+ rules) and a modified SM-2 spaced-repetition scheduler.",
            tools: ["FastAPI", "Gemini 2.5 Flash", "SQLite3", "Bayesian Mastery", "SM-2 Algorithm"],
            findings: "Enables end-to-end diagnostic testing, spoken disfluency cleanup, Socratic scaffolding, and read-after-write verified learner state updates even without external LLM API keys.",
            limitations: "Teacher cohort analytics currently use a 6-student synthetic demonstration cohort.",
            link: "https://learnloop-ai-one.vercel.app/"
        },
        {
            id: "res-proofstack",
            title: "Multi-Agent Evidence Verification & Tamper-Evident Provenance Architecture",
            domain: "Agentic Systems / Knowledge Graphs",
            relatedProject: "ProofStack AI",
            relatedProjectId: "proofstack-ai",
            question: "How can autonomous AI research workflows preserve source-to-claim traceability, highlight contradictions, and prevent SSRF or unverified on-chain claims?",
            approach: "Coordinated 6 specialized agents (Planner, Analyst, Evidence, Contradiction, Verification, Synthesis) around a persisted blackboard, linking SHA-256 document checksums to an @xyflow/react knowledge graph and a production-locked Irys Node bridge.",
            tools: ["FastAPI", "Next.js 16", "@xyflow/react", "Neon PostgreSQL", "Irys SDK (Devnet)"],
            findings: "Demonstrates reproducible ResearchRun manifests (/manifest, /reproduce, /compare) and pinned-IP SSRF protections alongside historical synthetic Devnet qualification.",
            limitations: "Public deployment runs in deterministic demo mode (LLM_PROVIDER=none, IRYS_ENABLED=false); live mainnet/on-chain writes are intentionally disabled.",
            link: "https://proofstack-ai-zeta.vercel.app/"
        },
        {
            id: "res-findit",
            title: "Multi-Signal Semantic Lost-and-Found Matching",
            domain: "Applied Information Retrieval",
            relatedProject: "FindIt — Smart Lost & Found",
            relatedProjectId: "findit",
            question: "How can misplaced items described with inconsistent terminology (e.g., 'earbuds' vs 'AirPods') be matched accurately without heavy GPU inference?",
            approach: "Combined pure-Python TF-IDF cosine similarity with domain-specific campus synonym clusters, structured attribute checks (brand, color, category), spatio-temporal proximity decay, and visual similarity fallbacks.",
            tools: ["Python", "TF-IDF", "FastAPI", "SQLAlchemy 2.0", "PostgreSQL"],
            findings: "Produces transparent, explainable match confidence breakdowns and supports user feedback loops ('relevant', 'duplicate') while protecting claim details behind an atomic handover firewall.",
            limitations: "Evaluated within development test suites rather than large-scale live campus traffic.",
            link: "https://findit-production.vercel.app/"
        }
    ],

    hackathons: [
        {
            title: "Hack On-Line 2027",
            organizer: "Hack On-Line",
            date: "27–28 February 2027",
            project: "Solo Participation (Track TBD)",
            role: "Solo Participant",
            status: "Upcoming",
            statusType: "upcoming",
            description: "Registered solo for the upcoming online hackathon scheduled for 27–28 February 2027. Currently in preparation phase.",
            tags: ["Solo", "Online", "Preparing"],
            link: ""
        },
        {
            title: "Code Relay 5.0",
            organizer: "",
            date: "",
            venue: "IIT Bhubaneswar",
            project: "",
            role: "Team Leader",
            status: "Round 2 Selected",
            statusType: "shortlisted",
            milestone: true,
            description: "Served as Team Leader, successfully completed Round 1, and earned selection for Round 2 at IIT Bhubaneswar.",
            tags: ["Team Leader", "Round 1 Completed", "Round 2 Selected", "IIT Bhubaneswar"],
            link: ""
        },
        {
            title: "RR Selector Hackathon",
            organizer: "",
            date: "",
            project: "",
            role: "Participant",
            status: "Completed",
            statusType: "completed",
            description: "Participated in the RR Selector Hackathon and completed all required competition work.",
            tags: ["Participation Completed", "Required Work Completed"],
            link: ""
        },
        {
            title: "Clone Hackathon",
            organizer: "Clone Hackathon",
            date: "2026 (Decision scheduled 31 Dec 2026)",
            project: "Proposal: Linear — Precision-First Project Management Workspace (Clean-Room Architecture)",
            role: "Solo Participant",
            status: "Submitted — Result Pending Verification",
            statusType: "submitted",
            description: "Submitted Round 1 architectural proposal for a clean-room software replication workspace. Finale target software is sealed; shortlist decision outcome requires verification.",
            tags: ["Solo", "Architecture Proposal", "Round 1 Submitted"],
            link: ""
        },
        {
            title: "NHAI Innovation Hackathon 8.0",
            organizer: "NHAI",
            date: "2026",
            project: "DPR Intelligence",
            role: "Full-Stack & Document Engineering Developer",
            status: "Prototype Developed",
            statusType: "prototype",
            description: "Built Stages 2–6 of an AI-assisted highway Detailed Project Report validation system using FastAPI, PyMuPDF/OCR, standards-gated validation, and React.",
            tags: ["FastAPI", "OCR", "Document Validation", "React"],
            link: "https://github.com/karan-rajput872/NHAI"
        },
        {
            title: "Hack2Skill — IRYS Presents Prove & Build (Track 02)",
            organizer: "Hack2Skill × Irys",
            date: "2026",
            project: "ProofStack AI",
            role: "Full-Stack & Agentic Systems Developer",
            status: "Completed (Demo Deployment)",
            statusType: "completed",
            description: "Designed and deployed an evidence-first 6-agent research workspace with @xyflow/react knowledge graphs and a devnet-qualified, production-locked Irys provenance bridge.",
            tags: ["Multi-Agent", "FastAPI", "Next.js", "Provenance"],
            link: "https://proofstack-ai-zeta.vercel.app/"
        },
        {
            title: "Hack2Skill — Prompt Wars Challenge 06",
            organizer: "Hack2Skill",
            date: "2026",
            project: "BreatheWise AI",
            role: "Full-Stack & WebGL Developer",
            status: "Completed",
            statusType: "completed",
            description: "Developed and deployed an environmental intelligence platform combining a 3D Three.js Earth, Leaflet GIS, statutory CPCB 2014 AQI math, and grounded Gemini advisory.",
            tags: ["Next.js", "Three.js", "Leaflet", "CPCB AQI"],
            link: "https://breathewise-ai-blush.vercel.app/"
        },
        {
            title: "Product Space × Wispr Flow Agentic AI Hackathon '26",
            organizer: "Product Space × Wispr Flow",
            date: "2026",
            project: "LearnLoop AI (Challenge 02)",
            role: "Full-Stack & Agentic AI Developer",
            status: "Completed · Certificate Received",
            statusType: "completed",
            certificateReceived: true,
            certificateFile: "assets/certificates/agentic-ai-hackathon-26.webp",
            certificateId: "PSCERT-E100181G168453",
            description: "Built and deployed an adaptive DSA exam-prep tutor with a 7-tool bounded agent loop, Bayesian mastery DAG, SM-2 spaced repetition, and Wispr Flow speech cleaning. Official participation certificate received.",
            tags: ["Agentic AI", "FastAPI", "React 19", "SM-2", "Certificate Received"],
            link: "https://learnloop-ai-one.vercel.app/"
        },
        {
            title: "Unstop — Prompt to Podium: Research. Create. Present.",
            organizer: "Unstop",
            date: "2026",
            project: "Dark Store Private-Label Defence Strategy",
            role: "Researcher & Strategy Analyst",
            status: "Participated / Completed",
            statusType: "completed",
            description: "Completed competitive strategy and 24-month Python financial cohort modeling (-50.6% base QC ROI) for a national dairy brand in Delhi NCR. Presentation assisted by Kreyato AI.",
            tags: ["Strategy", "Financial Cohort Model", "Case Study"],
            link: "dark-store-dairy-strategy.html"
        },
        {
            title: "Hack4Hack 2026 — ML Challenge",
            organizer: "Hack4Hack",
            date: "October 2026",
            project: "Planet Hunters (Team Kaalchakra)",
            role: "ML Engineer & Dashboard Developer",
            status: "Round 1 Completed · Shortlisted for Round 2",
            statusType: "shortlisted",
            description: "Completed Round 1 and received official certificate; shortlisted for Round 2 (Round 2 not completed). Engineered 88 features and 5-fold tri-ensemble (0.6455 OOF F1; Phase 4 portal score 0.4214 before deadline).",
            tags: ["LightGBM", "CatBoost", "Time-Series", "Certificate Received"],
            link: "planet-hunters.html"
        },
        {
            title: "Smart India Hackathon 2026 — Internal Round",
            organizer: "SIH 2026 Internal Round",
            date: "2026",
            project: "CLICKBAIT",
            role: "Backend / Cryptography / Security",
            status: "Participated / Completed",
            statusType: "completed",
            description: "Engineered backend cryptographic verification (Ed25519 signatures, SHA-256 canonicalization, trusted issuer registry, revocation) for the team's digital notice verification platform.",
            tags: ["Ed25519", "SHA-256", "TypeScript", "Security"],
            link: "https://lnkd.in/g23EDkZE"
        }
    ],

    education: [
        {
            level: "B.Tech",
            degree: "Bachelor of Technology",
            field: "Computer Science Engineering",
            specialization: "Artificial Intelligence & Machine Learning (AI & ML)",
            institution: "Kalinga Institute of Industrial Technology (KIIT)",
            location: "Bhubaneswar, Odisha, India",
            status: "Currently Pursuing",
            academicYear: "4th Semester",
            showCurrentCoursework: false,
            previousCoursework: [
                "Data Structures (DS)",
                "Probability and Statistics (PS)",
                "Digital System Design (DSD)",
                "Automata and Formal Languages (AFL)",
                "Scientific and Technical Writing (STW)",
                "Industrial 4.0 (IND)"
            ]
        },
        {
            level: "Class XII",
            school: "Academic Global School",
            board: "CBSE",
            location: "Gorakhpur, Uttar Pradesh"
        },
        {
            level: "Class X",
            school: "Creane Memorial High School",
            board: "CBSE",
            location: "Gaya, Bihar"
        }
    ],

    certifications: [
        {
            name: "Data Science & Analytics",
            title: "Data Science & Analytics",
            category: "AI & Machine Learning",
            organization: "HP LIFE (HP Foundation)",
            issuer: "HP LIFE",
            type: "Certificate of Completion",
            recipient: "Priyanshu Karan",
            issueDate: "20 December 2026",
            date: "2026-12-20",
            credentialId: "1e5e1a76-8e33-4b6c-b8a6-c9d1d36d7563",
            idLabel: "Certificate Serial Number",
            credentialUrl: "",
            certificateFile: "assets/certificates/hp-life-data-science-analytics.pdf",
            description: "Completed the HP LIFE online course covering data science and analytics practices, methodologies, tools, and data-driven business decision-making.",
            skills: ["Data Science", "Analytics", "Data-Driven Decision Making"]
        },
        {
            name: "SkillQuest - Generative AI Literacy",
            title: "SkillQuest - Generative AI Literacy",
            category: "AI & Machine Learning",
            organization: "Simplilearn SkillUp",
            issuer: "Simplilearn SkillUp",
            type: "Certificate of Accomplishment",
            issueDate: "20 October 2026",
            date: "20 October 2026",
            credentialId: "23301860",
            idLabel: "Certificate Number",
            credentialUrl: "",
            certificateFile: "assets/certificates/skillquest-generative-ai-literacy.pdf",
            description: "Comprehensive assessment evaluating practical understanding of generative AI fundamentals, large language models, prompt engineering, and ethical AI applications.",
            skills: ["Generative AI", "Prompt Engineering", "Artificial Intelligence"]
        },
        {
            name: "AI Tools & Claude Workshop — Certificate of Completion",
            title: "AI Tools & Claude Workshop — Certificate of Completion",
            shortName: "AI Tools & Claude Workshop",
            category: "AI & Machine Learning",
            organization: "Be10x",
            issuer: "Be10x",
            type: "Certificate of Completion",
            issueDate: "28 October 2026",
            date: "28 October 2026",
            credentialId: "",
            credentialUrl: "",
            certificateFile: "assets/certificates/be10x-ai-tools-claude-workshop.pdf",
            previewImage: "assets/certificates/be10x-ai-tools-claude-workshop-preview.png",
            description: "Completed the Be10x AI Tools & Claude Workshop covering practical AI-assisted workflows for coding, debugging, data analysis, and presentations.",
            skills: ["Artificial Intelligence", "Generative AI", "Claude", "AI-Assisted Coding"]
        },
        {
            name: "AWS Certified AI Practitioner — Exam Prep Plan",
            title: "AWS Certified AI Practitioner — Exam Prep Plan",
            category: "AI & Machine Learning",
            organization: "AWS Training & Certification",
            issuer: "AWS Training & Certification",
            type: "Exam Prep Plan Completion",
            issueDate: "September 28, 2026",
            date: "September 28, 2026",
            credentialId: "",
            credentialUrl: "",
            certificateFile: "assets/certificates/AWS Certified_Certificate.pdf",
            description: "Completed the Exam Prep Plan Overview for AWS Certified AI Practitioner (AIF-C01 - English). (Exam preparation plan completion, not AWS certified status).",
            skills: ["Artificial Intelligence", "AWS"]
        },
        {
            name: "Roadmap to Become a Data Scientist at Amazon",
            title: "Roadmap to Become a Data Scientist at Amazon",
            category: "AI & Machine Learning",
            organization: "Coding Ninjas",
            issuer: "Coding Ninjas",
            type: "Certificate of Participation",
            issueDate: "",
            credentialId: "563345",
            idLabel: "Certificate Number",
            credentialUrl: "",
            certificateFile: "assets/certificates/Coding Ninja Certificate.jpg",
            description: "Certificate of Participation for attending the career guidance and technical roadmap session on data science engineering paths."
        },
        {
            name: "CS105: Introduction to Python",
            title: "CS105: Introduction to Python",
            category: "Programming & Development",
            organization: "Saylor University",
            issuer: "Saylor University",
            type: "Certificate of Achievement",
            issueDate: "September 21, 2026",
            credentialId: "0943129131PK",
            additionalInfo: "41 Hours | 76.00% Grade",
            credentialUrl: "",
            certificateFile: "assets/certificates/Introduction to Python.pdf",
            description: "Core syntax, data types, control flow structures, and object-oriented programming concepts in Python."
        },
        {
            name: "Basics of Data Structures and Algorithms",
            title: "Basics of Data Structures and Algorithms",
            category: "Programming & Development",
            organization: "Simplilearn SkillUp",
            issuer: "Simplilearn SkillUp",
            type: "Certificate of Completion",
            issueDate: "7 October 2026",
            date: "7 October 2026",
            credentialId: "10854217",
            idLabel: "Certificate Code",
            credentialUrl: "",
            certificateFile: "assets/certificates/basics-of-data-structures-and-algorithms.pdf",
            description: "Fundamental concepts of linear and non-linear data structures, searching and sorting techniques, and algorithmic problem-solving.",
            skills: ["Data Structures", "Algorithms", "Problem Solving"]
        },
        {
            name: "C Programming Basics",
            title: "C Programming Basics",
            category: "Programming & Development",
            organization: "Simplilearn SkillUp",
            issuer: "Simplilearn SkillUp",
            type: "Certificate of Completion",
            issueDate: "September 18, 2026",
            credentialId: "10751843",
            idLabel: "Certificate Code",
            credentialUrl: "",
            certificateFile: "assets/certificates/Skill Up Certificate.pdf",
            description: "Foundational principles of procedural programming, variables, operators, memory handling, and logic building in C."
        },
        {
            name: "Introduction to Critical Infrastructure Protection",
            title: "Introduction to Critical Infrastructure Protection",
            category: "Cloud & Security",
            organization: "OPSWAT Academy",
            issuer: "OPSWAT Academy",
            type: "Introduction to CIP Program",
            issueDate: "September 18, 2026",
            expirationDate: "September 17, 2027",
            credentialId: "urD6T7D062w",
            cpeCredits: "0.50",
            credentialUrl: "https://learn.opswatacademy.com/certificate/urD6T7D062w",
            certificateFile: "assets/certificates/Introduction To CIP Certificate.png",
            description: "Graduate of the Introduction to CIP Program covering cybersecurity frameworks, operational security principles, and protection of critical infrastructure systems."
        },
        {
            name: "AWS Certified Developer - Associate Exam Prep Plan — Completion Certificate",
            title: "AWS Certified Developer - Associate Exam Prep Plan",
            category: "Cloud & Security",
            organization: "AWS Training & Certification",
            issuer: "AWS Training & Certification",
            type: "Exam Prep Plan Completion",
            issueDate: "September 23, 2026",
            credentialId: "",
            credentialUrl: "",
            certificateFile: "assets/certificates/AWS Training Certificate.pdf",
            description: "Completion certificate for Exam Prep Plan Overview: AWS Certified Developer - Associate (DVA-C02 - English). (Exam preparation plan completion, not AWS certified status)."
        },
        {
            name: "AWS Certified Data Engineer - Associate Exam Prep Plan — Completion Certificate",
            title: "AWS Certified Data Engineer - Associate Exam Prep Plan",
            category: "Cloud & Security",
            organization: "AWS Training & Certification",
            issuer: "AWS Training & Certification",
            type: "Exam Prep Plan Completion",
            issueDate: "September 23, 2026",
            credentialId: "",
            credentialUrl: "",
            certificateFile: "assets/certificates/AWS Training Certificate 2.pdf",
            description: "Completion certificate for Exam Prep Plan Overview: AWS Certified Data Engineer - Associate (DEA-C01 - English). (Exam preparation plan completion, not AWS certified status)."
        },
        {
            name: "Agentic AI Hackathon '26 — Certificate of Participation",
            title: "Certificate of Participation — Agentic AI Hackathon '26",
            shortName: "Agentic AI Hackathon '26",
            category: "Hackathons & Competitions",
            organization: "Product Space",
            issuer: "Product Space",
            type: "Certificate of Participation",
            recipient: "Priyanshu Karan",
            issueDate: "November 3, 2026",
            date: "2026-11-03",
            credentialId: "PSCERT-E100181G168453",
            idLabel: "Certificate ID",
            credentialUrl: "",
            certificateFile: "assets/certificates/agentic-ai-hackathon-26.webp",
            relatedEvent: "Product Space × Wispr Flow Agentic AI Hackathon '26",
            relatedProject: "LearnLoop AI",
            description: "Certificate of Participation for Agentic AI Hackathon '26, associated with the LearnLoop AI submission (Challenge 02).",
            skills: ["Agentic AI", "Full-Stack Development", "FastAPI", "React"]
        },
        {
            name: "ML Challenge Hack4Hack 2026 — Certificate of Participation",
            title: "ML Challenge Hack4Hack 2026 — Certificate of Participation",
            shortName: "ML Challenge Hack4Hack 2026",
            category: "Hackathons & Competitions",
            organization: "Hack4Hack",
            issuer: "Hack4Hack",
            team: "Kaalchakra",
            type: "Certificate of Participation",
            issueDate: "28 October 2026",
            date: "28 October 2026",
            credentialId: "0548DB0D",
            idLabel: "Certificate ID",
            credentialUrl: "",
            certificateFile: "assets/certificates/hack4hack-2026-ml-challenge.pdf",
            previewImage: "assets/certificates/hack4hack-2026-ml-challenge-preview.png",
            description: "Participated in the ML Challenge Hack4Hack 2026 as a member of Team Kaalchakra. Successfully cleared Round 1 and was shortlisted for Round 2.",
            skills: ["Machine Learning", "Python", "Technical Competition"]
        },
        {
            name: "CipherQuest",
            title: "CipherQuest",
            category: "Hackathons & Competitions",
            organization: "Coding Ninjas — KIIT Chapter",
            issuer: "Coding Ninjas — KIIT Chapter",
            type: "Certificate of Participation",
            issueDate: "",
            credentialId: "",
            credentialUrl: "",
            certificateFile: "assets/certificates/CipherQuest_PRIYANSHU KARAN     .pdf",
            description: "Certificate of participation in the CipherQuest event organized by Coding Ninjas : KIIT Chapter."
        },
        {
            name: "TCS iON Career Edge - Young Professional",
            title: "TCS iON Career Edge - Young Professional",
            category: "Professional & Design",
            organization: "Tata Consultancy Services (TCS iON)",
            issuer: "Tata Consultancy Services (TCS iON)",
            type: "Certificate of Achievement",
            startDate: "August 29, 2026",
            endDate: "September 16, 2026",
            issueDate: "September 16, 2026",
            credentialId: "272697-33652636-1016",
            credentialUrl: "",
            certificateFile: "assets/certificates/Priyanshu_Karan_TCS_Certificate.pdf",
            description: "Professional program covering business communication, workplace thinking, IT foundational skills, and overview of AI."
        },
        {
            name: "Making Accessible Designs",
            title: "Making Accessible Designs",
            category: "Professional & Design",
            organization: "Adobe Training Program / Ladli Foundation Trust",
            issuer: "Adobe Training Program / Ladli Foundation Trust",
            type: "Certificate of Completion",
            issueDate: "September 22, 2026",
            credentialId: "311249718427",
            idLabel: "UDIN",
            credentialUrl: "",
            certificateFile: "assets/certificates/Certificate for Making Accessible Design.pdf",
            description: "Adobe Training Program under the Skill for All program, an initiative by Ladli Foundation Trust in partnership with Adobe Digital Academy."
        },
        {
            name: "Social Media Content and Strategy",
            title: "Social Media Content and Strategy",
            category: "Professional & Design",
            organization: "Adobe Training Program / Ladli Foundation Trust",
            issuer: "Adobe Training Program / Ladli Foundation Trust",
            type: "Certificate of Completion",
            issueDate: "September 22, 2026",
            credentialId: "859236139143",
            idLabel: "UDIN",
            credentialUrl: "",
            certificateFile: "assets/certificates/Certificate for Social Media Content and Stratergy.pdf",
            description: "Adobe Training Program under the Skill for All program, an initiative by Ladli Foundation Trust in partnership with Adobe Digital Academy."
        },
        {
            name: "Mock Company Assessment - Deloitte NLA",
            title: "Certificate of Participation — Mock Company Assessment - Deloitte NLA",
            shortName: "Mock Company Assessment - Deloitte NLA",
            category: "Professional & Design",
            organization: "Naukri Campus",
            issuer: "Naukri Campus",
            type: "Certificate of Participation",
            recipient: "Priyanshu Karan",
            issueDate: "27 December 2026",
            date: "2026-12-27",
            credentialId: "6b315952f4b9ea3b9b722eaa",
            idLabel: "Certificate ID",
            credentialUrl: "",
            certificateFile: "assets/certificates/naukri-campus-deloitte-nla.pdf",
            description: "Certificate of Participation for the Mock Company Assessment - Deloitte NLA hosted by Naukri Campus (practice assessment, not Deloitte employment or professional certification).",
            skills: ["Technical Assessment", "Problem Solving", "Aptitude"]
        },
        {
            name: "Adobe Express Crash Course",
            title: "Adobe Express Crash Course",
            category: "Professional & Design",
            organization: "",
            issuer: "",
            type: "Certificate of Completion",
            issueDate: "28 September 2026",
            date: "28 September 2026",
            credentialId: "488148964977",
            idLabel: "UDIN",
            credentialUrl: "",
            certificateFile: "assets/certificates/Adobe Express Crash Course_Certificate.pdf",
            description: "Completed the Adobe Express Crash Course on 28 September 2026.",
            skills: ["Adobe Express"]
        }
    ],

    getMetrics() {
        const projects = this.projects || [];
        const liveApps = projects.filter(p => p.liveUrl && p.liveUrl.trim() !== "" && p.liveUrl !== "#").length;
        const certs = (this.certifications || []).length;
        const hackathons = (this.hackathons || []).filter(h => h.statusType !== "upcoming").length;
        return [
            {
                id: "projects",
                label: "VERIFIED PROJECTS",
                value: projects.length,
                displayValue: String(projects.length),
                description: "Software, AI/ML, research & strategy projects"
            },
            {
                id: "deployments",
                label: "LIVE DEPLOYMENTS",
                value: liveApps,
                displayValue: String(liveApps),
                description: "Working public application & demo URLs"
            },
            {
                id: "certifications",
                label: "CERTIFICATES",
                value: certs,
                displayValue: String(certs),
                description: "Verified certificate files preserved"
            },
            {
                id: "hackathons",
                label: "COMPETITIONS",
                value: hackathons,
                displayValue: String(hackathons),
                description: "Completed, submitted & prototype hackathons"
            }
        ];
    }
};
