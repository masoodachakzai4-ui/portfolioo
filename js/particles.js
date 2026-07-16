/* ============================================
   PARTICLES.JS - LIGHTWEIGHT PARTICLE SYSTEM
   ============================================ */

class LightweightParticles {
    constructor(container = null) {
        this.container = container || document.querySelector('.hero-background');
        this.particles = [];
        this.animationId = null;
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        // Create particle system using CSS animations instead of canvas
        // This is more performant for modern browsers
        this.createCSSParticles();
    }
    
    createCSSParticles() {
        // Create animated background elements
        const particleCount = window.innerWidth > 768 ? 30 : 10;
        
        const style = document.createElement('style');
        style.textContent = this.generateParticleStyles(particleCount);
        document.head.appendChild(style);
    }
    
    generateParticleStyles(count) {
        let styles = `
            .particle {
                position: fixed;
                pointer-events: none;
                border-radius: 50%;
                z-index: 1;
                mix-blend-mode: screen;
            }
        `;
        
        for (let i = 0; i < count; i++) {
            const size = Math.random() * 4 + 2;
            const duration = Math.random() * 20 + 20;
            const delay = Math.random() * 5;
            const opacity = Math.random() * 0.5 + 0.2;
            
            styles += `
                .particle-${i} {
                    width: ${size}px;
                    height: ${size}px;
                    background: rgba(99, 102, 241, ${opacity});
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    animation: float ${duration}s linear ${delay}s infinite;
                    box-shadow: 0 0 ${size * 2}px rgba(99, 102, 241, 0.5);
                }
            `;
        }
        
        return styles;
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Interactive Mouse Trail Effect
class MouseTrail {
    constructor() {
        this.particles = [];
        this.maxParticles = 30;
        this.init();
    }
    
    init() {
        document.addEventListener('mousemove', (e) => {
            this.createParticle(e.clientX, e.clientY);
        });
        
        this.animate();
    }
    
    createParticle(x, y) {
        if (this.particles.length < this.maxParticles) {
            const particle = {
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                alpha: 1,
                size: Math.random() * 2 + 1,
                life: 1
            };
            
            this.particles.push(particle);
        }
    }
    
    animate() {
        this.particles.forEach((particle, index) => {
            particle.alpha -= 0.02;
            particle.vy += 0.1; // gravity
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.alpha <= 0) {
                this.particles.splice(index, 1);
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Scroll-triggered particle burst
class ScrollParticles {
    constructor() {
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => {
            this.createScrollParticles();
        });
    }
    
    createScrollParticles() {
        // Optional: Create particles on scroll events
        // This can be enabled for more dramatic effects
    }
}

// Initialize particles on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeParticles();
    });
} else {
    initializeParticles();
}

function initializeParticles() {
    // Only initialize particles on desktop
    if (window.innerWidth > 768) {
        new LightweightParticles();
        // Uncomment below for mouse trail effect
        // new MouseTrail();
    }
    
    new ScrollParticles();
}

// Export for external use
window.ParticleSystem = {
    LightweightParticles,
    MouseTrail,
    ScrollParticles
};

console.log('%c✨ Particle System Initialized', 'color: #6366f1; font-size: 12px;');
