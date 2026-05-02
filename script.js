document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            body.removeAttribute('data-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Load saved theme
    if (localStorage.getItem('theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    // 2. Mobile Menu Toggle
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.querySelector('.nav-links');

    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.querySelector('i').classList.replace('fa-times', 'fa-bars');
        });
    });

    // --- Services Modal Logic ---
    const serviceData = {
        savings: {
            title: "Savings Account",
            image: "savings.png",
            interest: "4.5% p.a.",
            features: ["High interest rates", "Zero maintenance fees", "Monthly interest payout"],
            benefits: ["Instant liquidity", "Free debit card", "Personalized financial goals"],
            eligibility: ["Citizens age 18+", "Minimum deposit $100", "Identity proof required"]
        },
        current: {
            title: "Current Account",
            image: "current.png",
            interest: "0.5% p.a.",
            features: ["Unlimited transactions", "Overdraft facility", "Dedicated relationship manager"],
            benefits: ["Business integrations", "Global wire transfers", "Free cheque books"],
            eligibility: ["Individual or Business", "Initial deposit $500", "KYC documentation"]
        },
        loans: {
            title: "Loans & Credit",
            image: null, // Uses gradient
            icon: "fa-hand-holding-usd",
            interest: "starting at 8.9%",
            features: ["Collateral-free options", "Flexible repayment terms", "Minimal documentation"],
            benefits: ["Fast disbursement", "Low processing fees", "Top-up loan facility"],
            eligibility: ["Stable income source", "Credit score 700+", "Age 21 to 60"]
        },
        online: {
            title: "Digital Banking",
            image: null, // Uses gradient
            icon: "fa-mobile-alt",
            interest: "App Exclusive Perks",
            features: ["Biometric security", "Instant bill payments", "24/7 AI-powered support"],
            benefits: ["Real-time alerts", "Virtual credit cards", "Budgeting tools"],
            eligibility: ["Any SmartBank account holder", "Smartphone with iOS/Android", "Internet access"]
        }
    };

    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('modalBody');
    const closeModal = document.querySelector('.close-modal');

    function openServiceModal(serviceKey) {
        const data = serviceData[serviceKey];
        if (!data) return;

        let headerHTML = '';
        if (data.image) {
            headerHTML = `<img src="${data.image}" class="modal-header-img" alt="${data.title}">`;
        } else {
            const gradientClass = serviceKey === 'loans' ? 'loan-gradient-bg' : 'online-gradient-bg';
            headerHTML = `<div class="${gradientClass}" style="height: 250px;"><i class="fas ${data.icon}"></i></div>`;
        }

        modalBody.innerHTML = `
            ${headerHTML}
            <div class="modal-body-content">
                <h2>${data.title}</h2>
                <div class="modal-details-grid">
                    <div class="detail-item">
                        <h4><i class="fas fa-star"></i> Key Features</h4>
                        <ul>${data.features.map(f => `<li>${f}</li>`).join('')}</ul>
                    </div>
                    <div class="detail-item">
                        <h4><i class="fas fa-gift"></i> Major Benefits</h4>
                        <ul>${data.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
                    </div>
                    <div class="detail-item">
                        <h4><i class="fas fa-user-check"></i> Eligibility</h4>
                        <ul>${data.eligibility.map(e => `<li>${e}</li>`).join('')}</ul>
                    </div>
                    <div class="detail-item">
                        <h4><i class="fas fa-percentage"></i> Interest Rate</h4>
                        <p class="interest-rate">${data.interest}</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary apply-now">Apply Now</button>
                </div>
            </div>
        `;

        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent scroll

        // Apply Now action
        modalBody.querySelector('.apply-now').addEventListener('click', () => {
            alert(`Redirecting to ${data.title} application form...`);
            closeServiceModal();
        });
    }

    function closeServiceModal() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    // Event Listeners for Service Cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const serviceKey = card.getAttribute('data-service');
            openServiceModal(serviceKey);
        });
    });

    closeModal.addEventListener('click', closeServiceModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeServiceModal();
    });

    // 3. Login Form Validation (rest of existing code...)
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (username === '' || password === '') {
            alert('Please enter both username and password.');
        } else {
            alert('Login successful! Redirecting to dashboard...');
            loginForm.reset();
        }
    });

    // 4. Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields.');
        } else if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
        } else {
            alert('Thank you, ' + name + '! Your message has been sent successfully. Our team will contact you shortly.');
            contactForm.reset();
        }
    });

    // Email helper function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    }

    // 5. Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '1rem 0';
            header.style.boxShadow = 'none';
        }
    });
});
