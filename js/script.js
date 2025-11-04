// Mobile Navigation Toggle
// Hide loader when page is loaded
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 500);
    }
});

// Search toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchContainer = document.querySelector('.search-container');
    
    if (searchToggle && searchContainer) {
        searchToggle.addEventListener('click', function(e) {
            e.preventDefault();
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchContainer.querySelector('.search-input').focus();
            }
        });
    }
});

// Pagination: Products and Collections
document.addEventListener('DOMContentLoaded', function() {
    const setupPagination = ({
        cardSelector,
        paginationSelector,
        pageLinkSelector,
        activeClass = 'active',
        pageParam = 'page'
    }) => {
        const cards = Array.from(document.querySelectorAll(cardSelector));
        const pagination = document.querySelector(paginationSelector);
        if (!cards.length || !pagination) return;

        const links = Array.from(pagination.querySelectorAll(pageLinkSelector));
        const numericLinks = links.filter(el => /\d+/.test(el.textContent.trim()));
        const totalItems = cards.length;
        const totalPagesFromLinks = Math.max(1, numericLinks.length);
        const itemsPerPage = Math.ceil(totalItems / totalPagesFromLinks);
        const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

        const setActive = (page) => {
            links.forEach(el => el.classList.remove(activeClass));
            const target = numericLinks.find(el => parseInt(el.textContent.trim()) === page);
            if (target) target.classList.add(activeClass);
        };

        const renderPage = (page) => {
            const current = Math.min(Math.max(1, page), totalPages);
            const start = (current - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            cards.forEach((card, idx) => {
                card.style.display = (idx >= start && idx < end) ? '' : 'none';
            });

            // Update URL without reload
            const url = new URL(window.location.href);
            url.searchParams.set(pageParam, String(current));
            window.history.replaceState({}, '', url);
            setActive(current);
            return current;
        };

        // Bind numeric links
        numericLinks.forEach(el => {
            const n = parseInt(el.textContent.trim());
            el.addEventListener('click', (e) => {
                e.preventDefault();
                renderPage(n);
            });
        });

        // Bind chevrons (next/prev)
        links.filter(el => el.querySelector('i.fas.fa-chevron-right')).forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const current = parseInt(new URL(window.location.href).searchParams.get(pageParam)) || 1;
                renderPage(Math.min(current + 1, totalPages));
            });
        });
        links.filter(el => el.querySelector('i.fas.fa-chevron-left')).forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const current = parseInt(new URL(window.location.href).searchParams.get(pageParam)) || 1;
                renderPage(Math.max(current - 1, 1));
            });
        });

        // Initial page from URL (or default 1)
        const initialPage = parseInt(new URL(window.location.href).searchParams.get(pageParam)) || 1;
        renderPage(initialPage);
    };

    // Products page
    setupPagination({
        cardSelector: '.product-grid .product-card, main .product-card',
        paginationSelector: '.pagination',
        pageLinkSelector: '.pagination-item, .pagination a',
        activeClass: 'active',
        pageParam: 'page'
    });

    // Collections page
    setupPagination({
        cardSelector: 'main .product-card',
        paginationSelector: 'main .pagination',
        pageLinkSelector: 'a',
        activeClass: 'active',
        pageParam: 'page'
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Button click animation
    const allButtons = document.querySelectorAll('.btn, .btn-small');
    allButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.add('btn-click-animation');
            this.addEventListener('animationend', () => {
                this.classList.remove('btn-click-animation');
            }, { once: true });
        });
    });

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navIcons = document.querySelector('.nav-icons');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            // Toggle navigation menu
            navLinks.classList.toggle('active');
            navIcons.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Add scroll animation class to elements
    const sections = document.querySelectorAll('.featured-products, .categories, .newsletter, .testimonials');
    sections.forEach(section => {
        section.classList.add('scroll-animation');
    });
    
    // Add scroll animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Check if element is in viewport and add active class
    function checkScroll() {
        const elements = document.querySelectorAll('.scroll-animation');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('active');
            }
        });
    }
    
    // Initial check on page load
    checkScroll();
    
    // Check on scroll
    window.addEventListener('scroll', checkScroll);
    
    // Product Quick View
    const quickViewButtons = document.querySelectorAll('.btn-small');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would open a modal with product details
            alert('Quick view functionality would open a product modal here.');
        });
    });
    
    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value) {
                alert(`Thank you for subscribing with: ${emailInput.value}`);
                emailInput.value = '';
            }
        });
    }
    
    // Add to Cart Animation
    const cartIcon = document.querySelector('.fa-shopping-bag');
    const cartCount = document.querySelector('.cart-count');
    
    if (cartIcon && cartCount) {
        // Simulate adding products to cart when clicking on product cards
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            card.addEventListener('click', function() {
                // Update cart count
                let currentCount = parseInt(cartCount.textContent);
                cartCount.textContent = currentCount + 1;
                
                // Animate cart icon
                cartIcon.classList.add('pulse');
                setTimeout(() => {
                    cartIcon.classList.remove('pulse');
                }, 500);
            });
        });
    }
    
    // Image Lazy Loading
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.src;
                    observer.unobserve(image);
                }
            });
        });
        
        images.forEach(img => {
            if (img.dataset.src) {
                imageObserver.observe(img);
            }
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation class to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 50) {
                element.classList.add('animated');
            }
        });
    };
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on page load
    animateOnScroll();
});

