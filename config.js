/* ============================================
   PORTFOLIO CONFIGURATION GUIDE
   ============================================ */

// This file contains all the customization options for the portfolio

const PORTFOLIO_CONFIG = {
    // Site Information
    site: {
        name: "Muhammad Masood",
        title: "Muhammad Masood - Professional Portfolio",
        description: "World-class portfolio showcasing projects, skills, and expertise in Flutter, Web Development, and AI.",
        url: "https://masood.dev",
        author: "Muhammad Masood",
        language: "en",
        locale: "en_US"
    },
    
    // Contact Information
    contact: {
        email: "masoodachakzai4@gmail.com",
        phone: "03079975675",
        location: "City, Country",
        whatsapp: "03079975675"
    },
    
    // Social Links
    social: {
        github: "https://github.com/masoodachakzai4-ui",
        linkedin: "https://linkedin.com/in/masood achakzai",
        twitter: "https://twitter.com/masood",
        instagram: "https://instagram.com/masood",
        codepen: "https://codepen.io/masood",
        dribbble: "https://dribbble.com/masood"
    },
    
    // Theme Colors
    theme: {
        primary: "#6366f1",
        primaryDark: "#4f46e5",
        primaryLight: "#818cf8",
        secondary: "#ec4899",
        accent: "#f59e0b",
        success: "#10b981",
        danger: "#ef4444",
        warning: "#f97316"
    },
    
    // Typing Effect Roles
    roles: [
        "Computer Science Student",
        "Flutter Developer",
        "Web Developer",
        "Future AI Engineer",
        "Prompt Engineer",
        "Automation Developer",
        "Full Stack Developer"
    ],
    
    // Skills Data
    skills: {
        languages: [
            { name: "HTML5", level: 95 },
            { name: "CSS3", level: 90 },
            { name: "JavaScript", level: 85 },
            { name: "Dart", level: 88 },
            { name: "Python", level: 80 },
            { name: "PHP", level: 82 },
            { name: "SQL", level: 85 }
        ],
        frameworks: [
            "Flutter",
            "Firebase",
            "REST API",
            "Backend"
        ],
        databases: [
            "MySQL",
            "SQLite",
            "Hive",
            "Firebase"
        ],
        tools: [
            "VS Code",
            "Git/GitHub",
            "Android Studio",
            "Postman",
            "XAMPP",
            "Figma"
        ],
        ai: [
            "ChatGPT",
            "GitHub Copilot",
            "Claude",
            "Gemini",
            "Cursor AI",
            "OpenAI API"
        ]
    },
    
    // Statistics
    stats: {
        projects: 50,
        learningHours: 2000,
        technologies: 30,
        certificates: 15
    },
    
    // Projects
    projects: [
        {
            id: 1,
            name: "BizBook",
            description: "Comprehensive business management system with inventory, sales, and customer management.",
            image: "/assets/images/bizbook.jpg",
            technologies: ["Flutter", "Firebase", "Dart"],
            github: "https://github.com/masood/bizbook",
            live: "https://bizbook-demo.com"
        },
        {
            id: 2,
            name: "Hospital Management System",
            description: "Full-featured hospital management platform for patient records and appointment management.",
            image: "/assets/images/hospital.jpg",
            technologies: ["PHP", "MySQL", "JavaScript"],
            github: "https://github.com/masood/hospital",
            live: "https://hospital-demo.com"
        },
        {
            id: 3,
            name: "Restaurant AI Assistant",
            description: "AI-powered chatbot for restaurant ordering, reservations, and customer support automation.",
            image: "/assets/images/restaurant.jpg",
            technologies: ["AI API", "Automation", "Python"],
            github: "https://github.com/masood/restaurant-ai",
            live: "https://restaurant-ai-demo.com"
        }
    ],
    
    // Services
    services: [
        {
            id: 1,
            name: "Portfolio Websites",
            description: "Beautiful, responsive portfolio sites that showcase your work and attract opportunities.",
            icon: "fa-globe"
        },
        {
            id: 2,
            name: "Business Websites",
            description: "Professional business websites that convert visitors into customers with modern design.",
            icon: "fa-store"
        },
        {
            id: 3,
            name: "Flutter Apps",
            description: "Cross-platform mobile applications built with Flutter for iOS and Android.",
            icon: "fa-flutter"
        }
    ],
    
    // Experience
    experience: [
        {
            role: "Student Developer",
            period: "Current",
            description: "Building real-world projects while studying Computer Science, focusing on full-stack development."
        },
        {
            role: "Flutter Developer",
            period: "2023 - Present",
            description: "Developing cross-platform mobile applications with Flutter, focusing on user experience and performance."
        },
        {
            role: "Web Developer",
            period: "2022 - Present",
            description: "Creating responsive web applications using modern technologies and best practices."
        }
    ],
    
    // SEO
    seo: {
        keywords: "Muhammad Masood, Portfolio, Flutter Developer, Web Developer, AI Engineer, Full Stack Developer",
        ogImage: "/assets/images/og-image.png",
        twitterImage: "/assets/images/twitter-card.png"
    },
    
    // Performance Settings
    performance: {
        imageOptimization: true,
        lazyLoading: true,
        gzipCompression: true,
        minifyCSS: true,
        minifyJS: true,
        cacheBusting: true
    },
    
    // Animation Settings
    animations: {
        enableParticles: true,
        enableScrollAnimations: true,
        enableCursorFollower: true,
        animationDuration: 800,
        enableTypeEffect: true
    },
    
    // Form Settings
    form: {
        enableValidation: true,
        enableRecaptcha: false,
        recaptchaKey: "YOUR_RECAPTCHA_KEY",
        enableEmailNotification: true,
        notificationEmail: "masood@email.com"
    },
    
    // Analytics (Optional)
    analytics: {
        googleAnalyticsId: "G-XXXXXXXXXX",
        enableTracking: true
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_CONFIG;
}

// Make configuration globally available
window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;

console.log('%c📊 Portfolio Configuration Loaded', 'color: #6366f1; font-size: 14px; font-weight: bold;');
