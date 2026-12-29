/**
 * ==========================================================================
 * LOCAL TECHNOLOGY & CATEGORY SVG ICON SYSTEM
 * ==========================================================================
 * Zero external CDN dependencies. All brand marks & Lucide-style concept
 * icons are stored locally as crisp, theme-compatible inline SVGs.
 */
window.SkillIcons = (function () {
    const svgWrap = (inner, size = 22, viewBox = '0 0 24 24') =>
        `<svg width="${size}" height="${size}" viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;

    const strokeWrap = (inner, size = 20) =>
        `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;

    const categoryIcons = {
        programming: strokeWrap('<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line>', 20),
        frontend: strokeWrap('<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>', 20),
        backend: strokeWrap('<rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>', 20),
        databases: strokeWrap('<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>', 20),
        aiml: strokeWrap('<path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3 3 3 0 0 1-1.5 2.6A4 4 0 0 1 16 19v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-1a4 4 0 0 1-1.5-6.4A3 3 0 0 1 5 10a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z"></path><line x1="12" y1="2" x2="12" y2="22"></line>', 20),
        tools: strokeWrap('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>', 20),
        learning: strokeWrap('<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>', 20)
    };

    const techMap = {
        "python": svgWrap('<path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.75h5.82v.825H3.852S0 5.768 0 11.884c0 6.115 3.367 5.918 3.367 5.918h2.01v-2.825s-.11-3.367 3.31-3.367h5.688s3.197.052 3.197-3.118V3.118S17.95 0 11.914 0zm-3.2 1.74a1.04 1.04 0 1 1 0 2.08 1.04 1.04 0 0 1 0-2.08z" fill="#3776AB"/><path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.006-2.75h-5.82v-.825h8.174s3.852.463 3.852-5.653c0-6.115-3.367-5.918-3.367-5.918h-2.01v2.825s.11 3.367-3.31 3.367H9.681s-3.197-.052-3.197 3.118v5.334S6.05 24 12.086 24zm3.2-1.74a1.04 1.04 0 1 1 0-2.08 1.04 1.04 0 0 1 0 2.08z" fill="#FFD43B"/>'),
        "typescript": svgWrap('<rect width="24" height="24" rx="4" fill="#3178C6"/><path d="M13.5 13h-3v7.5H8.3V13h-3v-1.9h8.2V13zm1.3 5.2c.6.4 1.5.7 2.4.7 1.1 0 1.7-.4 1.7-1.1 0-.6-.5-.9-1.8-1.4-1.8-.6-2.7-1.4-2.7-2.8 0-1.6 1.3-2.7 3.4-2.7 1.1 0 1.9.2 2.5.5l-.5 1.8c-.5-.2-1.2-.5-2-.5-1 0-1.5.4-1.5.9 0 .6.6.9 1.9 1.4 1.8.7 2.6 1.5 2.6 2.9 0 1.6-1.2 2.8-3.6 2.8-1.1 0-2.2-.3-2.8-.7l.4-1.8z" fill="#FFFFFF"/>'),
        "javascript (es6+)": svgWrap('<rect width="24" height="24" rx="4" fill="#F7DF1E"/><path d="M6.5 17.5c.3.5.7.8 1.3.8.7 0 1.2-.4 1.2-1.3v-6.5h2v6.6c0 1.9-1.1 2.9-2.9 2.9-1.4 0-2.4-.7-2.8-1.7l1.2-.8zm8.1 2.4c-1.3 0-2.2-.6-2.6-1.6l1.3-.8c.3.5.7.8 1.3.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.2-1-1.4-.5-2.3-1.1-2.3-2.4 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.3l-1.2.8c-.3-.4-.6-.6-1.1-.6-.6 0-.9.3-.9.7 0 .5.3.7 1.1 1 1.5.5 2.4 1.2 2.4 2.5 0 1.5-1.1 2.3-2.7 2.3z" fill="#000000"/>'),
        "sql": strokeWrap('<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>', 22),
        "c": svgWrap('<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#00599C"/><path d="M12.5 7.5a4.5 4.5 0 0 0-4.5 4.5 4.5 4.5 0 0 0 4.5 4.5c1.65 0 3.08-.89 3.86-2.22l-1.78-1.03a2.43 2.43 0 0 1-2.08 1.25 2.45 2.45 0 0 1-2.45-2.45 2.45 2.45 0 0 1 2.45-2.45c.86 0 1.62.48 2.02 1.2l1.81-1.05A4.47 4.47 0 0 0 12.5 7.5z" fill="#659AD2"/>'),

        "react (19)": svgWrap('<circle cx="12" cy="12" r="2.2" fill="#61DAFB" class="svg-react-accent"/><g stroke="#61DAFB" stroke-width="1.4" fill="none" class="svg-react-stroke"><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></g>'),
        "nextjs (16)": svgWrap('<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 16.5V8l7.8 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><line x1="15.5" y1="8" x2="15.5" y2="13.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
        "next.js (16)": svgWrap('<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 16.5V8l7.8 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><line x1="15.5" y1="8" x2="15.5" y2="13.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
        "html5 & css3": svgWrap('<path d="M2 1h20l-1.8 19.6L12 23l-8.2-2.4L2 1z" fill="#E34F26"/><path d="M12 21.1l6.4-1.8 1.5-16.5H12v18.3z" fill="#EF652A"/><path d="M12 9.4H8.1l.2 2.4H12v-2.4zm0 4.8l-3.1-.8-.2-2.2H6.4l.4 4.1 5.2 1.5v-2.6z" fill="#EBEBEB"/><path d="M12 4.6V7h5.8l-.2 2.4H12v2.4h5.3l-.5 5.1-4.8 1.3v2.5l6.8-1.9.9-10.2.3-4H12z" fill="#FFFFFF"/>'),
        "tailwind css": svgWrap('<path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12z" fill="#38BDF8" class="svg-tailwind-accent"/>'),
        "three.js & leaflet": strokeWrap('<path d="M12 2L2 19h20L12 2z"></path><path d="M7 19l5-8.5L17 19"></path><path d="M9.5 14.5h5"></path>', 22),
        "recharts & @xyflow/react": strokeWrap('<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>', 22),

        "fastapi & uvicorn": svgWrap('<circle cx="12" cy="12" r="10" fill="#009688"/><path d="M12.8 5.5L7.5 13h4.2l-.5 5.5L16.5 11h-4.2l.5-5.5z" fill="#FFFFFF"/>'),
        "node.js & express": svgWrap('<path d="M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9L12 1.8z" fill="#5FA04E"/><path d="M12 6.8v10.4M8.5 9.2l7 5.6M15.5 9.2l-7 5.6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>'),
        "rest api design": strokeWrap('<rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path>', 22),
        "auth (jwt, bcrypt, scrypt)": strokeWrap('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path>', 22),
        "ed25519 & sha-256": strokeWrap('<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"></path><path d="M14 13.12c0 2.38 0 6.38-1 8.88"></path><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"></path><path d="M2 12a10 10 0 0 1 18-6"></path><path d="M2 16h.01"></path><path d="M21.8 16c.2-2 .131-5.354 0-6"></path><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"></path><path d="M8.65 22c.21-.66.45-1.32.57-2"></path><path d="M9 6.8a6 6 0 0 1 9 5.2v2"></path>', 22),

        "postgresql & neon": svgWrap('<ellipse cx="12" cy="6" rx="8" ry="3" fill="#336791"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#336791" stroke-width="2" fill="rgba(51,103,145,0.18)"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="#00E599" stroke-width="1.6"/>'),
        "sqlite": svgWrap('<rect x="3" y="3" width="18" height="18" rx="3" fill="#0F80CC"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>'),
        "sqlalchemy & alembic": strokeWrap('<path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>', 22),
        "prisma": svgWrap('<path d="M12 2.5L4 17.5l6.8 4 9.2-3.5L12 2.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="12" y1="2.5" x2="10.8" y2="21.5" stroke="currentColor" stroke-width="1.5"/>'),
        "supabase storage & cloudinary": svgWrap('<path d="M13 2L4.5 13.5h6.5L10 22l9.5-11.5h-6.5L13 2z" fill="#3ECF8E"/>'),

        "google gemini api": svgWrap('<path d="M12 2c.5 5.2 4.8 9.5 10 10-5.2.5-9.5 4.8-10 10-.5-5.2-4.8-9.5-10-10 5.2-.5 9.5-4.8 10-10z" fill="url(#gemGrad)"/><defs><linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#4285F4"/><stop offset="0.5" stop-color="#9B72CB"/><stop offset="1" stop-color="#F97316"/></linearGradient></defs>'),
        "multi-agent orchestration": strokeWrap('<circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="18" r="2.5"></circle><circle cx="19" cy="18" r="2.5"></circle><line x1="10.5" y1="7" x2="6.5" y2="15.8"></line><line x1="13.5" y1="7" x2="17.5" y2="15.8"></line><line x1="7.5" y1="18" x2="16.5" y2="18"></line>', 22),
        "lightgbm / histgb / catboost": strokeWrap('<path d="M3 3v18h18"></path><path d="M18 9l-5 5-4-4-3 3"></path>', 22),
        "feature engineering": strokeWrap('<path d="M3 3v18h18"></path><rect x="7" y="10" width="3" height="7"></rect><rect x="12" y="6" width="3" height="11"></rect><rect x="17" y="13" width="3" height="4"></rect>', 22),
        "tf-idf semantic matching": strokeWrap('<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>', 22),

        "git & github": svgWrap('<path d="M21.5 10.9L13.1 2.5a1.4 1.4 0 0 0-2 0L9 4.5l2.7 2.7a1.7 1.7 0 0 1 2.1 2.1l2.6 2.6a1.7 1.7 0 1 1-1 1l-2.4-2.4v6.3a1.7 1.7 0 1 1-1.4-.1V10.1a1.7 1.7 0 0 1-.9-2.2L8 5.2 2.5 10.7a1.4 1.4 0 0 0 0 2l8.4 8.4a1.4 1.4 0 0 0 2 0l8.6-8.6a1.4 1.4 0 0 0 0-1.6z" fill="#F05032"/>'),
        "vercel & render": svgWrap('<path d="M12 3L22 20H2L12 3z" fill="currentColor"/>'),
        "vite": svgWrap('<path d="M21.5 4.2L12.5 21a.6.6 0 0 1-1 0L2.5 4.2a.6.6 0 0 1 .7-.9L12 5.1l8.8-1.8a.6.6 0 0 1 .7.9z" fill="#646CFF"/><path d="M15.8 3.2L10.5 14l2.2-.5-1.2 4.5 5.8-8.2-2.5.6 1-7.2z" fill="#FFBD4F"/>'),
        "pytest, vitest & jest": svgWrap('<path d="M12 2L4 6v6c0 5.5 3.4 9.8 8 11 4.6-1.2 8-5.5 8-11V6l-8-4z" fill="#6E9F18"/><path d="M9 12l2 2 4-4" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
        "irys sdk (devnet)": strokeWrap('<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>', 22)
    };

    const learningIcons = [
        strokeWrap('<circle cx="12" cy="5" r="3"></circle><circle cx="5" cy="19" r="3"></circle><circle cx="19" cy="19" r="3"></circle><line x1="7.5" y1="17" x2="10.5" y2="7.5"></line><line x1="16.5" y1="17" x2="13.5" y2="7.5"></line>', 20),
        strokeWrap('<rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>', 20),
        strokeWrap('<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>', 20)
    ];

    const fallbackIcon = strokeWrap('<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>', 22);

    return {
        getCategoryIcon(id) {
            return categoryIcons[id] || categoryIcons.programming;
        },
        getSkillIcon(name) {
            if (!name) return fallbackIcon;
            const key = String(name).trim().toLowerCase();
            return techMap[key] || fallbackIcon;
        },
        getLearningIcon(index) {
            return learningIcons[index % learningIcons.length] || categoryIcons.learning;
        },
        hasMapping(name) {
            return Boolean(name && techMap[String(name).trim().toLowerCase()]);
        }
    };
})();
