/**
 * ==========================================================================
 * PRIYANSHU KARAN — PORTFOLIO JAVASCRIPT & CONTENT STORE
 * ==========================================================================
 * This file contains:
 * 1. portfolioData: Centralized data object for easy editing and personalization.
 * 2. Dynamic render functions: Automatically builds website sections from portfolioData.
 * 3. Interactive features: Mobile menu, sticky navbar, modal dialog, and scroll animations.
 * 
 * Beginner-friendly and easy to maintain.
 * ==========================================================================
 */

/* ==========================================================================
   1. CENTRALIZED PORTFOLIO DATA
   ========================================================================== */
// Loaded from data/portfolio-data.js (single source of truth)
const portfolioData = window.portfolioData || {};

/* ==========================================================================
   2. DYNAMIC RENDERING FUNCTIONS
   ========================================================================== */

/**
 * Render Enhanced Hero Section (Step 4I: Home Page / Hero Enhancement)
 * Source of truth: developer.json (loaded dynamically with portfolioData fallback)
 */
function renderHero() {
    const dev = portfolioData.profile || portfolioData.developer || {
        name: "Priyanshu Karan",
        role: "Computer Science Engineering Student",
        heroSummary: "Computer Science Engineering student exploring full-stack development, applied AI, and machine learning through practical software projects, research-oriented experimentation, and hackathons.",
        interests: [
            "Full-Stack Web Development",
            "Applied AI & Agentic Systems",
            "Machine Learning & Feature Engineering",
            "Backend Security & Cryptography",
            "Data Structures & Algorithms"
        ],
        currentStatus: "Learning by Building"
    };

    // Hero Text Elements
    const heroName = document.getElementById('heroName');
    const heroFirstName = document.getElementById('heroFirstName');
    const heroLastName = document.getElementById('heroLastName');
    const heroRole = document.getElementById('heroRole');
    const heroTagline = document.getElementById('heroTagline');
    const heroStatusText = document.getElementById('heroStatusText');
    const heroMetaText = document.getElementById('heroMetaText');
    const heroInterests = document.getElementById('heroInterests');

    const fullName = dev.name || "Priyanshu Karan";
    const nameParts = fullName.trim().split(/\s+/);
    if (heroFirstName && heroLastName) {
        heroFirstName.textContent = nameParts[0] || "Priyanshu";
        heroLastName.textContent = nameParts.slice(1).join(' ') || "Karan";
    } else if (heroName) {
        heroName.textContent = fullName;
    }

    if (heroRole) heroRole.textContent = dev.headline || dev.role || "Computer Science Engineering Student";
    if (heroTagline) {
        heroTagline.textContent = dev.heroSummary || dev.heroContent || "Exploring technology, building practical solutions, and continuously developing my skills through hands-on experience.";
    }
    if (heroStatusText) heroStatusText.textContent = dev.currentStatus || "Learning by Building";
    if (heroMetaText) {
        heroMetaText.textContent = "B.Tech CSE (AI & ML) • KIIT";
    }

    // Render Interests with staggered reveal delays & data attributes
    if (heroInterests && dev.interests && Array.isArray(dev.interests) && dev.interests.length > 0) {
        heroInterests.innerHTML = dev.interests
            .map((interest, idx) => {
                const escaped = escapeHTML(interest);
                return `<span class="hero-interest-pill" style="--pill-delay: ${(idx * 0.12).toFixed(2)}s" data-interest="${escaped}">${escaped}</span>`;
            })
            .join('');
    }
}

/**
 * Render Key Statistics Counter Section (Computed Dynamically)
 */
function renderStats() {
    const container = document.getElementById('statsGrid');
    if (!container) return;

    const statsList = typeof portfolioData.getMetrics === 'function'
        ? portfolioData.getMetrics()
        : [
            { label: "VERIFIED PROJECTS", value: (portfolioData.projects || []).length, displayValue: String((portfolioData.projects || []).length) },
            { label: "LIVE DEPLOYMENTS", value: (portfolioData.projects || []).filter(p => p.liveUrl).length, displayValue: String((portfolioData.projects || []).filter(p => p.liveUrl).length) },
            { label: "CERTIFICATES", value: (portfolioData.certifications || []).length, displayValue: String((portfolioData.certifications || []).length) },
            { label: "COMPETITIONS", value: (portfolioData.hackathons || []).length, displayValue: String((portfolioData.hackathons || []).length) }
        ];

    container.innerHTML = statsList.map(s => `
        <div class="stat-col" data-target="${s.value}" ${s.suffix ? `data-suffix="${s.suffix}"` : ''} ${s.decimals ? `data-decimals="${s.decimals}"` : ''}>
            <div class="stat-number-box">
                <span class="stat-number" data-value="${s.value}">${s.displayValue}</span>
            </div>
            <span class="stat-label">${escapeHTML(s.label)}</span>
        </div>
    `).join('');
}

/**
 * Animate Statistics Counter Smoothly on Viewport Enter
 */
let statsAnimated = false;
function initStatsAnimation() {
    const statsSection = document.getElementById('stats');
    if (!statsSection) return;

    const statNumbers = statsSection.querySelectorAll('.stat-number');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
        statNumbers.forEach(el => {
            const val = el.getAttribute('data-value');
            if (val) el.textContent = val;
        });
        return;
    }

    if (typeof IntersectionObserver !== 'function') {
        return; // Fallback to initial display values
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                observer.disconnect();

                statNumbers.forEach(el => {
                    const target = parseFloat(el.getAttribute('data-value') || el.textContent) || 0;
                    const parentCol = el.closest('.stat-col');
                    const decimals = parentCol && parentCol.hasAttribute('data-decimals')
                        ? parseInt(parentCol.getAttribute('data-decimals'), 10)
                        : 0;
                    const suffix = parentCol && parentCol.hasAttribute('data-suffix')
                        ? parentCol.getAttribute('data-suffix')
                        : '';

                    const duration = 1400; // ms
                    const startTime = performance.now();

                    function update(now) {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease-out cubic curve: 1 - (1 - p)^3
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        const current = easeOut * target;
                        const formatted = (decimals > 0 ? current.toFixed(decimals) : Math.floor(current).toString()) + suffix;

                        el.textContent = formatted;

                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            el.textContent = (decimals > 0 ? target.toFixed(decimals) : target.toString()) + suffix;
                        }
                    }

                    requestAnimationFrame(update);
                });
            }
        });
    }, { threshold: 0.25 });

    observer.observe(statsSection);
}

/**
 * Dynamic Typewriter & Interactive Interest Reveal in Hero
 */
let heroRevealInitialized = false;
function initHeroReveal() {
    if (heroRevealInitialized) return;
    const wordElem = document.getElementById('heroDynamicWord');
    if (!wordElem) return;

    heroRevealInitialized = true;
    const dev = portfolioData.developer || {};
    const words = (dev.interests && Array.isArray(dev.interests) && dev.interests.length > 0)
        ? dev.interests
        : ["Programming", "Web Development", "Artificial Intelligence", "Emerging Technologies", "Cybersecurity"];

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function tick() {
        const currentWord = words[wordIdx];

        if (isDeleting) {
            wordElem.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 40;
        } else {
            wordElem.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 90;
        }

        // Highlight matching pill
        const pills = document.querySelectorAll('.hero-interest-pill');
        pills.forEach(pill => {
            if (pill.getAttribute('data-interest') === currentWord) {
                pill.classList.add('active-highlight');
            } else {
                pill.classList.remove('active-highlight');
            }
        });

        if (!isDeleting && charIdx === currentWord.length) {
            typingSpeed = 2200; // Pause when complete
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            typingSpeed = 400; // Pause before typing next
        }

        setTimeout(tick, typingSpeed);
    }

    tick();

    // Click on any pill to immediately jump to it
    document.addEventListener('click', (e) => {
        const pill = e.target.closest('.hero-interest-pill');
        if (pill) {
            const val = pill.getAttribute('data-interest');
            const foundIdx = words.indexOf(val);
            if (foundIdx !== -1) {
                wordIdx = foundIdx;
                charIdx = val.length;
                isDeleting = false;
                wordElem.textContent = val;
                const allPills = document.querySelectorAll('.hero-interest-pill');
                allPills.forEach(p => p.classList.toggle('active-highlight', p === pill));
            }
        }
    });
}

/**
 * Render About Section Details
 */
function renderAbout() {
    const profile = portfolioData.profile || {};
    const journeyContainer = document.getElementById('aboutJourneyContainer');
    if (!journeyContainer) return;

    const paragraphs = profile.aboutNarrative || [];
    if (paragraphs.length >= 3) {
        const quote = profile.quote || "I believe the best way to learn technology is to build with it, test assumptions, understand failures, and improve through iteration.";
        journeyContainer.innerHTML = `
            <p>${escapeHTML(paragraphs[0])}</p>
            <p>${escapeHTML(paragraphs[1])}</p>
            <div class="about-philosophy-box">
                "${escapeHTML(quote)}"
                <span class="about-philosophy-author">&mdash; Priyanshu Karan &bull; Learning Philosophy</span>
            </div>
            ${paragraphs.slice(2).map(p => `<p>${escapeHTML(p)}</p>`).join('')}
        `;
    }
}

/**
 * Render "Currently Exploring" list in About section
 */
