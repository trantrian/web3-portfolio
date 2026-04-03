/* ============================================
   Web3 Developer Portfolio - Application Logic
   ============================================ */

// ---- Data ----
const SKILLS = [
    { name: 'Solidity', icon: '📝', level: 95 },
    { name: 'Ethereum', icon: '💎', level: 92 },
    { name: 'Web3.js', icon: '🔗', level: 90 },
    { name: 'Ethers.js', icon: '⚡', level: 88 },
    { name: 'React', icon: '⚛️', level: 85 },
    { name: 'JavaScript', icon: '🟨', level: 92 },
    { name: 'Node.js', icon: '🟩', level: 88 },
    { name: 'TypeScript', icon: '🔵', level: 82 },
    { name: 'Hardhat', icon: '🏗️', level: 90 },
    { name: 'Foundry', icon: '🔨', level: 85 },
    { name: 'IPFS', icon: '🌐', level: 80 },
    { name: 'TheGraph', icon: '📊', level: 78 },
    { name: 'Polygon', icon: '🟣', level: 85 },
    { name: 'BSC', icon: '🟡', level: 80 },
    { name: 'Solana', icon: '🌊', level: 70 },
    { name: 'Rust', icon: '🦀', level: 65 },
    { name: 'Python', icon: '🐍', level: 82 },
    { name: 'Docker', icon: '🐳', level: 75 },
    { name: 'Git', icon: '📁', level: 90 },
    { name: 'Chainlink', icon: '🔮', level: 78 },
];

const PROJECTS = [
    {
        title: 'SolSwap DEX',
        desc: 'Decentralized exchange for swapping ERC-20 tokens with AMM pools, real-time charts, and multi-hop routing.',
        type: 'defi',
        typeLabel: 'DEFI',
        emoji: '💱',
        bg: 'linear-gradient(135deg, #0a2e1f, #0a1628)',
        tags: ['Solidity', 'Ethers.js', 'HTML/CSS/JS', 'AMM'],
        github: 'https://github.com/trantrian/solswap-dex',
    },
    {
        title: 'CryptoArena Game',
        desc: 'Play-to-earn Web3 battle game with NFT heroes, on-chain leaderboard, and ARENA token rewards.',
        type: 'game',
        typeLabel: 'GAME',
        emoji: '⚔️',
        bg: 'linear-gradient(135deg, #1a0e0a, #1a1428)',
        tags: ['Canvas', 'ERC-721', 'ERC-20', 'GameFi'],
        github: 'https://github.com/trantrian/cryptoarena-web3-game',
    },
    {
        title: 'NFT Nexus Marketplace',
        desc: 'Full-featured NFT marketplace with minting, auctions, collections, and IPFS metadata storage.',
        type: 'nft',
        typeLabel: 'NFT',
        emoji: '🎨',
        bg: 'linear-gradient(135deg, #1a0a28, #0a1628)',
        tags: ['ERC-721', 'IPFS', 'Pinata', 'Marketplace'],
        github: 'https://github.com/trantrian',
    },
    {
        title: 'DeFi Portfolio Tracker',
        desc: 'Multi-chain dashboard tracking DeFi positions, yield farming, and portfolio performance across protocols.',
        type: 'tool',
        typeLabel: 'TOOL',
        emoji: '📊',
        bg: 'linear-gradient(135deg, #0a1428, #0a2828)',
        tags: ['DeFi APIs', 'Charts', 'Multi-chain', 'Analytics'],
        github: 'https://github.com/trantrian',
    },
    {
        title: 'Airdrop Tracker',
        desc: 'Track and manage crypto airdrops with eligibility checks, task tracking, and reward estimations.',
        type: 'tool',
        typeLabel: 'TOOL',
        emoji: '🪂',
        bg: 'linear-gradient(135deg, #0a1e28, #0a2818)',
        tags: ['Web3', 'APIs', 'Dashboard', 'Tracking'],
        github: 'https://github.com/trantrian/airdrop-tracker',
    },
    {
        title: 'DAO Governance',
        desc: 'Decentralized governance platform with proposal creation, token-weighted voting, and treasury management.',
        type: 'dao',
        typeLabel: 'DAO',
        emoji: '🏛️',
        bg: 'linear-gradient(135deg, #280a1e, #0a141e)',
        tags: ['Governor', 'Snapshot', 'Multi-sig', 'Timelock'],
        github: 'https://github.com/trantrian',
    },
];

