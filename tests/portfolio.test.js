const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');

function loadPortfolioData() {
    const code = fs.readFileSync(path.join(root, 'data/portfolio-data.js'), 'utf8');
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox);
    return sandbox.window.portfolioData;
}

test('JS files pass Node syntax check', () => {
    const files = ['data/portfolio-data.js', 'js/theme.js', 'js/skill-icons.js', 'script.js', 'api/contact.js', 'server.js'];
    for (const f of files) {
        execSync(`node --check "${path.join(root, f)}"`, { stdio: 'pipe' });
    }
});

test('Technical Expertise skills and icon mappings are complete', () => {
    const data = loadPortfolioData();
    const iconsCode = fs.readFileSync(path.join(root, 'js/skill-icons.js'), 'utf8');
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(iconsCode, sandbox);
    const icons = sandbox.window.SkillIcons;

    assert.ok(icons, 'window.SkillIcons should be defined');
    assert.equal(data.skills.categories.length, 6, 'Expected 6 skill categories');
    assert.equal(data.skills.currentlyLearning.length, 3, 'Expected 3 currently learning topics');

    let totalItems = 0;
    for (const cat of data.skills.categories) {
        const catSvg = icons.getCategoryIcon(cat.id);
        assert.ok(catSvg.startsWith('<svg'), `Missing category SVG for ${cat.id}`);
        for (const item of cat.items) {
            totalItems++;
            assert.ok(item.name && item.note, `Skill item missing name or note in ${cat.id}`);
            assert.equal(icons.hasMapping(item.name), true, `Missing explicit icon mapping for "${item.name}"`);
            const svg = icons.getSkillIcon(item.name);
            assert.ok(svg.startsWith('<svg'), `Invalid SVG returned for "${item.name}"`);
        }
    }
    assert.equal(totalItems, 31, 'Expected 31 total skills across 6 categories');

    for (let i = 0; i < data.skills.currentlyLearning.length; i++) {
        const topicSvg = icons.getLearningIcon(i);
        assert.ok(topicSvg.startsWith('<svg'), `Missing learning SVG at index ${i}`);
    }
});