function renderCurrentlyLearning() {
    const container = document.getElementById('currentlyLearningContainer');
    if (!container) return;

    const items = (portfolioData.skills && portfolioData.skills.currentlyLearning) || [];

    container.innerHTML = items.map(item => {
        const title = item.topic || item.title || (typeof item === 'string' ? item : 'Technical Focus');
        const desc = item.description || "Algorithmic thinking and hands-on system implementation.";
        return `
            <li class="exploring-item-box">
                <div class="exploring-item-top">
                    <span class="exploring-item-title">${escapeHTML(title)}</span>
                </div>
                <p class="exploring-item-desc">${escapeHTML(desc)}</p>
            </li>
        `;
    }).join('');
}

/**
 * Render Technical Expertise Section (Redesigned Developer Architecture)
 */
function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    const categories = (portfolioData.skills && portfolioData.skills.categories) || [];
    if (categories.length === 0) {
        container.innerHTML = `<div class="empty-state">No skills listed yet.</div>`;
        return;
    }

    const icons = window.SkillIcons || null;

    let cardsHtml = categories.map(cat => {
        const catIconHtml = icons ? icons.getCategoryIcon(cat.id) : '';
        const itemsHtml = (cat.items || []).map(item => {
            const skillIconHtml = icons ? icons.getSkillIcon(item.name) : '';
            return `
            <div class="exp-item-row">
                <span class="exp-item-icon" aria-hidden="true">${skillIconHtml}</span>
                <div class="exp-item-body">
                    <div class="exp-item-top">
                        <span class="exp-item-name">${escapeHTML(item.name)}</span>
                        <span class="exp-item-role">${escapeHTML(item.context || 'Used in projects')}</span>
                    </div>
                    ${item.note ? `<p class="skill-item-note">${escapeHTML(item.note)}</p>` : ''}
                </div>
            </div>`;
        }).join('');

        return `
            <div class="expertise-card expertise-card-r1 reveal revealed">
                <div class="exp-card-header">
                    <div class="exp-card-header-left">
                        ${catIconHtml ? `<span class="exp-card-icon-box" aria-hidden="true">${catIconHtml}</span>` : ''}
                        <h3 class="exp-card-title">${escapeHTML(cat.title)}</h3>
                    </div>
                    <span class="exp-card-badge">${(cat.items || []).length} Skills</span>
                </div>
                ${cat.level ? `<span class="skill-context-tag">${escapeHTML(cat.level)}</span>` : ''}
                <div class="exp-items-stack">
                    ${itemsHtml}
                </div>
            </div>
        `;
    }).join('');

    const exploringItems = (portfolioData.skills && portfolioData.skills.currentlyLearning) || [];
    if (exploringItems.length > 0) {
        const learningCatIcon = icons ? icons.getCategoryIcon('learning') : '';
        const exploringHtml = exploringItems.map((item, idx) => {
            const topicIcon = icons ? icons.getLearningIcon(idx) : '';
            return `
            <div class="exploring-mini-card">
                <div class="exploring-mini-top">
                    ${topicIcon ? `<span class="exploring-mini-icon" aria-hidden="true">${topicIcon}</span>` : ''}
                    <span class="exploring-mini-title">${escapeHTML(item.topic)}</span>
                </div>
                <p class="exploring-mini-desc">${escapeHTML(item.description || '')}</p>
            </div>`;
        }).join('');

        cardsHtml += `
            <div class="expertise-card expertise-card-r2 expertise-card-learning reveal revealed">
                <div class="exp-card-header">
                    <div class="exp-card-header-left">
                        ${learningCatIcon ? `<span class="exp-card-icon-box" aria-hidden="true">${learningCatIcon}</span>` : ''}
                        <h3 class="exp-card-title">Currently Learning</h3>
                    </div>
                    <span class="status-pulse-pill"><span class="status-pulse-dot" aria-hidden="true"></span>In Progress</span>
                </div>
                <p class="exp-card-desc">Core computer science and engineering domains under active study.</p>
                <div class="exp-items-3col">
                    ${exploringHtml}
                </div>
            </div>
        `;
    }

    container.innerHTML = cardsHtml;
}

/**
 * Render Selected Projects Section (Uniform Content-Driven Cards, Zero Void)
 */
function renderProjects(activeFilter = 'all', searchQuery = '') {
    const container = document.getElementById('projectsContainer');
    if (!container) return;

    const allProjects = portfolioData.projects || [];
    if (allProjects.length === 0) {
        container.innerHTML = `<div class="empty-state-box">No projects added yet.</div>`;
        return;
    }

    const q = (searchQuery || '').trim().toLowerCase();
    const filtered = allProjects.filter(project => {
        const matchesFilter = activeFilter === 'all' || (project.filterTags || []).includes(activeFilter);
        if (!matchesFilter) return false;
        if (!q) return true;
        const haystack = [
            project.title,
            project.name,
            project.category,
            project.shortDescription,
            project.competition,
            ...(project.technologies || [])
        ].join(' ').toLowerCase();
        return haystack.includes(q);
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-state-box">No projects match the selected filter or search query.</div>`;
        return;
    }

    const sorted = [...filtered].sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
    });

    container.innerHTML = sorted.map((project, index) => {
        let statusClass = project.statusType || 'completed';
        const techTagsHtml = (project.technologies || []).slice(0, 8)
            .map(tech => `<span class="tech-tag">${escapeHTML(tech)}</span>`)
            .join('');

        const featuredLabel = project.featured ? `<span class="project-featured-label">Featured Project</span>` : '';
        const taglineText = project.subtitle || '';
        const taglineHtml = taglineText ? `<div class="project-tagline">${escapeHTML(taglineText)}</div>` : '';
        const contextHtml = project.competition ? `<span class="project-context">${escapeHTML(project.competition)}</span>` : '';

        const overviewText = project.shortDescription || project.detailedDescription || '';
        const overviewHtml = overviewText ? `<p class="project-overview">${escapeHTML(overviewText)}</p>` : '';

        const problemSolutionText = project.problemStatement && project.solution
            ? `${project.problemStatement} ${project.solution}`
            : (project.solution || '');
        const problemSolutionHtml = problemSolutionText ? `
            <div class="project-solution-box">
                <div class="project-solution-header">
                    <span class="project-solution-tag">Problem &amp; Solution</span>
                </div>
                <p class="project-solution-text">${escapeHTML(problemSolutionText)}</p>
            </div>
        ` : '';

        const capabilitiesList = (project.features || project.highlights || []).slice(0, 4);
        const capabilitiesHtml = capabilitiesList.length > 0 ? `
            <div class="project-capabilities-box">
                <span class="project-capabilities-label">Key Capabilities</span>
                <ul class="project-capabilities-list">
                    ${capabilitiesList.map(cap => `<li><span class="cap-bullet">&bull;</span><span>${escapeHTML(cap)}</span></li>`).join('')}
                </ul>
            </div>
        ` : '';

        const roleHtml = project.role
            ? `<div class="project-role-callout"><strong>My Role:</strong> <span>${escapeHTML(project.role)}</span></div>`
            : '';

        const buttons = [];
        if (project.liveUrl && project.liveUrl.trim() !== '') {
            buttons.push(`
                <a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary" aria-label="Live Demo for ${escapeHTML(project.title)}">
                    <span>Live Demo</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
            `);
        }

        if (project.githubUrl && project.githubUrl.trim() !== '') {
            buttons.push(`
                <a href="${escapeHTML(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline" aria-label="GitHub Repository for ${escapeHTML(project.title)}">
                    <span>GitHub</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
            `);
        }

        if (project.detailUrl && project.detailUrl.trim() !== '') {
            buttons.push(`
                <a href="${escapeHTML(project.detailUrl)}" class="btn btn-sm btn-outline" aria-label="Case study for ${escapeHTML(project.title)}">
                    <span>Case Study</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                </a>
            `);
        }

        buttons.push(`
            <button type="button" class="btn btn-sm btn-outline project-details-btn" data-project-id="${escapeHTML(project.id || project.slug)}" data-project-index="${index}" data-project-title="${escapeHTML(project.title)}" aria-label="View details: ${escapeHTML(project.title)}">
                <span>View Details</span>
            </button>
        `);

        const actionsHtml = `<div class="project-footer">${buttons.join('')}</div>`;
        const cardClass = project.featured ? 'project-card project-card-featured reveal revealed' : 'project-card reveal revealed';

        const imageTargetUrl = project.liveUrl || project.detailUrl || project.githubUrl || '';
        const imageHtml = project.image ? `
            <div class="project-thumbnail">
                ${imageTargetUrl ? `<a href="${escapeHTML(imageTargetUrl)}" ${imageTargetUrl.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="Open ${escapeHTML(project.title)}">` : ''}
                <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.title)}" loading="lazy" width="640" height="360">
                ${imageTargetUrl ? `</a>` : ''}
            </div>
        ` : `
            <div class="project-thumbnail">
                <div class="project-placeholder-thumb">
                    <span class="project-placeholder-label">${escapeHTML(project.status)}</span>
                    <strong>${escapeHTML(project.name)}</strong>
                    <span style="font-size:0.8rem;">Architecture &amp; repository prototype</span>
                </div>
            </div>
        `;

        const attrHtml = project.attribution ? `
            <div class="project-attribution">
                <span>${escapeHTML(project.attribution.text)} (<a href="${escapeHTML(project.attribution.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.attribution.label)}</a>)</span>
            </div>
        ` : '';

        return `
            <article class="${cardClass}">
                ${featuredLabel}
                <div class="project-header">
                    <div class="project-header-left">
                        <span class="project-category">${escapeHTML(project.category || 'Software')}</span>
                        ${contextHtml}
                    </div>
                    <span class="project-status ${statusClass}">${escapeHTML(project.status)}</span>
                </div>
                ${imageHtml}
                <h3 class="project-title">${escapeHTML(project.title)}</h3>
                ${taglineHtml}
                ${overviewHtml}
                ${problemSolutionHtml}
                ${capabilitiesHtml}
                ${roleHtml}
                ${attrHtml}
                <div class="project-tech-stack">
                    ${techTagsHtml}
                </div>
                ${actionsHtml}
            </article>
        `;
    }).join('');
}

