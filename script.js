document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }));

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Initial check for elements in view on load
    setTimeout(() => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight) {
                element.classList.add('active');
            }
        });
    }, 100);

    // --- Dynamic Data from Admin Panel (LocalStorage) ---
    const INITIAL_DATA = {
        products: [
            { id: 1, title: 'The Blueprint', desc: 'Drafting the perfect blouse pattern.', img: 'assets/pattern.png' },
            { id: 2, title: 'The Masterpiece', desc: 'A beautifully finished, custom-tailored blouse.', img: 'assets/blouse.png' }
        ],
        theme: 'default'
    };

    const store = JSON.parse(localStorage.getItem('manoj_store')) || INITIAL_DATA;

    // Apply Theme
    if (store.theme && store.theme !== 'default') {
        document.documentElement.setAttribute('data-theme', store.theme);
    } else {
        document.documentElement.removeAttribute('data-theme');
    }

    // Render Portfolio
    const portfolioContainer = document.getElementById('portfolio-grid-container');
    if (portfolioContainer && store.products) {
        portfolioContainer.innerHTML = ''; // Clear fallback
        store.products.forEach(p => {
            const item = document.createElement('div');
            item.className = 'portfolio-item';
            item.innerHTML = `
                <div class="image-wrapper">
                    <img src="${p.img}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/400x400?text=Image+Not+Found'">
                    <div class="item-overlay">
                        <h3>${p.title}</h3>
                        <p>${p.desc}</p>
                    </div>
                </div>
            `;
            portfolioContainer.appendChild(item);
        });
    }
});
