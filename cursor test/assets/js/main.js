// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animate hamburger menu
        const spans = mobileMenuBtn.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinksItems = document.querySelectorAll('.nav-links a');
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Log form data (replace with actual form submission)
        console.log('Form submitted:', formData);
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Aurora-style text reveal (whileInView: opacity 0, y 40 → visible)
function initMotionText() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.motion-group').forEach((group) => {
        const baseDelay = parseFloat(group.dataset.motionBase || '0.15');
        const stagger = parseFloat(group.dataset.motionStagger || '0.07');
        const children = group.querySelectorAll(':scope > .motion-text');

        children.forEach((child, index) => {
            if (!child.dataset.motionDelay) {
                child.dataset.motionDelay = (baseDelay + index * stagger).toFixed(2);
            }
        });
    });

    const motionElements = document.querySelectorAll('.motion-text');

    motionElements.forEach((el) => {
        const delay = el.dataset.motionDelay;
        if (delay !== undefined) {
            el.style.setProperty('--motion-delay', `${delay}s`);
        }
    });

    if (prefersReduced) {
        motionElements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const motionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    motionElements.forEach((el) => motionObserver.observe(el));
}

// Active navigation link highlighting
const sections = document.querySelectorAll('section');
const navLinksList = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksList.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active state styling for navigation
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: var(--primary-color) !important;
    }