/**
 * Render Additional & Academic Work
 */
function renderAdditionalWork() {
    const container = document.getElementById('additionalWorkContainer');
    if (!container) return;
    const items = portfolioData.additionalWork || [];
    container.innerHTML = items.map(item => `
        <article class="additional-work-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="project-category">${escapeHTML(item.category)}</span>
                <span class="project-status development">${escapeHTML(item.status)}</span>
            </div>
            <h4 style="font-size:1rem;color:var(--text-primary);margin-top:4px;">${escapeHTML(item.name)}</h4>
            <p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.5;">${escapeHTML(item.description)}</p>
            <div class="project-tech-stack" style="margin-top:6px;">
                ${(item.technologies || []).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
            </div>
        </article>
    `).join('');
}

/**
 * Render Research & Engineering Explorations Section
 */
function renderResearch() {
    const container = document.getElementById('researchContainer');
    if (!container) return;
    const items = portfolioData.research || [];
    if (items.length === 0) return;

    container.innerHTML = items.map(item => `
        <article class="research-card reveal revealed">
            <span class="research-domain">${escapeHTML(item.domain)}</span>
            <h3 class="research-title">${escapeHTML(item.title)}</h3>
            <p class="research-block"><strong>Engineering Question:</strong> ${escapeHTML(item.question)}</p>
            <p class="research-block"><strong>Approach:</strong> ${escapeHTML(item.approach)}</p>
            <p class="research-block"><strong>Findings:</strong> ${escapeHTML(item.findings)}</p>
            <div class="research-limitation"><strong>Limitations:</strong> ${escapeHTML(item.limitations)}</div>
            <div class="project-tech-stack">
                ${(item.tools || []).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
            </div>
            <div class="research-footer">
                <span style="font-size:0.82rem;color:var(--text-muted);">Project: <strong>${escapeHTML(item.relatedProject)}</strong></span>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm btn-outline project-details-btn" data-project-id="${escapeHTML(item.relatedProjectId)}" aria-label="Inspect ${escapeHTML(item.relatedProject)}">Inspect Project</button>
                    ${item.link ? `<a href="${escapeHTML(item.link)}" ${item.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-sm btn-primary">Explore</a>` : ''}
                </div>
            </div>
        </article>
    `).join('');
}

/**
 * Render Certifications Section (All Verified Certificates with Search & Category Filter)
 */
function renderCertifications(activeCategory = 'all', searchQuery = '') {
    const container = document.getElementById('certificationsContainer');
    if (!container) return;

    const allCerts = portfolioData.certifications || [];
    if (allCerts.length === 0) {
        container.innerHTML = `<div class="empty-state-box">No certifications listed yet.</div>`;
        return;
    }

    const q = (searchQuery || '').trim().toLowerCase();
    const indexed = allCerts.map((cert, originalIndex) => ({ cert, originalIndex }));
    const filtered = indexed.filter(({ cert }) => {
        const matchesCat = activeCategory === 'all' || cert.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = [cert.name, cert.organization, cert.category, cert.type, cert.description].join(' ').toLowerCase();
        return haystack.includes(q);
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-state-box">No certificates match the selected category or search query.</div>`;
        return;
    }

    container.innerHTML = filtered.map(({ cert, originalIndex }) => {
        const index = originalIndex;
        // Build metadata rows (only render non-empty fields to avoid blank placeholders)
        const metaRows = [];

        if (cert.recipient && cert.recipient.trim() !== '') {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">Recipient:</span>
                    <span class="cert-meta-val">${escapeHTML(cert.recipient)}</span>
                </div>
            `);
        }

        if (cert.team && cert.team.trim() !== '') {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">Team:</span>
                    <span class="cert-meta-val">${escapeHTML(cert.team)}</span>
                </div>
            `);
        }

        if (cert.issueDate && cert.issueDate.trim() !== '') {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">Date:</span>
                    <span class="cert-meta-val">${cert.issueDate}</span>
                </div>
            `);
        }

        if (cert.startDate && cert.endDate) {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">Duration:</span>
                    <span class="cert-meta-val">${cert.startDate} – ${cert.endDate}</span>
                </div>
            `);
        }

        if (cert.expirationDate && cert.expirationDate.trim() !== '') {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">Expires:</span>
                    <span class="cert-meta-val">${cert.expirationDate}</span>
                </div>
            `);
        }

        if (cert.credentialId && cert.credentialId.trim() !== '') {
            const label = cert.idLabel || 'Credential ID';
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">${label}:</span>
                    <span class="cert-meta-val">${cert.credentialId}</span>
                </div>
            `);
        }

        if (cert.cpeCredits && cert.cpeCredits.trim() !== '') {
            metaRows.push(`
                <div class="cert-meta-row">
                    <span class="cert-meta-label">CPE Credits:</span>
                    <span class="cert-meta-val">${cert.cpeCredits}</span>
                </div>
            `);
        }

        const metaHtml = metaRows.length > 0 ? `
            <div class="cert-meta">
                ${metaRows.join('')}
            </div>
        ` : '';

        // Action button logic:
        // 1. "View Certificate": direct link opening the actual PDF or image in a new tab (target="_blank")
        // 2. "Preview": opens the interactive modal viewer
        // 3. "Download": downloads the actual certificate file directly
        // 4. "Verify Credential": opens the verified external credential link if available (e.g. OPSWAT)
        const actionBtns = [];

        if (cert.certificateFile && cert.certificateFile.trim() !== '') {
            const encodedFile = encodeURI(cert.certificateFile);
            actionBtns.push(`
                <a href="${encodedFile}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm cert-view-link" aria-label="View certificate in new tab: ${escapeHTML(cert.name)}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    <span>View Certificate</span>
                </a>
            `);
            actionBtns.push(`
                <button class="btn btn-outline btn-sm cert-btn" data-cert-index="${index}" aria-label="Preview certificate: ${escapeHTML(cert.name)}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    <span>Preview</span>
                </button>
            `);
            actionBtns.push(`
                <a href="${encodedFile}" download class="btn btn-outline btn-sm cert-download-link" aria-label="Download certificate: ${escapeHTML(cert.name)}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    <span>Download</span>
                </a>
            `);
        }

        if (cert.credentialUrl && cert.credentialUrl.trim() !== '') {
            actionBtns.push(`
                <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm cert-verify-btn" aria-label="Verify credential: ${escapeHTML(cert.name)}">
                    <span>Verify</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
            `);
        }

        if (!cert.certificateFile || cert.certificateFile.trim() === '') {
            if (!cert.credentialUrl) {
                actionBtns.push(`
                    <span class="cert-unavailable-badge">Certificate file unavailable</span>
                `);
            }
        }

        return `
            <div class="cert-card reveal revealed">
                <div>
                    <div class="cert-header">
                        ${cert.type ? `<span class="cert-type-tag">${cert.type}</span>` : '<span></span>'}
                        <div class="cert-badge-icon" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                        </div>
                    </div>
                    <div class="cert-content">
                        ${cert.organization ? `<span class="cert-issuer">${cert.organization}</span>` : ''}
                        <h3 class="cert-title">${cert.name}</h3>
                        <p class="cert-desc">${cert.description}</p>
                        ${metaHtml}
                    </div>
                </div>
                <div class="cert-action">
                    ${actionBtns.join('')}
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render Education Section (Step 4D Verified Education Integration)
 */
function renderEducation() {
    const container = document.getElementById('educationContainer');
    if (!container) return;

    if (!portfolioData.education || portfolioData.education.length === 0) {
        container.innerHTML = `<div class="empty-state">No education records added yet.</div>`;
        return;
    }

    container.innerHTML = portfolioData.education.map(edu => {
        // Higher Education (B.Tech)
        if (edu.degree || edu.level === 'B.Tech') {
            const isCurrent = edu.status === "Currently Pursuing";
            const featuredClass = isCurrent ? ' featured' : '';
            const currentItemClass = isCurrent ? ' current' : '';

            // Format degree heading e.g. "Bachelor of Technology (B.Tech)"
            const degreeHeading = (edu.degree && edu.level && !edu.degree.includes(edu.level))
                ? `${edu.degree} (${edu.level})`
                : (edu.degree || edu.level);

            // Duration: "2025 – 2029"
            const duration = (edu.startYear && edu.expectedGraduation)
                ? `${edu.startYear} – ${edu.expectedGraduation}`
                : (edu.period || '');

            // Status: "4th Semester • Currently Pursuing"
            const statusText = [edu.academicYear, edu.status].filter(Boolean).join(' • ');

            // Coursework Subsection: rendered only when active current coursework is enabled
            const courseworkHtml = (edu.showCurrentCoursework !== false && edu.coursework && edu.coursework.length > 0)
                ? `
                    <div class="edu-coursework-section">
                        <h4 class="edu-coursework-title">Current Coursework</h4>
                        <div class="edu-coursework-grid">
                            ${edu.coursework.map(subject => `<span class="edu-coursework-tag">${subject}</span>`).join('')}
                        </div>
                    </div>
                `
                : '';

            return `
                <div class="timeline-item${currentItemClass} reveal">
                    <div class="timeline-dot" aria-hidden="true"></div>
                    <div class="education-card${featuredClass}">
                        <div class="edu-header">
                            <div>
                                <span class="edu-level-badge">${edu.level}</span>
                                <h3 class="edu-degree">${degreeHeading}</h3>
                                ${edu.field ? `<p class="edu-field">${edu.field}</p>` : ''}
                                ${edu.specialization ? `<p class="edu-specialization">Specialization: <span>${edu.specialization}</span></p>` : ''}
                                <p class="edu-school">${edu.institution || ''}</p>
                            </div>
                            ${duration ? `<span class="edu-period">${duration}</span>` : ''}
                        </div>

                        ${statusText ? `
                            <div class="edu-badges-row">
                                <span class="edu-status-badge">${statusText}</span>
                            </div>
                        ` : ''}

                        ${edu.details ? `<p class="edu-details">${edu.details}</p>` : ''}

                        ${courseworkHtml}
                    </div>
                </div>
            `;
        } else {
            // Secondary / Senior Secondary Education (Class 12, Class 10)
            return `
                <div class="timeline-item reveal">
                    <div class="timeline-dot" aria-hidden="true"></div>
                    <div class="education-card">
                        <div class="edu-header">
                            <div>
                                <span class="edu-level-badge">${edu.level}</span>
                                <h3 class="edu-school-name">${edu.school}</h3>
                                <div class="edu-school-meta">
                                    <span>Board: <strong>${edu.board}</strong></span>
                                    <span class="edu-meta-sep">•</span>
                                    <span>Location: <strong>${edu.location}</strong></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }).join('');
}