test('Portfolio data integrity: unique projects, valid URLs, existing assets', () => {
    const data = loadPortfolioData();
    assert.ok(data, 'portfolioData should be defined');
    assert.equal(data.projects.length, 9, 'Expected 9 verified headline projects');

    const ids = new Set();
    const slugs = new Set();
    for (const p of data.projects) {
        assert.ok(p.id && p.slug && p.title, `Project missing id/slug/title: ${JSON.stringify(p)}`);
        assert.ok(!ids.has(p.id), `Duplicate project id: ${p.id}`);
        assert.ok(!slugs.has(p.slug), `Duplicate project slug: ${p.slug}`);
        ids.add(p.id);
        slugs.add(p.slug);

        if (p.githubUrl) assert.match(p.githubUrl, /^https:\/\//, `Invalid githubUrl on ${p.id}`);
        if (p.liveUrl) assert.match(p.liveUrl, /^https:\/\//, `Invalid liveUrl on ${p.id}`);
        if (p.image) {
            assert.ok(fs.existsSync(path.join(root, p.image)), `Missing project image: ${p.image}`);
        }
        if (p.detailUrl) {
            assert.ok(fs.existsSync(path.join(root, p.detailUrl)), `Missing detail page: ${p.detailUrl}`);
        }
    }
});

test('Certifications integrity: all 19 files exist with zero duplicates', () => {
    const data = loadPortfolioData();
    assert.equal(data.certifications.length, 19, 'Expected 19 verified certificates');
    const seenFiles = new Set();
    for (const cert of data.certifications) {
        assert.ok(cert.certificateFile, `Missing certificateFile for ${cert.name}`);
        assert.ok(!seenFiles.has(cert.certificateFile), `Duplicate certificateFile: ${cert.certificateFile}`);
        seenFiles.add(cert.certificateFile);
        assert.ok(fs.existsSync(path.join(root, cert.certificateFile)), `Certificate file not found: ${cert.certificateFile}`);
    }

    const agenticCert = data.certifications.find(c => c.certificateFile === 'assets/certificates/agentic-ai-hackathon-26.webp');
    assert.ok(agenticCert, 'Agentic AI Hackathon certificate must be present');
    assert.equal(agenticCert.credentialId, 'PSCERT-E100181G168453');
    assert.equal(agenticCert.category, 'Hackathons & Competitions');

    const naukriCert = data.certifications.find(c => c.certificateFile === 'assets/certificates/naukri-campus-deloitte-nla.pdf');
    assert.ok(naukriCert, 'Naukri Campus Deloitte NLA certificate must be present');
    assert.equal(naukriCert.credentialId, '6b315952f4b9ea3b9b722eaa');
    assert.equal(naukriCert.category, 'Professional & Design');

    const hpCert = data.certifications.find(c => c.certificateFile === 'assets/certificates/hp-life-data-science-analytics.pdf');
    assert.ok(hpCert, 'HP LIFE Data Science & Analytics certificate must be present');
    assert.equal(hpCert.credentialId, '1e5e1a76-8e33-4b6c-b8a6-c9d1d36d7563');
    assert.equal(hpCert.category, 'AI & Machine Learning');

    const agenticHackathon = data.hackathons.find(h => /agentic ai/i.test(h.title));
    assert.equal(agenticHackathon.certificateFile, 'assets/certificates/agentic-ai-hackathon-26.webp');
});

test('Dynamic metrics match underlying records', () => {
    const data = loadPortfolioData();
    const metrics = data.getMetrics();
    const map = Object.fromEntries(metrics.map(m => [m.id, m.value]));
    assert.equal(map.projects, data.projects.length);
    assert.equal(map.certifications, data.certifications.length);
    assert.equal(map.deployments, data.projects.filter(p => p.liveUrl).length);
    assert.equal(map.hackathons, data.hackathons.filter(h => h.statusType !== 'upcoming').length);
});

test('Hackathons & Competitions reconciliation, new entries, and integrity', () => {
    const data = loadPortfolioData();
    const hackathons = data.hackathons;
    assert.equal(hackathons.length, 11, 'Expected 11 total competition records (10 completed/progressed/submitted/prototype + 1 upcoming)');

    // No duplicate Agentic AI Hackathon record
    const agenticEntries = hackathons.filter(h => /agentic ai/i.test(h.title));
    assert.equal(agenticEntries.length, 1, 'Agentic AI Hackathon must not be duplicated');
    assert.match(agenticEntries[0].status, /Certificate Received/i);
    assert.match(agenticEntries[0].project, /LearnLoop AI/i);

    // RR Selector Hackathon
    const rr = hackathons.find(h => h.title === 'RR Selector Hackathon');
    assert.ok(rr, 'RR Selector Hackathon should be present');
    assert.equal(rr.statusType, 'completed');
    assert.equal(rr.project, '');

    // Code Relay 5.0
    const cr = hackathons.find(h => h.title === 'Code Relay 5.0');
    assert.ok(cr, 'Code Relay 5.0 should be present');
    assert.equal(cr.role, 'Team Leader');
    assert.equal(cr.statusType, 'shortlisted');
    assert.equal(cr.status, 'Round 2 Selected');
    assert.equal(cr.venue, 'IIT Bhubaneswar');
    assert.match(cr.description, /Team Leader/i);
    assert.match(cr.description, /Round 1/i);
    assert.match(cr.description, /Round 2/i);
    assert.ok(cr.tags.includes('Team Leader'));
    assert.ok(cr.tags.includes('Round 1 Completed'));
    assert.ok(cr.tags.includes('Round 2 Selected'));

    // Upcoming distinction
    const upcoming = hackathons.filter(h => h.statusType === 'upcoming');
    assert.equal(upcoming.length, 1);
    assert.equal(upcoming[0].title, 'Hack On-Line 2027');

    // No fabricated winner/award claims
    for (const h of hackathons) {
        assert.ok(!/\b(winner|1st place|first place|champion)\b/i.test(`${h.status} ${h.description}`), `Unverified winner claim on ${h.title}`);
    }
});

test('Education reflects 4th Semester status and hides old coursework', () => {
    const data = loadPortfolioData();
    const btech = data.education.find(e => e.level === 'B.Tech');
    assert.ok(btech, 'B.Tech education record should exist');
    assert.equal(btech.degree, 'Bachelor of Technology');
    assert.equal(btech.field, 'Computer Science Engineering');
    assert.match(btech.specialization, /Artificial Intelligence & Machine Learning/i);
    assert.match(btech.institution, /Kalinga Institute of Industrial Technology/i);
    assert.equal(btech.academicYear, '4th Semester');
    assert.equal(btech.status, 'Currently Pursuing');
    assert.equal(btech.showCurrentCoursework, false);
    assert.equal(btech.coursework, undefined);
    assert.equal(Array.isArray(btech.previousCoursework) && btech.previousCoursework.length, 6);
});

test('Privacy: private email is not exposed in frontend files', () => {
    const frontendFiles = [
        'index.html',
        'data/portfolio-data.js',
        'js/theme.js',
        'script.js',
        'style.css',
        'css/extensions.css',
        'developer.json'
    ];
    for (const f of frontendFiles) {
        const content = fs.readFileSync(path.join(root, f), 'utf8');
        assert.ok(!content.includes('priyanshukaran25@gmail.com'), `Private email exposed in ${f}`);
    }
});

test('SEO metadata and discovery files are configured', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.ok(html.includes('<link rel="canonical" href="https://portfolio-beta-eight-18.vercel.app/">'));
    assert.ok(html.includes('application/ld+json'));
    assert.ok(!html.includes('karan-rajput872.github.io/Portfolio/'), 'Obsolete GitHub Pages canonical still present in index.html');
    assert.ok(fs.existsSync(path.join(root, 'robots.txt')));
    assert.ok(fs.existsSync(path.join(root, 'sitemap.xml')));
});

test('Contact API enforces POST, validation, and honeypot safely', async () => {
    const handler = require(path.join(root, 'api/contact.js'));
    function createMockRes() {
        return {
            statusCode: null,
            headers: {},
            body: '',
            setHeader(k, v) { this.headers[k] = v; },
            writeHead(code, hdrs) { this.statusCode = code; if (hdrs) Object.assign(this.headers, hdrs); },
            end(data) { this.body = data ? JSON.parse(data) : null; }
        };
    }

    const resGet = createMockRes();
    await handler({ method: 'GET', headers: {} }, resGet);
    assert.equal(resGet.statusCode, 405);

    const resBad = createMockRes();
    await handler({ method: 'POST', headers: {}, body: { name: 'A', email: 'bad', subject: 'Hi', message: 'short' } }, resBad);
    assert.equal(resBad.statusCode, 400);

    const resBot = createMockRes();
    await handler({ method: 'POST', headers: {}, body: { _gotcha: 'bot', name: 'Bot', email: 'bot@example.com', subject: 'Spam', message: 'Spam message' } }, resBot);
    assert.equal(resBot.statusCode, 200);
    assert.equal(resBot.body.success, true);
});