`;
document.head.appendChild(style);

// Typing effect for hero role (optional - can be enabled)
const heroRole = document.querySelector('.hero-role');
if (heroRole) {
    const originalText = heroRole.textContent;
    // Uncomment below to enable typing effect
    /*
    heroRole.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroRole.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    setTimeout(typeWriter, 1000);
    */
}

// Horizontal scroll helper for projects showcase (optional keyboard/swipe use)
function scrollProjects(direction) {
    const showcase = document.getElementById('projectsTrack');
    if (!showcase) return;

    const strip = showcase.querySelector('.project-strip');
    const scrollAmount = strip ? strip.offsetWidth : 420;
    showcase.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

window.scrollProjects = scrollProjects;

// Tools & Stack grid
const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

const TOOLS_STACK = [
    { name: 'JavaScript', desc: 'Dynamic Web Scripting', icon: 'javascript/javascript-original' },
    { name: 'TypeScript', desc: 'Typed JavaScript Superset', icon: 'typescript/typescript-original' },
    { name: 'Python', desc: 'Backend & Automation Language', icon: 'python/python-original' },
    { name: 'Java', desc: 'Object-Oriented Language', icon: 'java/java-original' },
    { name: 'Node.js', desc: 'JavaScript Runtime', icon: 'nodejs/nodejs-original' },
    { name: 'Express.js', desc: 'Backend Web Framework', icon: 'express/express-original' },
    { name: 'MongoDB', desc: 'NoSQL Document Database', icon: 'mongodb/mongodb-original' },
    { name: 'MySQL', desc: 'Relational Database System', icon: 'mysql/mysql-original' },
    { name: 'C++', desc: 'Systems & OOP Language', icon: 'cplusplus/cplusplus-original' },
    { name: 'Firebase', desc: 'Cloud Backend Platform', icon: 'firebase/firebase-plain' },
    { name: 'Git', desc: 'Version Control System', icon: 'git/git-original' },
    { name: 'GitHub', desc: 'Code Collaboration Platform', icon: 'github/github-original' },
    { name: 'VS Code', desc: 'Development Environment', icon: 'vscode/vscode-original' },
    { name: 'Postman', desc: 'API Testing Tool', icon: 'postman/postman-original' },
    { name: 'Vercel', desc: 'Deployment Platform', icon: 'vercel/vercel-original' },
    { name: 'Netlify', desc: 'Web Hosting Platform', icon: 'netlify/netlify-original' },
    { name: 'Docker', desc: 'Containerization Platform', icon: 'docker/docker-original' },
    { name: 'Cisco', desc: 'Network Infrastructure', icon: 'cisco/cisco-original' }
];

function createToolsStackCard(tech, index) {
    const card = document.createElement('article');
    card.className = 'tools-stack-card motion-text';
    card.dataset.motionDelay = (0.12 + index * 0.03).toFixed(2);

    card.innerHTML = `
        <div class="tools-stack-card-icon">
            <img src="${DEVICON_BASE}/${tech.icon}.svg" alt="" loading="lazy">
        </div>
        <div class="tools-stack-card-text">
            <h3 class="tools-stack-card-name">${tech.name}</h3>
            <p class="tools-stack-card-desc">${tech.desc}</p>
        </div>
    `;

    const img = card.querySelector('img');
    if (img) img.alt = tech.name;

    return card;
}

function initToolsStack() {
    const grid = document.getElementById('toolsStackGrid');
    if (!grid) return;

    TOOLS_STACK.forEach((tech, index) => {
        grid.appendChild(createToolsStackCard(tech, index));
    });
}

function initExperienceTimeline() {
    const section = document.querySelector('.experience');
    const timeline = document.getElementById('expTimeline');
    const lineFill = document.getElementById('expTimelineFill');
    const yearGroups = document.querySelectorAll('.exp-year-group');
    const scrollUp = document.getElementById('expScrollUp');
    const scrollDown = document.getElementById('expScrollDown');

    if (!section || !timeline || !lineFill) return;

    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

    function updateTimeline() {
        const rect = timeline.getBoundingClientRect();
        const viewportMid = window.innerHeight * 0.55;
        const progress = Math.max(0, Math.min(1, (viewportMid - rect.top) / rect.height));

        lineFill.style.height = `${progress * 100}%`;

        yearGroups.forEach((group) => {
            const groupRect = group.getBoundingClientRect();
            const isActive = groupRect.top < viewportMid && groupRect.bottom > viewportMid * 0.4;
            group.classList.toggle('is-active', isActive);
        });

        const sectionRect = section.getBoundingClientRect();
        const inView = sectionRect.top < window.innerHeight * 0.75 && sectionRect.bottom > window.innerHeight * 0.25;
        section.classList.toggle('is-inview', inView);
    }

    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
    updateTimeline();

    function scrollToAdjacentSection(direction) {
        const currentIndex = sectionIds.indexOf('experience');
        const targetIndex = currentIndex + direction;
        if (targetIndex < 0 || targetIndex >= sectionIds.length) return;

        const target = document.getElementById(sectionIds[targetIndex]);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    if (scrollUp) scrollUp.addEventListener('click', () => scrollToAdjacentSection(-1));
    if (scrollDown) scrollDown.addEventListener('click', () => scrollToAdjacentSection(1));
}

function initPage() {
    initToolsStack();
    initMotionText();
    initExperienceTimeline();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initialize body opacity for fade-in effect
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

console.log('Portfolio website loaded successfully!');
console.log('Remember to replace all [UNDER REVIEW] placeholders with your actual information.');

// Project Modal and Slideshow Functionality
let currentSlideIndex = 0;
let slides = [];
let dots = [];
const slideshowContainer = document.getElementById('slideshowContainer');
const slideDotsContainer = document.getElementById('slideDots');
const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalGithubLink = document.getElementById('modalGithubLink');

const projectData = {
    project1: {
        title: 'VERTEXOPS SOLUTIONS',
        description: 'VertexOps Solutions is a simulated mid-sized Information Technology consulting and managed services company consisting of approximately 45 employees distributed across multiple departments including Administration and Human Resources, Sales and Marketing, Finance and Accounting, IT and DevOps, and Infrastructure Services. The organization provides technical support, cloud migration services, cybersecurity consulting, and software auditing services to business clients. Because daily operations rely heavily on digital communication, cloud applications, file sharing, VoIP telephony, and centralized IT services, a secure and reliable network infrastructure is essential to business success.\n\nThe purpose of this project is to design and implement a secure, scalable, and manageable enterprise network using Cisco Packet Tracer. The design follows real-world enterprise networking principles and demonstrates how organizations protect sensitive data while maintaining operational efficiency.',
        github: 'https://github.com/aint-3rdy-hub',
        images: [
            {
                src: 'assets/images/network-topology-1.png',
                alt: 'Cisco Packet Tracer logical network topology with ISP router, core switch, and departmental subnets'
            },
            {
                src: 'assets/images/network-floor-plan.png',
                alt: 'Second floor network layout showing Finance, Sales, File Room, and Storage connectivity'
            },
            {
                src: 'assets/images/network-topology-2.png',
                alt: 'Color-coded VLAN network diagram with Admin, Sales, Finance, IT, and wireless zones'
            }
        ]
    },
    project2: {
        title: 'Room Management System (Javanese) — PUPPQ',
        description: 'A secure room scheduling platform built for PUPPQ students with role-based access control (ACL), real-time occupancy monitoring, schedule visualization, and institutional authentication. Developed using HTML and Python to manage room bookings, enforce user permissions, and provide a clear view of room availability and scheduling activity.',
        github: 'https://github.com/aint-3rdy-hub/Room_Management_System-Javanese',
        images: [
            {
                src: 'assets/images/room-management-system.png',
                alt: 'Room Management System dashboard showing available and occupied rooms'
            }
        ]
    },
    project3: {
        title: 'Multi-Region Web Application — Scalable Deployment Project',
        description: 'Developed a multi-region web application focused on modular architecture, distributed system connectivity, and deployment-ready structure. Emphasized maintainable code organization, integration testing, API-driven workflows, and performance-aware design for real-world application environments.',
        github: 'https://github.com/aint-3rdy-hub/multi-region-app',
        images: [
            {
                src: 'assets/images/multi-region-app-runner.png',
                alt: 'AWS App Runner services for multi-region-app-west and multi-region-app-east running successfully'
            },
            {
                src: 'assets/images/multi-region-github.png',
                alt: 'GitHub repository for multi-region-app'
            }
        ]
    }
};

function renderProjectSlides(images) {
    if (!slideshowContainer || !slideDotsContainer) return;

    slideshowContainer.querySelectorAll('.slide').forEach((slide) => slide.remove());

    if (!images.length) {
        const slide = document.createElement('div');
        slide.className = 'slide active';
        slide.innerHTML = '<div class="placeholder-image"><span>[UNDER REVIEW: Project Image]</span></div>';
        slideshowContainer.insertBefore(slide, prevSlideBtn);
        slideDotsContainer.innerHTML = '';
        prevSlideBtn.style.display = 'none';
        nextSlideBtn.style.display = 'none';
        slides = slideshowContainer.querySelectorAll('.slide');
        dots = [];
        return;
    }

    images.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = `slide${index === 0 ? ' active' : ''}`;
        slide.innerHTML = `<img src="${image.src}" alt="${image.alt}" class="project-slide-image">`;
        slideshowContainer.insertBefore(slide, prevSlideBtn);
    });

    slideDotsContainer.innerHTML = '';
    images.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = `dot${index === 0 ? ' active' : ''}`;
        dot.onclick = () => currentSlide(index);
        slideDotsContainer.appendChild(dot);
    });

    const showControls = images.length > 1;
    prevSlideBtn.style.display = showControls ? 'flex' : 'none';
    nextSlideBtn.style.display = showControls ? 'flex' : 'none';
    slideDotsContainer.style.display = showControls ? 'flex' : 'none';

    slides = slideshowContainer.querySelectorAll('.slide');
    dots = slideDotsContainer.querySelectorAll('.dot');
}

// Open modal function
function openModal(projectId) {
    const project = projectData[projectId];
    if (project) {
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        if (modalGithubLink && project.github) {
            modalGithubLink.href = project.github;
        }
        renderProjectSlides(project.images || []);
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    currentSlideIndex = 0;
    showSlide(currentSlideIndex);
}

// Close modal function
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (modal.classList.contains('active')) {
            closeModal();
        }
    }
});

// Change slide function
function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

// Go to specific slide
function currentSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

// Show slide function
function showSlide(index) {
    if (!slides.length) return;

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    slides[index].classList.add('active');
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

// Auto-advance slideshow (optional - uncomment to enable)
// setInterval(() => {
//     if (modal.classList.contains('active')) {
//         changeSlide(1);
//     }
// }, 5000);