/**
 * Render Achievements Section (Step 4F Scalable Integration)
 */
function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;

    const list = portfolioData.hackathons || portfolioData.achievements || [];
    if (list.length === 0) {
        container.innerHTML = `<div class="empty-state-box">No competition records added yet.</div>`;
        return;
    }

    container.innerHTML = list.map(ach => {
        const statusType = ach.statusType || 'completed';
        const organizerBadge = ach.organizer ? `<span class="achievement-badge">${escapeHTML(ach.organizer)}</span>` : '';
        const statusBadge = ach.status ? `<span class="achievement-status-badge ${escapeHTML(statusType)}">${escapeHTML(ach.status)}</span>` : '';
        const dateBadge = ach.date ? `<span class="achievement-year-badge">${escapeHTML(ach.date)}</span>` : '';
        const venueBadge = ach.venue ? `<span class="achievement-venue-badge">Venue: ${escapeHTML(ach.venue)}</span>` : '';
        const isLeaderRole = ach.role && /team leader/i.test(ach.role);
        const roleBadge = ach.role
            ? `<span class="achievement-role-badge${isLeaderRole ? ' achievement-role-badge--leader' : ''}">Role: ${escapeHTML(ach.role)}</span>`
            : '';

        const subtitleHtml = ach.project
            ? `<h4 class="achievement-subtitle">Project: <span>${escapeHTML(ach.project)}</span></h4>`
            : '';

        const tagsHtml = ach.tags && ach.tags.length > 0
            ? `<div class="achievement-tags" aria-label="Key areas">${ach.tags.map(t => `<span class="achievement-tag">${escapeHTML(t)}</span>`).join('')}</div>`
            : '';

        const actionHtml = ach.link
            ? `<div class="achievement-actions"><a href="${escapeHTML(ach.link)}" ${ach.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-sm btn-outline"><span>View Evidence</span></a></div>`
            : '';

        const cardClasses = ach.milestone
            ? 'achievement-card achievement-card--milestone reveal revealed'
            : 'achievement-card reveal revealed';

        return `
            <div class="${cardClasses}">
                <div class="achievement-content">
                    <div class="achievement-badges-row">
                        ${organizerBadge}
                        ${statusBadge}
                        ${venueBadge}
                        ${dateBadge}
                        ${roleBadge}
                    </div>
                    <h3 class="achievement-title">${escapeHTML(ach.title)}</h3>
                    ${subtitleHtml}
                    <p class="achievement-desc">${escapeHTML(ach.description)}</p>
                    ${tagsHtml}
                    ${actionHtml}
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Helper to escape HTML characters safely
 */
function escapeHTML(str) {
    if (typeof str !== 'string') return str;
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Fully Functional Contact Form Submission Handler (Vercel Serverless / Resend Integration)
 */
async function handleContactSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const gotchaInput = document.getElementById('contactGotcha');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const feedbackBox = document.getElementById('contactFeedback');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Prevent duplicate submissions if already pending
    if (submitBtn && submitBtn.disabled) {
        return;
    }

    // Reset previous feedback and field errors
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (input) input.classList.remove('input-error');
    });
    [nameError, emailError, subjectError, messageError].forEach(err => {
        if (err) {
            err.textContent = '';
            err.classList.remove('visible');
        }
    });
    if (feedbackBox) {
        feedbackBox.className = 'form-feedback';
        feedbackBox.innerHTML = '';
    }

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const subject = subjectInput ? subjectInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';
    const _gotcha = gotchaInput ? gotchaInput.value.trim() : '';

    let isValid = true;
    let firstInvalidInput = null;

    // Validate Name
    if (!name) {
        isValid = false;
        if (nameError) {
            nameError.textContent = 'Please enter your name.';
            nameError.classList.add('visible');
        }
        if (nameInput) nameInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = nameInput;
    } else if (name.length < 2) {
        isValid = false;
        if (nameError) {
            nameError.textContent = 'Name must be at least 2 characters long.';
            nameError.classList.add('visible');
        }
        if (nameInput) nameInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = nameInput;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        isValid = false;
        if (emailError) {
            emailError.textContent = 'Please enter your email address.';
            emailError.classList.add('visible');
        }
        if (emailInput) emailInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = emailInput;
    } else if (!emailPattern.test(email)) {
        isValid = false;
        if (emailError) {
            emailError.textContent = 'Please enter a valid email address (e.g. name@example.com).';
            emailError.classList.add('visible');
        }
        if (emailInput) emailInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = emailInput;
    }

    // Validate Subject
    if (!subject) {
        isValid = false;
        if (subjectError) {
            subjectError.textContent = 'Please enter a subject.';
            subjectError.classList.add('visible');
        }
        if (subjectInput) subjectInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = subjectInput;
    } else if (subject.length < 2) {
        isValid = false;
        if (subjectError) {
            subjectError.textContent = 'Subject must be at least 2 characters long.';
            subjectError.classList.add('visible');
        }
        if (subjectInput) subjectInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = subjectInput;
    }

    // Validate Message
    if (!message) {
        isValid = false;
        if (messageError) {
            messageError.textContent = 'Please write your message.';
            messageError.classList.add('visible');
        }
        if (messageInput) messageInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = messageInput;
    } else if (message.length < 5) {
        isValid = false;
        if (messageError) {
            messageError.textContent = 'Message must be at least 5 characters long.';
            messageError.classList.add('visible');
        }
        if (messageInput) messageInput.classList.add('input-error');
        if (!firstInvalidInput) firstInvalidInput = messageInput;
    }

    if (!isValid) {
        if (firstInvalidInput) firstInvalidInput.focus();
        if (feedbackBox) {
            feedbackBox.className = 'form-feedback error visible';
            feedbackBox.innerHTML = '<strong>Please correct the highlighted fields above before submitting.</strong>';
        }
        return;
    }

    // Enter loading state & prevent duplicate submissions
    const originalBtnContent = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span class="spinner" aria-hidden="true"></span>
            <span>Sending Message...</span>
        `;
    }
    if (feedbackBox) {
        feedbackBox.className = 'form-feedback info visible';
        feedbackBox.innerHTML = '<span>Delivering your message to Priyanshu, please wait...</span>';
    }

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                subject,
                message,
                _gotcha
            })
        });

        let data = {};
        try {
            data = await response.json();
        } catch (e) {
            data = {};
        }

        if (response.ok && data.success) {
            // Form delivery confirmed by server!
            const form = document.getElementById('contactForm');
            if (form) form.reset();

            if (feedbackBox) {
                feedbackBox.className = 'form-feedback success visible';
                feedbackBox.innerHTML = `
                    <strong>Message Sent Successfully!</strong>
                    <p style="margin-top: 6px;">Thank you, ${escapeHTML(name)}. Your message has been delivered directly to my inbox. I will reply to you at <strong>${escapeHTML(email)}</strong> soon.</p>
                `;
            }
        } else {
            // Delivery failed or service unconfigured: PRESERVE user input in form fields
            const errorMsg = (data && data.error) || 'Failed to send message. Please try again.';
            if (feedbackBox) {
                feedbackBox.className = 'form-feedback error visible';
                feedbackBox.innerHTML = `
                    <strong>Delivery Issue</strong>
                    <p style="margin-top: 6px;">${escapeHTML(errorMsg)}</p>
                    <p style="margin-top: 6px; font-size: 0.85rem; color: var(--text-secondary);">Your entered information has been preserved. Please try again shortly or connect via <a href="${escapeHTML(portfolioData.socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">LinkedIn</a>.</p>
                `;
            }
        }
    } catch (err) {
        // Network or offline error: PRESERVE user input
        if (feedbackBox) {
            feedbackBox.className = 'form-feedback error visible';
            feedbackBox.innerHTML = `
                <strong>Network Error</strong>
                <p style="margin-top: 6px;">Unable to reach the server. Please check your internet connection or connect via <a href="${escapeHTML(portfolioData.socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">LinkedIn</a>.</p>
            `;
        }
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }
    }
}

/**
 * Render Contact Section and Footer Links (Step 4E Complete Integration)
 */
