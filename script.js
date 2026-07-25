/* ==========================================================================
   PERSISTENT THEME TOGGLE (Light / Dark Mode)
   ========================================================================= */
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Check system preference or cached preference
const cachedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (cachedTheme === 'dark' || (!cachedTheme && systemDark)) {
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
    themeIcon.className = 'fa-solid fa-sun';
} else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    themeIcon.className = 'fa-solid fa-moon';
}

themeToggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('light-mode')) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        themeIcon.className = 'fa-solid fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
        themeIcon.className = 'fa-solid fa-moon';
        localStorage.setItem('theme', 'light');
    }
});

/* ==========================================================================
   AUTO-TYPING TEXT ANIMATION
   ========================================================================== */
const typingElement = document.getElementById('typing-text');
const roles = [
    'Full Stack MERN Developer.',
    'Freelancer Web Architect.',
    'Database & API Optimizer.',
    'WordPress Theme Customizer.'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Delete faster
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100; // Normal typing speed
    }

    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1500; // Pause at the end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 300; // Pause before starting next word
    }

    setTimeout(typeEffect, typingSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    // Start typing effect
    typeEffect();

    // Check if user still needs to replace the Web3Forms default placeholder key
    const form = document.getElementById('contact-form');
    const accessKeyInput = form.querySelector('input[name="access_key"]');
    if (accessKeyInput && accessKeyInput.value === '9364cccd-8e79-444a-b141-40c60d626a50') {
        setTimeout(() => {
            document.getElementById('setup-modal').classList.add('active');
        }, 1500);
    }
});

// Close setup modal
document.getElementById('close-modal-btn').addEventListener('click', () => {
    document.getElementById('setup-modal').classList.remove('active');
});

/* ==========================================================================
   MOBILE RESPONSIVE NAVIGATION MENU
   ========================================================================== */
const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar');

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuBtn.classList.toggle('open');

    // Transform hamburger bars to "X"
    const bars = menuBtn.querySelectorAll('.bar');
    if (menuBtn.classList.contains('open')) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Close navbar when any link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuBtn.classList.remove('open');
        const bars = menuBtn.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    });
});

/* ==========================================================================
   SCROLL TRACKING (Navbar active state, Scroll Indicator, Header Shadow)
   ========================================================================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const scrollIndicator = document.getElementById('scroll-indicator');

window.addEventListener('scroll', () => {
    // Scroll progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollIndicator.style.width = scrolled + '%';

    // Header shadow on scroll
    const header = document.querySelector('.glass-header');
    if (window.scrollY > 20) {
        header.style.boxShadow = '0 10px 20px -10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }

    // Navbar active links tracker
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ==========================================================================
   DYNAMIC PROJECTS FILTERING
   ========================================================================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle active button
        filterButtons.forEach(button => button.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.getAttribute('data-filter');

        // Show/hide matching cards with smooth fade-in
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (filterVal === 'all' || cardCategory === filterVal) {
                card.style.display = 'flex';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 250);
            }
        });
    });
});

/* ==========================================================================
   CONTACT FORM SUBMISSION (Web3Forms API Integration)
   ========================================================================== */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('form-submit-btn');
const submitBtnText = submitBtn.querySelector('span');
const submitBtnIcon = submitBtn.querySelector('i');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate if the access key is still default placeholder
    const accessKey = contactForm.querySelector('input[name="access_key"]').value;
    if (accessKey === '9364cccd-8e79-444a-b141-40c60d626a50') {
        formStatus.className = 'form-status error';
        formStatus.textContent = '❌ Form configuration incomplete. Please update index.html with a valid Web3Forms access key.';
        document.getElementById('setup-modal').classList.add('active');
        return;
    }

    // Update Button State to loading
    submitBtn.disabled = true;
    submitBtnText.textContent = 'Sending Message...';
    submitBtnIcon.className = 'fa-solid fa-circle-notch fa-spin';

    const formData = new FormData(contactForm);
    const json = JSON.stringify(Object.fromEntries(formData));

    // Perform Async Form Post
    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
        .then(async (response) => {
            let res = await response.json();
            if (response.status == 200) {
                formStatus.className = 'form-status success';
                formStatus.textContent = '🎉 Thank you! Your message has been sent successfully. I will get back to you shortly.';
                contactForm.reset(); // clear form inputs
            } else {
                formStatus.className = 'form-status error';
                formStatus.textContent = '❌ ' + (res.message || 'Something went wrong. Please try again.');
            }
        })
        .catch(error => {
            formStatus.className = 'form-status error';
            formStatus.textContent = '❌ Network error. Please check your internet connection and try again.';
            console.error(error);
        })
        .then(() => {
            // Reset Button State
            submitBtn.disabled = false;
            submitBtnText.textContent = 'Send Message';
            submitBtnIcon.className = 'fa-solid fa-paper-plane';

            // Auto scroll to status message
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
});
