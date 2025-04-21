document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
                // Clear existing beans
                const existingBeans = page.querySelectorAll('.coffee-bean');
                existingBeans.forEach(bean => bean.remove());
            });
            
            // Show target page at the top
            window.scrollTo(0, 0);
            document.getElementById(targetPage).classList.add('active');
            
            // Create beans for the active page
            createCoffeeBeans(document.getElementById(targetPage));
            
            // Trigger animations based on page
            if (targetPage === 'products') {
                animateProducts();
            } else if (targetPage === 'contact') {
                document.querySelector('.contact-form').classList.add('active');
            } else if (targetPage === 'about') {
                document.querySelector('.about-content').classList.add('active');
            }
        });
    });

    // Create floating coffee beans for a specific page
    function createCoffeeBeans(pageElement) {
        const beanCount = 15;
        
        for (let i = 0; i < beanCount; i++) {
            const bean = document.createElement('div');
            bean.classList.add('coffee-bean');
            
            // Random position
            const leftPos = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 5 + Math.random() * 10;
            const size = 10 + Math.random() * 15;
            
            bean.style.left = `${leftPos}%`;
            bean.style.bottom = `-20px`;
            bean.style.width = `${size}px`;
            bean.style.height = `${size * 0.7}px`;
            bean.style.animationDelay = `${delay}s`;
            bean.style.animationDuration = `${duration}s`;
            
            pageElement.appendChild(bean);
        }
    }

    // Animate products on page load
    function animateProducts() {
        const sectionTitle = document.querySelector('#products .section-title');
        const productItems = document.querySelectorAll('.product-item');
        
        // Animate section title
        setTimeout(() => {
            sectionTitle.style.animation = 'titleEntrance 1s ease-out forwards';
        }, 100);
        
        // Animate product items with delays
        productItems.forEach(item => {
            const delay = parseFloat(item.getAttribute('data-delay')) * 1000;
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                item.style.animation = 'fadeInUp 1s ease forwards';
            }, delay);
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('شكرًا لتواصلكم معنا! سنرد عليكم في أقرب وقت ممكن.');
            this.reset();
        });
    }

    // Initial animations
    createCoffeeBeans(document.getElementById('home'));
    
    // Add hover effect to product items
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 0 30px rgba(212, 167, 98, 0.8)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 0 20px rgba(212, 167, 98, 0.3)';
        });
    });
});