function renderSocialAndContact() {
    const contactContainer = document.getElementById('contactContainer');
    const footerContainer = document.getElementById('footerLinksContainer');
    const { contact, resume } = portfolioData;

    if (contactContainer && contact) {
        const resumePath = resume.path || resume.file || "assets/resume/Priyanshu_Karan_Resume.pdf";
        const isResumeAvailable = Boolean(resume.available && resumePath);

        contactContainer.innerHTML = `
            <!-- Left Column: Contact Info, Social Links, Resume -->
            <div class="contact-info-panel reveal">
                <!-- Direct Contact Information -->
                <div class="contact-card-box">
                    <div class="contact-card-header">
                        <div class="contact-card-icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <h3 class="contact-card-title">Contact Information</h3>
                    </div>
                    <div class="contact-item-list">
                        <!-- Portfolio -->
                        <div class="contact-item">
                            <div class="contact-item-icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                            </div>
                            <div class="contact-item-body">
                                <span class="contact-item-label">Portfolio</span>
                                <a href="${escapeHTML(contact.portfolio || portfolioData.socialLinks.portfolio)}" target="_blank" rel="noopener noreferrer" class="contact-item-val contact-item-link">portfolio-beta-eight-18.vercel.app</a>
                            </div>
                        </div>

                        <!-- Location -->
                        <div class="contact-item">
                            <div class="contact-item-icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            </div>
                            <div class="contact-item-body">
                                <span class="contact-item-label">Location</span>
                                <span class="contact-item-val">${escapeHTML(contact.location)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Social Profiles -->
                <div class="contact-card-box">
                    <div class="contact-card-header">
                        <div class="contact-card-icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                        </div>
                        <h3 class="contact-card-title">Social Profiles</h3>
                    </div>
                    <div class="contact-social-grid">
                        <a href="${contact.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-social-btn" aria-label="Visit Priyanshu Karan's LinkedIn profile">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            <span>LinkedIn</span>
                        </a>
                        <a href="${contact.github}" target="_blank" rel="noopener noreferrer" class="contact-social-btn" aria-label="Visit Priyanshu Karan's GitHub profile">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            <span>GitHub</span>
                        </a>
                    </div>
                </div>

                <!-- Resume Card -->
                <div class="contact-resume-card">
                    <div class="contact-resume-info">
                        <div class="contact-card-icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        </div>
                        <div class="contact-resume-meta">
                            <h4>Resume</h4>
                            <p>View &amp; Print Ready</p>
                        </div>
                    </div>
                    <a href="#resume" class="btn btn-sm btn-outline" aria-label="View professional resume section"><span>View Resume</span></a>
                </div>
            </div>

            <!-- Right Column: Professional Contact Form -->
            <div class="contact-form-panel reveal">
                <h3 class="form-title">Send a Message</h3>
                <p class="form-subtitle">Have a question or want to collaborate? Fill in the details below.</p>
                
                <form id="contactForm" class="contact-form" novalidate>
                    <!-- Honeypot spam trap -->
                    <div style="display:none;" aria-hidden="true">
                        <label for="contactGotcha">Leave this field blank</label>
                        <input type="text" id="contactGotcha" name="_gotcha" tabindex="-1" autocomplete="off">
                    </div>

                    <div class="form-group">
                        <label for="contactName" class="form-label">Your Name <span class="req" aria-hidden="true">*</span></label>
                        <input type="text" id="contactName" name="name" class="form-input" placeholder="Your Name" required autocomplete="name">
                        <span class="field-error" id="nameError"></span>
                    </div>

                    <div class="form-group">
                        <label for="contactEmail" class="form-label">Your Email <span class="req" aria-hidden="true">*</span></label>
                        <input type="email" id="contactEmail" name="email" class="form-input" placeholder="your@email.com" required autocomplete="email">
                        <span class="field-error" id="emailError"></span>
                    </div>

                    <div class="form-group">
                        <label for="contactSubject" class="form-label">Subject <span class="req" aria-hidden="true">*</span></label>
                        <input type="text" id="contactSubject" name="subject" class="form-input" placeholder="Subject" required>
                        <span class="field-error" id="subjectError"></span>
                    </div>

                    <div class="form-group">
                        <label for="contactMessage" class="form-label">Your Message <span class="req" aria-hidden="true">*</span></label>
                        <textarea id="contactMessage" name="message" class="form-textarea" rows="5" placeholder="Write your message here..." required></textarea>
                        <span class="field-error" id="messageError"></span>
                    </div>

                    <button type="submit" id="contactSubmitBtn" class="btn btn-primary form-submit-btn">
                        <span>Send Message</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>

                    <div id="contactFeedback" class="form-feedback" aria-live="polite"></div>
                </form>
            </div>
        `;

        // Bind form submission event listener
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactSubmit);
        }
    }

    // Footer Links (using centralized contact data, no exposed private email)
    if (footerContainer && contact) {
        footerContainer.innerHTML = `
            <a href="${escapeHTML(contact.linkedin)}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
            <span class="footer-sep">&bull;</span>
            <a href="${escapeHTML(contact.github)}" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub</a>
            <span class="footer-sep">&bull;</span>
            <a href="#contact" class="footer-link">Contact Form</a>
        `;
    }
}

/**
 * Render Professional Resume Section (Step 4H Professional Resume Integration)
 */