const EXPERIENCE = [
    {
        date: '2024 — Present',
        title: 'Senior Web3 Developer',
        company: 'Freelance / Open Source',
        desc: 'Building decentralized applications, smart contracts, and DeFi protocols. Contributing to open-source Web3 projects.',
        tags: ['Solidity', 'React', 'DeFi', 'NFTs'],
    },
    {
        date: '2023 — 2024',
        title: 'Smart Contract Developer',
        company: 'DeFi Protocol',
        desc: 'Developed and audited smart contracts for a DeFi lending protocol with $5M+ TVL. Implemented gas-optimized contracts and automated testing.',
        tags: ['Solidity', 'Hardhat', 'OpenZeppelin', 'Auditing'],
    },
    {
        date: '2022 — 2023',
        title: 'Blockchain Developer',
        company: 'NFT Startup',
        desc: 'Built NFT marketplace and minting platform. Integrated IPFS for metadata storage and implemented ERC-721/1155 contracts.',
        tags: ['ERC-721', 'IPFS', 'Next.js', 'TheGraph'],
    },
    {
        date: '2021 — 2022',
        title: 'Full Stack Developer',
        company: 'Web Agency',
        desc: 'Transitioned from traditional web development to blockchain. Built first dApps and learned Solidity.',
        tags: ['JavaScript', 'React', 'Node.js', 'Web3.js'],
    },
];

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initTyping();
    initSkills();
    initProjects();
    initTimeline();
    initCountUp();
    initScrollReveal();
    initCursorGlow();
    initSmoothNav();
});

// ---- Hero Canvas (Constellation Effect) ----
function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(6, 214, 160, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => { p.update(); p.draw(); });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(6, 214, 160, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }
    animate();
}

// ---- Typing Effect ----
function initTyping() {
    const words = ['Engineer', 'Architect', 'Builder', 'Innovator'];
    const el = document.getElementById('typedText');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const word = words[wordIndex];

        if (isDeleting) {
            el.textContent = word.substring(0, charIndex - 1);
            charIndex--;
        } else {
            el.textContent = word.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === word.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 500;
        }

        setTimeout(type, delay);
    }

    type();
}

// ---- Skills ----
function initSkills() {
    const grid = document.getElementById('skillsGrid');

    SKILLS.forEach((skill, i) => {
        const card = document.createElement('div');
        card.className = 'skill-card reveal';
        card.style.transitionDelay = `${i * 0.05}s`;
        card.innerHTML = `
            <span class="skill-icon">${skill.icon}</span>
            <span class="skill-name">${skill.name}</span>
            <div class="skill-level">
                <div class="skill-fill" style="width: 0%" data-level="${skill.level}"></div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ---- Projects ----
function initProjects() {
    const grid = document.getElementById('projectsGrid');

    PROJECTS.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        card.innerHTML = `
            <div class="project-preview">
                <div class="project-preview-bg" style="background: ${project.bg}">${project.emoji}</div>
            </div>
            <div class="project-body">
                <span class="project-type ${project.type}">${project.typeLabel}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.desc}</p>
                <div class="project-tags">
                    ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                        GitHub
                    </a>
                    <a href="#" class="project-link">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Live Demo
                    </a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ---- Timeline ----
function initTimeline() {
    const timeline = document.getElementById('timeline');

    EXPERIENCE.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item reveal';
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-date">${exp.date}</div>
            <h3 class="timeline-title">${exp.title}</h3>
            <div class="timeline-company">${exp.company}</div>
            <p class="timeline-desc">${exp.desc}</p>
            <div class="timeline-tags">
                ${exp.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
            </div>
        `;
        timeline.appendChild(item);
    });
}

// ---- Count Up Animation ----
function initCountUp() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                animateCount(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hero-stat-number').forEach(el => observer.observe(el));
}

function animateCount(el, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(start + (end - start) * eased);

        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

// ---- Scroll Reveal ----
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill bars
                const skillFills = entry.target.querySelectorAll('.skill-fill');
                if (skillFills.length) {
                    skillFills.forEach(fill => {
                        setTimeout(() => {
                            fill.style.width = fill.dataset.level + '%';
                        }, 300);
                    });
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .skill-card, .project-card, .timeline-item').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ---- Cursor Glow ----
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateGlow() {
        glow.style.left = mouseX + 'px';
        glow.style.top = mouseY + 'px';
        requestAnimationFrame(updateGlow);
    }
    updateGlow();
}

// ---- Smooth Nav ----
function initSmoothNav() {
    // Active link on scroll
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = '#06d6a0';
            }
        });

        // Nav background
        const nav = document.getElementById('nav');
        if (window.scrollY > 50) {
            nav.style.borderBottomColor = 'rgba(255,255,255,0.08)';
        } else {
            nav.style.borderBottomColor = 'rgba(255,255,255,0.04)';
        }
    });
}
