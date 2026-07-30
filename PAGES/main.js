/**
 * Main Application Script
 * Modular, vanilla JavaScript handling interactive UI components.
 */

document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initProjectFilters();
    initContactForm();
    initDynamicYear();
});

/* ==========================================================================
   1. ACTIVE NAVIGATION LINK HIGHLIGHTER
   ========================================================================== */
function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
            link.style.color = 'var(--text-main)';
            link.style.borderBottom = '2px solid var(--accent-gold)';
            link.style.paddingBottom = '4px';
        }
    });
}

/* ==========================================================================
   2. INTERACTIVE PROJECT FILTERING (Projects Page)
   ========================================================================== */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    if (!filterButtons.length || !projectItems.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update Active Filter Button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.textContent.trim().toLowerCase();

            // Filter Projects Grid
            projectItems.forEach(item => {
                const category = item.dataset.category ? item.dataset.category.toLowerCase() : 'all';

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });
}

/* ==========================================================================
   3. CONTACT FORM VALIDATION & SUBMISSION (Contact Page)
   ========================================================================== */
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const submitBtn = contactForm.querySelector('.btn-submit');

        // Simple Front-End Validation
        if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
            alert('Please fill in all required fields.');
            return;
        }

        // Simulate Loading State
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            // Simulate Async API Call (Replace timeout with fetch/axios endpoint)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Success UI Feedback
            contactForm.reset();
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.backgroundColor = '#22c55e'; // Green success state

            setTimeout(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.style.backgroundColor = 'var(--accent-gold)';
                submitBtn.disabled = false;
            }, 3000);

        } catch (error) {
            alert('Something went wrong. Please try again.');
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

/* ==========================================================================
   4. DYNAMIC FOOTER YEAR
   ========================================================================== */
function initDynamicYear() {
    const footerText = document.querySelector('footer p');
    if (!footerText) return;

    const currentYear = new Date().getFullYear();
    footerText.innerHTML = `&copy; ${currentYear} HEINRICH | AI TECH EXPERTISE`;
}