function renderResume() {
    const container = document.getElementById('resumeContainer');
    if (!container) return;

    const { profile, contact, resume, education, skills, projects, certifications, hackathons } = portfolioData;
    const person = profile || { name: "Priyanshu Karan" };

    const btech = education && education[0] ? education[0] : null;
    const class12 = education && education[1] ? education[1] : null;
    const class10 = education && education[2] ? education[2] : null;
    const courseworkList = (btech && btech.coursework) || [];

    // Selected engineering projects with strongest evidence (avoid overcrowding)
    const resumeProjects = (projects || []).filter(p => p.featured || p.id === 'clickbait').slice(0, 6);
    const projectsHtml = resumeProjects.map(proj => {
        const bullets = (proj.highlights || proj.features || []).slice(0, 2);
        const bulletsList = bullets.length > 0
            ? `<ul class="resume-item-bullets">${bullets.map(b => `<li>${escapeHTML(b)}</li>`).join('')}</ul>`
            : '';
        const techList = proj.technologies && proj.technologies.length > 0
            ? `<div class="resume-tech-line"><strong>Technologies:</strong> ${escapeHTML(proj.technologies.join(', '))}</div>`
            : '';

        return `
            <div class="resume-entry">
                <div class="resume-entry-header">
                    <div>
                        <h4 class="resume-entry-title">${escapeHTML(proj.title)}</h4>
                        <span class="resume-entry-subtitle">${escapeHTML(proj.role || proj.category || '')}</span>
                    </div>
                    <span class="resume-entry-date">${escapeHTML(proj.status || '')}</span>
                </div>
                <p class="resume-entry-desc">${escapeHTML(proj.shortDescription || '')}</p>
                ${bulletsList}
                ${techList}
            </div>
        `;
    }).join('');

    const certsHtml = (certifications || []).map(cert => `
        <div class="resume-cert-item">
            <div class="resume-cert-main">
                <span class="resume-cert-name">${escapeHTML(cert.name)}</span>
                ${cert.organization ? `<span class="resume-cert-issuer">&mdash; ${escapeHTML(cert.organization)}</span>` : ''}
                <span class="resume-cert-type">(${escapeHTML(cert.type || 'Certification')})</span>
            </div>
            <span class="resume-cert-date">${escapeHTML(cert.issueDate || 'Verified')}</span>
        </div>
    `).join('');

    // Only include completed/submitted/prototype hackathons (never mark upcoming as completed achievements)
    const resumeHackathons = (hackathons || []).filter(h => h.statusType !== 'upcoming');
    const achHtml = resumeHackathons.map(ach => {
        const subParts = [];
        if (ach.project) subParts.push(`Project: ${escapeHTML(ach.project)}`);
        if (ach.venue) subParts.push(`Venue: ${escapeHTML(ach.venue)}`);
        if (ach.status) subParts.push(escapeHTML(ach.status));
        return `
        <div class="resume-entry">
            <div class="resume-entry-header">
                <div>
                    <h4 class="resume-entry-title">${escapeHTML(ach.title)}</h4>
                    <span class="resume-entry-subtitle">${subParts.join(' &bull; ')}</span>
                </div>
                <span class="resume-entry-date">${escapeHTML(ach.date || '')}</span>
            </div>
            <p class="resume-entry-desc">${escapeHTML(ach.description)}</p>
        </div>
    `;
    }).join('');

    const skillRowsHtml = ((skills && skills.categories) || []).map(cat => `
        <div class="resume-skill-row">
            <span class="resume-skill-key">${escapeHTML(cat.title)}:</span>
            <span class="resume-skill-value">${escapeHTML((cat.items || []).map(i => i.name).join(', '))}</span>
        </div>
    `).join('');

    container.innerHTML = `
        <article class="resume-document">
            <!-- Header (No private email exposed client-side) -->
            <header class="resume-header">
                <h3 class="resume-name">${escapeHTML(person.name)}</h3>
                <p class="resume-headline">${escapeHTML(resume.headline || 'Computer Science Engineering Student (AI & ML)')}</p>
                <div class="resume-contact-row">
                    <span>${escapeHTML(contact.location)}</span>
                    <span class="resume-dot">&bull;</span>
                    <span>Portfolio: <a href="${escapeHTML(contact.portfolio)}" target="_blank" rel="noopener noreferrer">portfolio-beta-eight-18.vercel.app</a></span>
                </div>
                <div class="resume-links-row">
                    <span>LinkedIn: <a href="${escapeHTML(contact.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHTML(contact.linkedin.replace('https://www.', ''))}</a></span>
                    <span class="resume-dot">&bull;</span>
                    <span>GitHub: <a href="${escapeHTML(contact.github)}" target="_blank" rel="noopener noreferrer">${escapeHTML(contact.github.replace('https://', ''))}</a></span>
                </div>
            </header>

            <!-- Professional Summary -->
            <section class="resume-block">
                <h4 class="resume-block-title">Summary</h4>
                <p class="resume-text">${escapeHTML(resume.summary)}</p>
            </section>

            <!-- Education -->
            <section class="resume-block">
                <h4 class="resume-block-title">Education</h4>
                ${btech ? `
                    <div class="resume-entry">
                        <div class="resume-entry-header">
                            <div>
                                <h5 class="resume-entry-title">${escapeHTML(btech.degree)} (${escapeHTML(btech.level)}) in ${escapeHTML(btech.field)}</h5>
                                <span class="resume-entry-subtitle">${escapeHTML(btech.institution)} &bull; ${escapeHTML(btech.specialization)}</span>
                            </div>
                            <div class="resume-entry-right">
                                <span class="resume-highlight-badge">${escapeHTML([btech.academicYear, btech.status].filter(Boolean).join(' • '))}</span>
                            </div>
                        </div>
                    </div>
                ` : ''}

                <div class="resume-schooling-grid">
                    ${class12 ? `
                        <div class="resume-school-item">
                            <span class="resume-school-level">${escapeHTML(class12.level)} (Senior Secondary)</span>
                            <span class="resume-school-name">${escapeHTML(class12.school)}, ${escapeHTML(class12.location)}</span>
                            <span class="resume-school-board">Board: ${escapeHTML(class12.board)}</span>
                        </div>
                    ` : ''}
                    ${class10 ? `
                        <div class="resume-school-item">
                            <span class="resume-school-level">${escapeHTML(class10.level)} (Secondary)</span>
                            <span class="resume-school-name">${escapeHTML(class10.school)}, ${escapeHTML(class10.location)}</span>
                            <span class="resume-school-board">Board: ${escapeHTML(class10.board)}</span>
                        </div>
                    ` : ''}
                </div>
            </section>

            ${(btech && btech.showCurrentCoursework !== false && courseworkList.length > 0) ? `
            <!-- Current Coursework -->
            <section class="resume-block">
                <h4 class="resume-block-title">Current Coursework</h4>
                <p class="resume-text resume-coursework-line">${escapeHTML(courseworkList.join(', '))}</p>
            </section>
            ` : ''}

            <!-- Technical Skills -->
            <section class="resume-block">
                <h4 class="resume-block-title">Technical Skills</h4>
                <div class="resume-skills-table">
                    ${skillRowsHtml}
                </div>
            </section>

            <!-- Projects -->
            <section class="resume-block">
                <h4 class="resume-block-title">Projects</h4>
                ${projectsHtml}
            </section>

            <!-- Achievements & Activities -->
            <section class="resume-block">
                <h4 class="resume-block-title">Achievements &amp; Activities</h4>
                ${achHtml}
            </section>

            <!-- Certifications -->
            <section class="resume-block">
                <h4 class="resume-block-title">Certifications (${(certifications || []).length} Verified Credentials)</h4>
                <div class="resume-certs-list">
                    ${certsHtml}
                </div>
            </section>

            <!-- Languages -->
            <section class="resume-block">
                <h4 class="resume-block-title">Languages</h4>
                <p class="resume-text">${(resume.languages || ['English', 'Hindi']).join(', ')}</p>
            </section>
        </article>
    `;

    // Bind Download Resume and Print buttons
    const downloadBtn = document.getElementById('downloadResumeBtn');
    const printBtn = document.getElementById('printResumeBtn');

    const handleResumePrint = (e) => {
        if (e) e.preventDefault();
        // Ensure all reveal elements are fully visible before print preview opens
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
        const resumeEl = document.getElementById('resumeContainer');
        if (resumeEl) {
            resumeEl.classList.add('revealed');
        }
        window.print();
    };

    if (downloadBtn) {
        downloadBtn.onclick = (e) => {
            if (e) e.preventDefault();
            const resumePath = (portfolioData.resume && (portfolioData.resume.path || portfolioData.resume.file))
                || "assets/resume/Priyanshu_Karan_Resume.pdf";
            const downloadLink = document.createElement('a');
            downloadLink.href = resumePath;
            downloadLink.download = "Priyanshu_Karan_Resume.pdf";
            downloadLink.target = "_blank";
            if (typeof downloadLink.click === 'function') {
                if (document.body && document.body.appendChild) {
                    document.body.appendChild(downloadLink);
                }
                downloadLink.click();
                if (document.body && document.body.removeChild) {
                    document.body.removeChild(downloadLink);
                }
            } else {
                handleResumePrint(e);
            }
        };
    }
    if (printBtn) {
        printBtn.onclick = handleResumePrint;
    }
}

// Global beforeprint listener to ensure print preview always has complete visibility
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
});

