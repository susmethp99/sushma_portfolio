// ==================== ABSTRACT CANVAS MODULE ====================
const AbstractCanvas = (() => {
    const canvas = document.getElementById('abstract-canvas');
    const ctx = canvas.getContext('2d');
    let shapes = [];
    let animationId;

    // Initialize canvas dimensions
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Shape class for abstract elements
    class AbstractShape {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 100 + 50;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
            this.color = this.getRandomColor();
            this.type = Math.floor(Math.random() * 3); // 0: circle, 1: triangle, 2: rect
        }

        getRandomColor() {
            const colors = [
                'rgba(0, 255, 255, 0.1)',    // cyan
                'rgba(255, 0, 255, 0.1)',    // magenta
                'rgba(255, 255, 0, 0.1)',    // yellow
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            // Wrap around screen edges
            if (this.x > canvas.width + this.size) this.x = -this.size;
            if (this.x < -this.size) this.x = canvas.width + this.size;
            if (this.y > canvas.height + this.size) this.y = -this.size;
            if (this.y < -this.size) this.y = canvas.height + this.size;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillStyle = this.color;
            ctx.strokeStyle = this.color.replace('0.1', '0.3');
            ctx.lineWidth = 2;

            switch(this.type) {
                case 0: // Circle
                    ctx.beginPath();
                    ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    break;
                case 1: // Triangle
                    ctx.beginPath();
                    ctx.moveTo(0, -this.size / 2);
                    ctx.lineTo(this.size / 2, this.size / 2);
                    ctx.lineTo(-this.size / 2, this.size / 2);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    break;
                case 2: // Rectangle
                    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                    ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
                    break;
            }

            ctx.restore();
        }
    }

    // Initialize shapes
    function init() {
        resizeCanvas();
        shapes = [];
        for (let i = 0; i < 15; i++) {
            shapes.push(new AbstractShape());
        }
        animate();
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        shapes.forEach(shape => {
            shape.update();
            shape.draw();
        });

        animationId = requestAnimationFrame(animate);
    }

    // Public methods
    return {
        init,
        stop: () => cancelAnimationFrame(animationId)
    };
})();

// ==================== PORTFOLIO MODULE ====================
const Portfolio = (() => {
    const portfolioData = [
        { title: 'Chromatic Dreams', desc: 'Abstract exploration of color theory' },
        { title: 'Geometric Chaos', desc: 'Structured randomness in form' },
        { title: 'Fluid Emotions', desc: 'Organic shapes and movement' },
        { title: 'Digital Wilderness', desc: 'Nature meets technology' },
        { title: 'Neon Horizons', desc: 'Vibrant futuristic landscapes' },
        { title: 'Fragmented Reality', desc: 'Deconstructed perspectives' },
        { title: 'Cosmic Dance', desc: 'Celestial abstract interpretation' },
        { title: 'Urban Pulse', desc: 'City life in abstract form' },
        { title: 'Ethereal Whispers', desc: 'Soft gradients and mystery' }
    ];

    // Generate placeholder art with canvas
    function generatePlaceholder(width, height, seed) {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width;
        tempCanvas.height = height;
        const ctx = tempCanvas.getContext('2d');

        // Create abstract gradient background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        const hue1 = (seed * 137.5) % 360;
        const hue2 = (hue1 + 120) % 360;
        gradient.addColorStop(0, `hsl(${hue1}, 70%, 50%)`);
        gradient.addColorStop(1, `hsl(${hue2}, 70%, 30%)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Add abstract shapes
        for (let i = 0; i < 5; i++) {
            const x = (seed * i * 100) % width;
            const y = (seed * i * 150) % height;
            const size = 50 + (seed * i * 10) % 100;
            
            ctx.fillStyle = `hsla(${(hue1 + i * 30) % 360}, 80%, 60%, 0.3)`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }

        return tempCanvas.toDataURL();
    }

    // Create portfolio item element
    function createPortfolioItem(item, index) {
        const div = document.createElement('div');
        div.className = 'portfolio-item';
        div.setAttribute('role', 'article');
        div.setAttribute('aria-label', `${item.title}: ${item.desc}`);

        const img = document.createElement('img');
        img.src = generatePlaceholder(600, 600, index + 1);
        img.alt = item.title;
        img.loading = 'lazy';

        const overlay = document.createElement('div');
        overlay.className = 'portfolio-overlay';
        overlay.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        `;

        div.appendChild(img);
        div.appendChild(overlay);

        return div;
    }

    // Render portfolio grid
    function render() {
        const container = document.getElementById('portfolio-container');
        portfolioData.forEach((item, index) => {
            container.appendChild(createPortfolioItem(item, index));
        });
    }

    return { render };
})();

// ==================== SCROLL ANIMATION MODULE ====================
const ScrollAnimations = (() => {
    function init() {
        const sections = document.querySelectorAll('section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(section);
        });
    }

    return { init };
})();

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    AbstractCanvas.init();
    Portfolio.render();
    ScrollAnimations.init();
});

// Handle window resize
window.addEventListener('resize', () => {
    AbstractCanvas.init();
});