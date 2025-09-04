// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Product card animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(30px)';
        stat.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(stat);
    });

    // Animate contact methods
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach((method, index) => {
        method.style.opacity = '0';
        method.style.transform = 'translateX(-30px)';
        method.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(method);
    });
});

// Product quick view functionality
document.querySelectorAll('.product-card').forEach(card => {
    const quickViewBtn = card.querySelector('.btn-primary');
    const productInfo = card.querySelector('.product-info');
    
    quickViewBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create modal overlay
        const modal = document.createElement('div');
        modal.classList.add('modal-overlay');
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-product">
                    <div class="modal-image">
                        <img src="${card.querySelector('img').src}" alt="${card.querySelector('h3').textContent}">
                    </div>
                    <div class="modal-info">
                        <h2>${card.querySelector('h3').textContent}</h2>
                        <p>${card.querySelector('p').textContent}</p>
                        <div class="modal-features">
                            ${card.querySelector('.product-features').innerHTML}
                        </div>
                        <div class="modal-actions">
                            <a href="https://wa.me/2349067633301?text=Hi! I'm interested in the ${card.querySelector('h3').textContent} lip gloss" class="btn btn-primary" target="_blank">
                                <i class="fab fa-whatsapp"></i>
                                Order on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close modal functionality
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('close-modal')) {
                document.body.removeChild(modal);
                document.body.style.overflow = '';
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    });
});

// Add modal styles dynamically
const modalStyles = `
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .modal-content {
        background: white;
        border-radius: 20px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        transform: scale(0.7);
        transition: transform 0.3s ease;
    }
    
    .close-modal {
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 30px;
        cursor: pointer;
        color: #999;
        z-index: 1;
    }
    
    .close-modal:hover {
        color: #e91e63;
    }
    
    .modal-product {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 2rem;
    }
    
    .modal-image img {
        width: 100%;
        border-radius: 15px;
    }
    
    .modal-info h2 {
        color: #e91e63;
        margin-bottom: 1rem;
    }
    
    .modal-info p {
        margin-bottom: 1.5rem;
        line-height: 1.6;
    }
    
    .modal-features {
        margin-bottom: 2rem;
    }
    
    .modal-features span {
        display: block;
        margin-bottom: 0.5rem;
    }
    
    @media (max-width: 768px) {
        .modal-product {
            grid-template-columns: 1fr;
            padding: 1.5rem;
        }
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-bg-elements');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.classList.add('loader');
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <img src="attached_assets/generated_images/Glowz_&_Go_cosmetics_logo_ba8d4700.png" alt="Loading">
            </div>
            <div class="loader-text">Glowz & Go</div>
            <div class="loader-spinner"></div>
        </div>
    `;
    
    const loaderStyles = `
        .loader {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, #f8bbd9, #d1c4e9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            opacity: 1;
            transition: opacity 0.5s ease;
        }
        
        .loader-content {
            text-align: center;
        }
        
        .loader-logo img {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            margin-bottom: 1rem;
            animation: pulse 2s infinite;
        }
        
        .loader-text {
            font-size: 1.5rem;
            font-weight: 700;
            background: linear-gradient(135deg, #e91e63, #9c27b0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 1rem;
        }
        
        .loader-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid rgba(233, 30, 99, 0.1);
            border-left: 4px solid #e91e63;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto;
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    const loaderStyleSheet = document.createElement('style');
    loaderStyleSheet.textContent = loaderStyles;
    document.head.appendChild(loaderStyleSheet);
    
    document.body.appendChild(loader);
    
    // Remove loader after 2 seconds
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(loader)) {
                document.body.removeChild(loader);
            }
        }, 500);
    }, 2000);
});

// Add cursor trail effect (optional enhancement)
document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.classList.add('cursor-trail');
    trail.style.cssText = `
        position: fixed;
        top: ${e.clientY}px;
        left: ${e.clientX}px;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, #e91e63, transparent);
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.6;
        transform: translate(-50%, -50%);
        animation: trailFade 0.8s ease-out forwards;
        z-index: 9999;
    `;
    
    document.body.appendChild(trail);
    
    // Remove trail after animation
    setTimeout(() => {
        if (document.body.contains(trail)) {
            document.body.removeChild(trail);
        }
    }, 800);
});

// Add trail fade animation
const trailStyles = `
    @keyframes trailFade {
        0% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); }
    }
`;

const trailStyleSheet = document.createElement('style');
trailStyleSheet.textContent = trailStyles;
document.head.appendChild(trailStyleSheet);