/* ==========================================================================
   3. INTERACTIONS & EVENT LISTENERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // Step A: Render All Content Dynamically
    // ----------------------------------------------------------------------
    renderHero();
    renderStats();
    initStatsAnimation();
    initHeroReveal();
    renderAbout();
    renderCurrentlyLearning();
    renderSkills();
    renderProjects();
    renderAdditionalWork();
    renderResearch();
    renderCertifications();
    renderEducation();
    renderAchievements();
    renderSocialAndContact();
    renderResume();

    const footerYearEl = document.getElementById('footerYear');
    if (footerYearEl) {
        footerYearEl.textContent = String(new Date().getFullYear());
    }

    // Wire Project Filters & Search
    let activeProjectFilter = 'all';
    let projectSearchQuery = '';
    const projectFiltersEl = document.getElementById('projectFilters');
    const projectSearchEl = document.getElementById('projectSearchInput');
    if (projectFiltersEl) {
        projectFiltersEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            projectFiltersEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeProjectFilter = btn.getAttribute('data-filter') || 'all';
            renderProjects(activeProjectFilter, projectSearchQuery);
        });
    }
    if (projectSearchEl) {
        projectSearchEl.addEventListener('input', (e) => {
            projectSearchQuery = e.target.value || '';
            renderProjects(activeProjectFilter, projectSearchQuery);
        });
    }

    // Wire Certificate Filters & Search
    let activeCertFilter = 'all';
    let certSearchQuery = '';
    const certFiltersEl = document.getElementById('certFilters');
    const certSearchEl = document.getElementById('certSearchInput');
    if (certFiltersEl) {
        certFiltersEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            certFiltersEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCertFilter = btn.getAttribute('data-cert-filter') || 'all';
            renderCertifications(activeCertFilter, certSearchQuery);
        });
    }
    if (certSearchEl) {
        certSearchEl.addEventListener('input', (e) => {
            certSearchQuery = e.target.value || '';
            renderCertifications(activeCertFilter, certSearchQuery);
        });
    }

    // ----------------------------------------------------------------------
    // Step B: Navbar, Lenis Ultra-Smooth Scrolling & Micro-Interactions
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTop');

    // Mobile Menu Toggle
    const toggleMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    };

    const closeMenu = () => {
        if (!navMenu) return;
        navMenu.classList.remove('open');
        if (navToggle) {
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    };

    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }

    document.addEventListener('click', (event) => {
        if (navbar && !navbar.contains(event.target) && navMenu && navMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    // 1. Sticky Navbar Visual Treatment on Scroll (State-Guarded to Prevent DOM Churn)
    let isNavbarScrolled = false;
    const handleNavbarScroll = (scrollY = window.scrollY) => {
        if (!navbar) return;
        const shouldBeScrolled = scrollY > 20;
        if (shouldBeScrolled !== isNavbarScrolled) {
            isNavbarScrolled = shouldBeScrolled;
            navbar.classList.toggle('scrolled', shouldBeScrolled);
        }
    };

    // Pre-calculate maximum scrollable range for zero-layout-reflow progress calculation
    let maxScroll = 1;
    const updateMaxScroll = () => {
        maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    window.addEventListener('resize', updateMaxScroll, { passive: true });
    updateMaxScroll();

    // 2. Reading Progress Indicator Bar (Hardware-Accelerated transform scaleX)
    const updateScrollProgress = (scrollY = window.scrollY) => {
        if (!scrollProgressBar) return;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        scrollProgressBar.style.transform = `scaleX(${progress})`;
    };

    // 3. Floating Back to Top Button (State-Guarded)
    let isBackToTopVisible = false;
    const updateBackToTop = (scrollY = window.scrollY) => {
        if (!backToTopBtn) return;
        const shouldBeVisible = scrollY > 380;
        if (shouldBeVisible !== isBackToTopVisible) {
            isBackToTopVisible = shouldBeVisible;
            backToTopBtn.classList.toggle('visible', shouldBeVisible);
        }
    };

    // 4. Active Navigation Highlighting (Cached Section Scrollspy - Zero Layout Thrashing)
    let sectionBounds = [];
    const cacheSectionBounds = () => {
        updateMaxScroll();
        sectionBounds = Array.from(sections).map(section => {
            const rect = section.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            return {
                id: section.getAttribute('id'),
                top,
                bottom: top + (rect.height || section.offsetHeight)
            };
        });
    };
    cacheSectionBounds();
    window.addEventListener('resize', cacheSectionBounds, { passive: true });
    setTimeout(cacheSectionBounds, 400);
    setTimeout(cacheSectionBounds, 1200);

    let activeNavId = '';
    const highlightActiveNav = (scrollY = window.scrollY) => {
        const scrollPosition = scrollY + 140;
        const isBottom = window.innerHeight + scrollY >= maxScroll - 60;

        let targetId = '';
        if (isBottom) {
            targetId = 'contact';
        } else {
            for (let i = 0; i < sectionBounds.length; i++) {
                const s = sectionBounds[i];
                if (scrollPosition >= s.top && scrollPosition < s.bottom) {
                    targetId = s.id;
                    break;
                }
            }
        }

        if (targetId && targetId !== activeNavId) {
            activeNavId = targetId;
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${targetId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    };

    // Unified scroll tick dispatcher (Optimized for pure 60fps GPU compositor performance)
    const onScrollTick = (scrollY = window.scrollY) => {
        handleNavbarScroll(scrollY);
        updateScrollProgress(scrollY);
        updateBackToTop(scrollY);
        highlightActiveNav(scrollY);
    };

    // 5. Initialize Lenis Smooth Scrolling Engine
    let lenis = null;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && typeof window.Lenis !== 'undefined') {
        try {
            lenis = new window.Lenis({
                lerp: 0.055, // Silky exponential damping for a gentle, luxurious, ultra-smooth glide
                wheelMultiplier: 0.70, // ~30% slower scroll speed for comfortable, impressive content viewing
                touchMultiplier: 1.0, // 100% native gesture response on mobile touch
                smoothTouch: false, // Maintain native mobile touch momentum
                syncTouch: false,
                direction: 'vertical',
                gestureDirection: 'vertical',
                smooth: true,
                infinite: false
            });

            window.lenis = lenis;

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);

            lenis.on('scroll', (e) => {
                onScrollTick(e.scroll);
            });
        } catch (e) {
            console.warn('Lenis smooth scrolling fallback to native:', e);
            lenis = null;
        }
    }

    // Fallback standard scroll listener when Lenis is inactive
    if (!lenis) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    onScrollTick(window.scrollY);
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // Initial check
    onScrollTick(window.scrollY);

    // 6. Smooth Scrolling for Internal Links (Anchor Navigation)
    const scrollToTarget = (targetEl) => {
        if (!targetEl) return;
        targetEl.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
        const navbarHeight = navbar ? navbar.offsetHeight : 72;
        if (lenis) {
            lenis.scrollTo(targetEl, {
                offset: -navbarHeight - 16,
                duration: 1.6,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        } else {
            const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
            window.scrollTo({
                top: targetPos,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        }
    };

    // Back to top button action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            if (lenis) {
                lenis.scrollTo(0, {
                    duration: 1.6,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            } else {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    }

    // Global anchor click interception
    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href === '#main-content') return;

        const targetEl = document.querySelector(href);
        if (targetEl) {
            e.preventDefault();
            closeMenu();
            scrollToTarget(targetEl);
            if (history.pushState) {
                history.pushState(null, '', href);
            }
        }
    });

    // ----------------------------------------------------------------------
    // Step C: Certificate Viewer & Lightbox Modal
    // ----------------------------------------------------------------------
    const certModal = document.getElementById('certModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalCertName = document.getElementById('modalCertName');
    const modalCertIssuer = document.getElementById('modalCertIssuer');
    const modalCertType = document.getElementById('modalCertType');
    const modalCertViewer = document.getElementById('modalCertViewer');
    const modalCertExtra = document.getElementById('modalCertExtra');
    const modalFooter = document.getElementById('modalFooter');

    const closeModal = () => {
        if (!certModal) return;
        certModal.classList.remove('open');
        certModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (window.lenis) {
            window.lenis.start();
        }
        if (modalCertViewer) {
            modalCertViewer.innerHTML = '';
        }
    };

    const openModal = (certIndex) => {
        const cert = portfolioData.certifications[certIndex];
        if (!cert || !certModal) return;

        if (modalCertName) modalCertName.textContent = cert.name;
        if (modalCertIssuer) modalCertIssuer.textContent = cert.organization ? `Issued by: ${cert.organization}` : '';
        if (modalCertType) modalCertType.textContent = cert.type || 'Certification';

        // Render actual visual certificate preview (Image or PDF)
        if (modalCertViewer) {
            if (cert.certificateFile && cert.certificateFile.trim() !== '') {
                const isImage = /\.(png|jpe?g|webp)$/i.test(cert.certificateFile);
                const encodedFile = encodeURI(cert.certificateFile);
                if (isImage) {
                    modalCertViewer.innerHTML = `
                        <div class="modal-img-container">
                            <img src="${encodedFile}" alt="Official Certificate: ${escapeHTML(cert.name)} - ${escapeHTML(cert.organization || '')}" class="modal-cert-img" loading="eager" />
                        </div>
                    `;
                } else if (cert.previewImage) {
                    const encodedPreview = encodeURI(cert.previewImage);
                    modalCertViewer.innerHTML = `
                        <div class="modal-img-container">
                            <img src="${encodedPreview}" alt="Official Certificate: ${escapeHTML(cert.name)} - ${escapeHTML(cert.organization || '')}" class="modal-cert-img" loading="eager" />
                        </div>
                        <iframe src="${encodedFile}#toolbar=0" class="modal-cert-pdf" title="Official Certificate: ${escapeHTML(cert.name)}" style="display:none;" aria-hidden="true"></iframe>
                    `;
                } else {
                    const previewBtn = cert.previewImage ? `
                        <a href="${encodeURI(cert.previewImage)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs" aria-label="Open preview image in new tab">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                            <span>Preview Image</span>
                        </a>
                    ` : '';
                    modalCertViewer.innerHTML = `
                        <div class="modal-pdf-container">
                            <iframe src="${encodedFile}#toolbar=0" class="modal-cert-pdf" title="Official Certificate: ${escapeHTML(cert.name)}"></iframe>
                            <div class="modal-pdf-fallback-bar">
                                <span class="modal-pdf-fallback-text">Official document viewer</span>
                                <div class="modal-pdf-fallback-links">
                                    ${previewBtn}
                                    <a href="${encodedFile}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs" aria-label="Open PDF in new tab">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                        <span>Open in New Tab</span>
                                    </a>
                                    <a href="${encodedFile}" download class="btn btn-outline btn-xs" aria-label="Download PDF">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                        <span>Download</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    `;
                }
            } else {
                modalCertViewer.innerHTML = `
                    <div class="modal-notice">
                        <p>Certificate file unavailable.</p>
                    </div>
                `;
            }
        }

        // Build verified extra details list dynamically
        const extraRows = [];
        if (cert.recipient && cert.recipient.trim() !== '') {
            extraRows.push(`<div><strong>Recipient:</strong> <span>${escapeHTML(cert.recipient)}</span></div>`);
        }
        if (cert.team && cert.team.trim() !== '') {
            extraRows.push(`<div><strong>Team:</strong> <span>${escapeHTML(cert.team)}</span></div>`);
        }
        if (cert.issueDate && cert.issueDate.trim() !== '') {
            extraRows.push(`<div><strong>Issue Date:</strong> <span>${cert.issueDate}</span></div>`);
        }
        if (cert.startDate && cert.endDate) {
            extraRows.push(`<div><strong>Program Period:</strong> <span>${cert.startDate} – ${cert.endDate}</span></div>`);
        }
        if (cert.expirationDate && cert.expirationDate.trim() !== '') {
            extraRows.push(`<div><strong>Expiration Date:</strong> <span>${cert.expirationDate}</span></div>`);
        }
        if (cert.credentialId && cert.credentialId.trim() !== '') {
            const label = cert.idLabel || 'Credential ID';
            extraRows.push(`<div><strong>${label}:</strong> <span>${cert.credentialId}</span></div>`);
        }
        if (cert.cpeCredits && cert.cpeCredits.trim() !== '') {
            extraRows.push(`<div><strong>CPE Credits:</strong> <span>${cert.cpeCredits}</span></div>`);
        }
        if (cert.additionalInfo) {
            extraRows.push(`<div><strong>Coursework:</strong> <span>${cert.additionalInfo}</span></div>`);
        }

        if (modalCertExtra) {
            modalCertExtra.innerHTML = extraRows.join('');
        }

        // Render modal footer action buttons
        if (modalFooter) {
            const footerBtns = [];

            if (cert.certificateFile && cert.certificateFile.trim() !== '') {
                const isImage = /\.(png|jpe?g|webp)$/i.test(cert.certificateFile);
                const btnLabel = isImage ? 'Open Full Image' : 'Open Full PDF';
                const encodedFile = encodeURI(cert.certificateFile);
                footerBtns.push(`
                    <a href="${encodedFile}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="${btnLabel}: ${escapeHTML(cert.name)}">
                        <span>${btnLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                `);
                footerBtns.push(`
                    <a href="${encodedFile}" download class="btn btn-outline btn-sm" aria-label="Download Certificate: ${escapeHTML(cert.name)}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        <span>Download Certificate</span>
                    </a>
                `);
            }

            if (cert.previewImage && cert.previewImage.trim() !== '') {
                footerBtns.push(`
                    <a href="${encodeURI(cert.previewImage)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="View preview image: ${escapeHTML(cert.name)}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                        <span>Preview Image</span>
                    </a>
                `);
            }

            if (cert.credentialUrl && cert.credentialUrl.trim() !== '') {
                footerBtns.push(`
                    <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm cert-verify-btn" aria-label="Verify credential on ${escapeHTML(cert.organization || 'issuing body')}">
                        <span>Verify Credential</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                `);
            }

            footerBtns.push(`
                <button class="btn btn-secondary btn-sm" id="modalCloseBtn" aria-label="Close certificate viewer">Close</button>
            `);

            modalFooter.innerHTML = footerBtns.join('');

            const newCloseBtn = modalFooter.querySelector('#modalCloseBtn');
            if (newCloseBtn) {
                newCloseBtn.addEventListener('click', closeModal);
            }
        }

        certModal.classList.add('open');
        certModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (window.lenis) {
            window.lenis.stop();
        }
    };

    // Event delegation for dynamically rendered cert-btn buttons
    document.addEventListener('click', (event) => {
        const targetBtn = event.target.closest('.cert-btn');
        if (targetBtn) {
            const index = targetBtn.getAttribute('data-cert-index');
            if (index !== null) {
                openModal(parseInt(index, 10));
            }
        }
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && certModal && certModal.classList.contains('open')) {
            closeModal();
        }
    });

    // ----------------------------------------------------------------------
    // Step E: Project Details Modal (Final Verification)
    // ----------------------------------------------------------------------
    const projectModal = document.getElementById('projectModal');
    const projectModalOverlay = document.getElementById('projectModalOverlay');
    const projectModalClose = document.getElementById('projectModalClose');
    const projectModalCategory = document.getElementById('projectModalCategory');
    const projectModalTitle = document.getElementById('projectModalTitle');
    const projectModalBody = document.getElementById('projectModalBody');
    const projectModalFooter = document.getElementById('projectModalFooter');

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove('open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (window.lenis) {
            window.lenis.start();
        }
    };

    const openProjectModal = (target) => {
        if (!projectModal) return;

        const allProjects = portfolioData.projects || [];
        let project = null;
        if (typeof target === 'string') {
            project = allProjects.find(p => p.id === target || p.slug === target);
            if (!project && /^\d+$/.test(target.trim())) {
                project = allProjects[parseInt(target, 10)];
            }
            if (!project) {
                project = allProjects.find(p => (p.title || '').toLowerCase().includes(target.toLowerCase()));
            }
        } else if (typeof target === 'number') {
            project = allProjects[target];
        }
        if (!project) return;

        if (projectModalCategory) {
            projectModalCategory.textContent = project.category || 'Project';
        }
        if (projectModalTitle) {
            projectModalTitle.textContent = project.title;
        }

        if (projectModalBody) {
            const subtitleHtml = project.subtitle
                ? `<p class="project-modal-subtitle">${escapeHTML(project.subtitle)}</p>`
                : '';

            const statusClass = project.statusType || 'completed';

            const metaItems = [
                `<div class="project-modal-meta-item">
                    <span class="project-modal-meta-label">Status</span>
                    <span class="project-modal-meta-value"><span class="project-status ${statusClass}">${escapeHTML(project.status)}</span></span>
                </div>`
            ];

            if (project.competition) {
                metaItems.push(`
                    <div class="project-modal-meta-item">
                        <span class="project-modal-meta-label">Context</span>
                        <span class="project-modal-meta-value">${escapeHTML(project.competition)}</span>
                    </div>
                `);
            }

            if (project.role) {
                metaItems.push(`
                    <div class="project-modal-meta-item">
                        <span class="project-modal-meta-label">My Role</span>
                        <span class="project-modal-meta-value">${escapeHTML(project.role)}</span>
                    </div>
                `);
            }

            const imageBannerHtml = project.image ? `
                <div class="project-modal-image-banner" style="margin-bottom: 20px; border-radius: var(--radius-sm); overflow: hidden; border: 1px solid var(--border-subtle); aspect-ratio: 16 / 9; max-height: 260px; background: rgba(0,0,0,0.3);">
                    <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.title)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" loading="lazy">
                </div>
            ` : '';

            const overviewHtml = `
                ${imageBannerHtml}
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Project Overview</h4>
                    <p>${escapeHTML(project.detailedDescription || project.shortDescription)}</p>
                </div>
            `;

            const problemSolutionModalHtml = (project.problemStatement || project.solution) ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Problem &amp; Solution</h4>
                    ${project.problemStatement ? `<p><strong>Problem:</strong> ${escapeHTML(project.problemStatement)}</p>` : ''}
                    ${project.solution ? `<p style="margin-top:6px;"><strong>Solution:</strong> ${escapeHTML(project.solution)}</p>` : ''}
                </div>
            ` : '';

            const archHtml = project.architecture ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Technical Architecture</h4>
                    <p>${escapeHTML(project.architecture)}</p>
                </div>
            ` : '';

            const keyFeaturesHtml = (project.features && project.features.length > 0) ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Key Features</h4>
                    <ul class="project-modal-list">
                        ${project.features.map(feat => `<li>${escapeHTML(feat)}</li>`).join('')}
                    </ul>
                </div>
            ` : '';

            const decisionsHtml = (project.engineeringDecisions || project.challenges || project.limitations) ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Engineering Decisions &amp; Limitations</h4>
                    ${project.engineeringDecisions ? `<p><strong>Decision:</strong> ${escapeHTML(project.engineeringDecisions)}</p>` : ''}
                    ${project.challenges ? `<p style="margin-top:6px;"><strong>Challenges:</strong> ${escapeHTML(project.challenges)}</p>` : ''}
                    ${project.limitations ? `<p style="margin-top:6px;color:var(--text-muted);"><strong>Limitations:</strong> ${escapeHTML(project.limitations)}</p>` : ''}
                </div>
            ` : '';

            const metricsHtml = (project.metrics && project.metrics.length > 0) ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Verified Metrics &amp; Scope</h4>
                    <ul class="project-modal-list">
                        ${project.metrics.map(m => `<li>${escapeHTML(m)}</li>`).join('')}
                    </ul>
                </div>
            ` : '';

            const techHtml = project.technologies && project.technologies.length > 0 ? `
                <div class="project-modal-section">
                    <h4 class="project-modal-section-title">Technology Stack</h4>
                    <div class="project-modal-tech-stack">
                        ${project.technologies.map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
                    </div>
                </div>
            ` : '';

            projectModalBody.innerHTML = `
                <div class="project-modal-body">
                    ${subtitleHtml}
                    <div class="project-modal-section">
                        <div class="project-modal-meta-grid">
                            ${metaItems.join('')}
                        </div>
                    </div>
                    ${overviewHtml}
                    ${problemSolutionModalHtml}
                    ${archHtml}
                    ${keyFeaturesHtml}
                    ${metricsHtml}
                    ${decisionsHtml}
                    ${techHtml}
                </div>
            `;
        }

        if (projectModalFooter) {
            const footerBtns = [];

            if (project.detailUrl && project.detailUrl.trim() !== '') {
                const detailModalLabel = project.detailButtonText ? `View Full Project` : 'View Case Study';
                footerBtns.push(`
                    <a href="${project.detailUrl}" class="btn btn-primary btn-sm" aria-label="${detailModalLabel} for ${escapeHTML(project.title)}">
                        <span>${detailModalLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                    </a>
                `);
            }

            if (project.liveUrl && project.liveUrl.trim() !== '') {
                const liveModalLabel = project.liveButtonText || 'Live Demo';
                footerBtns.push(`
                    <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="${liveModalLabel} for ${escapeHTML(project.title)}">
                        <span>${liveModalLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                `);
            }

            if (project.githubUrl && project.githubUrl.trim() !== '') {
                const githubModalLabel = project.githubButtonText || 'GitHub Repository';
                footerBtns.push(`
                    <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="${githubModalLabel} for ${escapeHTML(project.title)}">
                        <span>${githubModalLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                `);
            }

            if (project.presentationUrl && project.presentationUrl.trim() !== '') {
                const presModalLabel = project.presentationButtonText || 'View Research Presentation';
                footerBtns.push(`
                    <a href="${project.presentationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="${presModalLabel} for ${escapeHTML(project.title)}">
                        <span>${presModalLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                `);
            }

            footerBtns.push(`
                <button class="btn btn-secondary btn-sm" id="projectModalCloseBtn" aria-label="Close project details">Close</button>
            `);

            projectModalFooter.innerHTML = footerBtns.join('');

            const newCloseBtn = projectModalFooter.querySelector('#projectModalCloseBtn');
            if (newCloseBtn) {
                newCloseBtn.addEventListener('click', closeProjectModal);
            }
        }

        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (window.lenis) {
            window.lenis.stop();
        }
    };

    // Event delegation for project-details-btn
    document.addEventListener('click', (event) => {
        const targetBtn = event.target.closest('.project-details-btn');
        if (targetBtn) {
            const id = targetBtn.getAttribute('data-project-id');
            const title = targetBtn.getAttribute('data-project-title');
            const index = targetBtn.getAttribute('data-project-index');
            if (id) {
                openProjectModal(id);
            } else if (title) {
                openProjectModal(title);
            } else if (index !== null) {
                openProjectModal(parseInt(index, 10));
            }
        }
    });

    if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
    if (projectModalOverlay) projectModalOverlay.addEventListener('click', closeProjectModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
            closeProjectModal();
        }
    });

    // ----------------------------------------------------------------------
    // Step D: Scroll Reveal Animations
    // ----------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px 40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // Fail-safe visibility check: immediately reveal all elements currently inside or near viewport
    function checkViewportReveals() {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        document.querySelectorAll('.reveal:not(.revealed)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < viewportHeight + 100 && rect.bottom > -100) {
                el.classList.add('revealed');
            }
        });
    }
    checkViewportReveals();
    setTimeout(checkViewportReveals, 300);
    setTimeout(checkViewportReveals, 800);
    window.addEventListener('resize', checkViewportReveals, { passive: true });

    console.log("Priyanshu Karan Portfolio — Complete.");
});
