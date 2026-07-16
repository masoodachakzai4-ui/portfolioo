/* ============================================
   PARTICLES & ADVANCED ANIMATIONS
   ============================================ */

// Create animated background particles
class ParticleBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.animationId = null;
        this.init();
    }
    
    init() {
        // Optional: Create canvas for particles
        // This is a lightweight version without heavy canvas rendering
        this.setupAnimations();
    }
    
    setupAnimations() {
        // Add smooth page transition animation
        this.addPageTransitionEffect();
    }
    
    addPageTransitionEffect() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pageLoad {
                0% {
                    opacity: 0;
                    transform: translateY(20px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes fadeInUp {
                0% {
                    opacity: 0;
                    transform: translateY(30px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes slideInRight {
                0% {
                    opacity: 0;
                    transform: translateX(30px);
                }
                100% {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideInLeft {
                0% {
                    opacity: 0;
                    transform: translateX(-30px);
                }
                100% {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes scaleIn {
                0% {
                    opacity: 0;
                    transform: scale(0.9);
                }
                100% {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            @keyframes pulse {
                0%, 100% {
                    opacity: 1;
                }
                50% {
                    opacity: 0.5;
                }
            }
            
            @keyframes glow {
                0%, 100% {
                    box-shadow: 0 0 5px rgba(99, 102, 241, 0.3);
                }
                50% {
                    box-shadow: 0 0 20px rgba(99, 102, 241, 0.8);
                }
            }
            
            @keyframes shimmer {
                0% {
                    background-position: -1000px 0;
                }
                100% {
                    background-position: 1000px 0;
                }
            }
            
            @keyframes bounce {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-10px);
                }
            }
            
            @keyframes float {
                0%, 100% {
                    transform: translateY(0px);
                }
                50% {
                    transform: translateY(-20px);
                }
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize particle effects
class AdvancedAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupHoverEffects();
        this.setupScrollAnimations();
        this.setupElementAnimations();
    }
    
    setupHoverEffects() {
        // Card hover effects
        const cards = document.querySelectorAll(
            '.skill-category, .service-card, .project-card, .ai-card, .certificate-card, .stat-card'
        );
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) * 0.1;
                const rotateY = (centerX - x) * 0.1;
                
                // Subtle 3D effect on hover
                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    }
    
    setupScrollAnimations() {
        // Scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all animated elements
        document.querySelectorAll('[data-aos]').forEach(el => {
            observer.observe(el);
        });
    }
    
    setupElementAnimations() {
        // Button ripple effect
        this.addRippleEffect();
        
        // Skill bar animations
        this.animateSkillBars();
    }
    
    addRippleEffect() {
        const buttons = document.querySelectorAll('.btn, .project-btn, .project-link');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: rgba(255, 255, 255, 0.5);
                    border-radius: 50%;
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                    animation: ripple 0.6s ease-out;
                `;
                
                if (!this.style.position) {
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                }
                
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
    
    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.style.width;
                    entry.target.style.width = '0';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                        entry.target.style.width = width;
                    }, 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        });
        
        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

// Gradient animation effect
class GradientAnimation {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupGradients();
    }
    
    setupGradients() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes gradientShift {
                0% {
                    background-position: 0% 50%;
                }
                50% {
                    background-position: 100% 50%;
                }
                100% {
                    background-position: 0% 50%;
                }
            }
            
            .gradient-text {
                background: linear-gradient(
                    90deg,
                    #6366f1 0%,
                    #ec4899 25%,
                    #f59e0b 50%,
                    #ec4899 75%,
                    #6366f1 100%
                );
                background-size: 300% 300%;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                animation: gradientShift 6s ease infinite;
            }
            
            .highlight {
                animation: glow 2s ease-in-out infinite;
            }
        `;
        document.head.appendChild(style);
    }
}

// Parallax scrolling effect
class ParallaxEffect {
    constructor() {
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => {
            this.updateParallax();
        });
        
        this.updateParallax();
    }
    
    updateParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        const scrollY = window.scrollY;
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            element.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }
}

// Type effect with staggered animations
class StaggeredText {
    constructor() {
        this.init();
    }
    
    init() {
        // Stagger text animations
        const textElements = document.querySelectorAll('.hero-title, .section-title');
        
        textElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            
            Array.from(text).forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char;
                span.style.opacity = '0';
                span.style.animation = `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`;
                element.appendChild(span);
            });
        });
    }
}

// Initialize all animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeAdvancedAnimations();
    });
} else {
    initializeAdvancedAnimations();
}

function initializeAdvancedAnimations() {
    new ParticleBackground();
    new AdvancedAnimations();
    new GradientAnimation();
    new ParallaxEffect();
    new StaggeredText();
}

// Add ripple animation keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export for use in other modules
window.AdvancedAnimations = {
    ParticleBackground,
    AdvancedAnimations,
    GradientAnimation,
    ParallaxEffect,
    StaggeredText
};