// Add CSS class for animation
document.addEventListener('DOMContentLoaded', function() {
    // Add pulse animation for cart icon
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        .pulse {
            animation: pulse 0.5s ease-in-out;
        }
        
        .nav-links.active, .nav-icons.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: var(--light-bg);
            padding: 1rem;
            box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
        }
        
        .hamburger.active .line:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active .line:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active .line:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }
        
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-on-scroll.animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
document.head.appendChild(style);

    // Add animate-on-scroll class to elements
    document.querySelectorAll('.section-title, .product-card, .collection-card').forEach(el => {
        el.classList.add('animate-on-scroll');
    });
});

// Cart & Contact toggles
document.addEventListener('DOMContentLoaded', function() {
    // Helper: create overlay element
    const createOverlay = (id) => {
        const overlay = document.createElement('div');
        overlay.className = 'panel-overlay';
        overlay.id = id;
        document.body.appendChild(overlay);
        return overlay;
    };

    // Helper: create side panel
    const createPanel = (id, title, bodyHTML) => {
        const panel = document.createElement('div');
        panel.className = 'side-panel';
        panel.id = id;
        panel.innerHTML = `
            <div class="panel-header">
                <div class="panel-title">${title}</div>
                <button class="panel-close" aria-label="Close">&times;</button>
            </div>
            <div class="panel-body">${bodyHTML}</div>
            <div class="panel-footer"></div>
        `;
        document.body.appendChild(panel);
        return panel;
    };

    // Create Cart panel if not exists
    let cartOverlay = document.getElementById('cartOverlay');
    let cartPanel = document.getElementById('cartPanel');
    if (!cartOverlay) cartOverlay = createOverlay('cartOverlay');
    if (!cartPanel) {
        cartPanel = createPanel(
            'cartPanel',
            'Your Cart',
            `<div class="cart-empty">Your cart is empty.</div>
             <div class="cart-actions" style="margin-top:1rem;">
                <a href="products.html" class="btn">Browse Products</a>
             </div>`
        );
        const footer = cartPanel.querySelector('.panel-footer');
        footer.innerHTML = `<a href="#" class="btn" style="width:100%;">Checkout</a>`;
    }

    // Create Contact quick panel if not exists
    let contactOverlay = document.getElementById('contactOverlay');
    let contactPanel = document.getElementById('contactPanel');
    if (!contactOverlay) contactOverlay = createOverlay('contactOverlay');
    if (!contactPanel) {
        contactPanel = createPanel(
            'contactPanel',
            'Quick Contact',
            `<form id="quickContactForm">
                <div style="margin-bottom:.75rem;">
                    <label for="qc_name">Name</label>
                    <input id="qc_name" type="text" class="form-control" required />
                </div>
                <div style="margin-bottom:.75rem;">
                    <label for="qc_email">Email</label>
                    <input id="qc_email" type="email" class="form-control" required />
                </div>
                <div style="margin-bottom:.75rem;">
                    <label for="qc_message">Message</label>
                    <textarea id="qc_message" class="form-control" rows="4" required></textarea>
                </div>
                <div style="display:flex; gap:.5rem;">
                    <button type="submit" class="btn">Send</button>
                    <a href="contact.html" class="btn" style="background:transparent; border:1px solid rgba(255,255,255,.3);">Go to Contact Page</a>
                </div>
            </form>`
        );
    }

    // Toggle helpers
    const openPanel = (panel, overlay) => {
        panel.classList.add('active');
        overlay.classList.add('active');
        // prevent body scroll
        document.body.style.overflow = 'hidden';
    };
    const closePanel = (panel, overlay) => {
        panel.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Bind cart icon toggle
    const cartIconEl = document.querySelector('.fa-shopping-bag');
    if (cartIconEl) {
        const cartAnchor = cartIconEl.closest('a') || cartIconEl;
        cartAnchor.addEventListener('click', (e) => {
            e.preventDefault();
            if (!cartPanel.classList.contains('active')) {
                openPanel(cartPanel, cartOverlay);
            } else {
                closePanel(cartPanel, cartOverlay);
            }
        });
    }

    // Close handlers for cart
    cartOverlay.addEventListener('click', () => closePanel(cartPanel, cartOverlay));
    cartPanel.querySelector('.panel-close').addEventListener('click', () => closePanel(cartPanel, cartOverlay));

    // Bind contact link toggle (intercept Contact link)
    const contactLink = Array.from(document.querySelectorAll('.nav-links a'))
        .find(a => a.getAttribute('href') === 'contact.html');
    if (contactLink) {
        contactLink.addEventListener('click', (e) => {
            e.preventDefault();
            openPanel(contactPanel, contactOverlay);
        });
    }

    // Close handlers for contact
    contactOverlay.addEventListener('click', () => closePanel(contactPanel, contactOverlay));
    contactPanel.querySelector('.panel-close').addEventListener('click', () => closePanel(contactPanel, contactOverlay));

    // Quick contact form submission
    const qcForm = contactPanel.querySelector('#quickContactForm');
    qcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('qc_name').value;
        alert(`Thanks, ${name}! We will contact you soon.`);
        qcForm.reset();
        closePanel(contactPanel, contactOverlay);
    });

    // Escape key closes any open panel
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (cartPanel.classList.contains('active')) closePanel(cartPanel, cartOverlay);
            if (contactPanel.classList.contains('active')) closePanel(contactPanel, contactOverlay);
        }
    });
});