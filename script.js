document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav-open');
            mobileMenuToggle.classList.toggle('is-active'); // For animated hamburger icon
        });

        // Close menu when a link is clicked (optional, but good for UX)
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('nav-open')) {
                    mainNav.classList.remove('nav-open');
                    mobileMenuToggle.classList.remove('is-active');
                }
            });
        });
    }

    // 2. Bespoke Dream Request Form Handling
    const bespokeDreamForm = document.getElementById('bespoke-dream-form');
    const bespokeSuccessMessage = document.getElementById('bespoke-success-message');

    if (bespokeDreamForm && bespokeSuccessMessage) {
        bespokeDreamForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const dreamTheme = document.getElementById('dream-theme')?.value;
            const occasion = document.getElementById('occasion')?.value;
            const emotionsDesired = Array.from(document.querySelectorAll('input[name="emotions"]:checked'))
                                    .map(cb => cb.value).join(', ') || 'None selected';
            const dreamDuration = document.getElementById('dream-duration')?.value;
            const specialRequests = document.getElementById('special-requests')?.value;
            const contactEmail = document.getElementById('contact-email-bespoke')?.value;


            // In a real application, this data would be sent to a server.
            // For this client-side example, we just display a success message.
            console.log('Bespoke Dream Request Submitted:', {
                dreamTheme,
                occasion,
                emotionsDesired,
                dreamDuration,
                specialRequests,
                contactEmail
            });

            bespokeSuccessMessage.textContent = `Your request for a "${dreamTheme}" dream has been received! We'll craft something truly magical for you, ${contactEmail ? 'and you\'ll hear from us at ' + contactEmail : ''}.`;
            bespokeSuccessMessage.style.display = 'block';
            bespokeSuccessMessage.style.color = 'green';

            // Clear the form fields after submission
            bespokeDreamForm.reset();

            // Hide message after a few seconds
            setTimeout(() => {
                bespokeSuccessMessage.style.display = 'none';
            }, 7000);
        });
    }

    // 3. Monthly Dream Subscription Form Handling
    const subscribeForm = document.getElementById('subscribe-form');
    const subscribeSuccessMessage = document.getElementById('subscribe-success-message');

    if (subscribeForm && subscribeSuccessMessage) {
        subscribeForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const subscribeEmail = document.getElementById('subscribe-email')?.value;

            // In a real application, this data would be sent to a server.
            console.log('Subscription Request Submitted:', { subscribeEmail });

            subscribeSuccessMessage.textContent = `Welcome to the Dream Weaver's Guild! You'll receive your first monthly dream delivery at ${subscribeEmail} soon.`;
            subscribeSuccessMessage.style.display = 'block';
            subscribeSuccessMessage.style.color = 'green';

            // Clear the form field
            subscribeForm.reset();

            // Hide message after a few seconds
            setTimeout(() => {
                subscribeSuccessMessage.style.display = 'none';
            }, 7000);
        });
    }

    // 4. Dream Category Filtering/Display (Simplified)
    const dreamCategoryButtons = document.querySelectorAll('.category-filter-btn');
    const dreamListContainer = document.getElementById('dream-list-container'); // Assuming a container for dream items

    // Mock Dream Data (replace with actual data fetching in a real app)
    const mockDreams = [
        { id: 'dream1', name: 'Lucid Adventure: Sky Pirate Pursuit', category: 'lucid', description: 'Soar through cloud cities, battling airships and discovering ancient treasures.' },
        { id: 'dream2', name: 'Relaxing Slumberscape: Whispering Forest', category: 'relaxation', description: 'Drift into serene sleep amidst the gentle rustle of leaves and soft forest light.' },
        { id: 'dream3', name: 'Creative Spark: Inventor\'s Revelation', category: 'creative', description: 'Unlock ingenious solutions and inspired designs for your waking projects.' },
        { id: 'dream4', name: 'Lucid Adventure: Deep Sea Exploration', category: 'lucid', description: 'Explore bioluminescent depths, encounter mythical creatures, and find sunken cities.' },
        { id: 'dream5', name: 'Relaxing Slumberscape: Starlit Desert', category: 'relaxation', description: 'Experience profound tranquility under a vast, silent, star-studded desert sky.' },
        { id: 'dream6', name: 'Learning Boost: Language Fluency Journey', category: 'learning', description: 'Subconsciously reinforce language skills through immersive dream scenarios.' }
    ];

    const renderDreams = (filterCategory = 'all') => {
        if (!dreamListContainer) return;

        dreamListContainer.innerHTML = ''; // Clear current dreams

        const filteredDreams = filterCategory === 'all'
            ? mockDreams
            : mockDreams.filter(dream => dream.category === filterCategory);

        if (filteredDreams.length === 0) {
            dreamListContainer.innerHTML = '<p class="no-dreams-message">No dreams found for this category.</p>';
            return;
        }

        filteredDreams.forEach(dream => {
            const dreamCard = document.createElement('div');
            dreamCard.classList.add('dream-card');
            dreamCard.setAttribute('data-category', dream.category);
            dreamCard.innerHTML = `
                <h3>${dream.name}</h3>
                <p><strong>Category:</strong> ${dream.category.charAt(0).toUpperCase() + dream.category.slice(1)}</p>
                <p>${dream.description}</p>
                <button class="buy-dream-btn">Order Dream</button>
            `;
            dreamListContainer.appendChild(dreamCard);
        });
    };

    if (dreamCategoryButtons.length > 0) {
        // Initial render of all dreams
        renderDreams('all');

        dreamCategoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                dreamCategoryButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to the clicked button
                button.classList.add('active');

                const category = button.dataset.category; // e.g., 'lucid', 'relaxation', 'all'
                renderDreams(category);
            });
        });
    }


    // 5. Simple Scroll Animation (Fade-in elements)
    const fadeInSections = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the item is visible
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    fadeInSections.forEach(section => {
        fadeInObserver.observe(section);
    });

    // Add a simple effect for hero section or main header (example)
    const heroTitle = document.querySelector('.hero-content h1');
    const heroSubtitle = document.querySelector('.hero-content p');
    const heroButton = document.querySelector('.hero-content .cta-button');

    if (heroTitle) {
        heroTitle.style.opacity = 0;
        heroTitle.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroTitle.style.opacity = 1;
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    if (heroSubtitle) {
        heroSubtitle.style.opacity = 0;
        heroSubtitle.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroSubtitle.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroSubtitle.style.opacity = 1;
            heroSubtitle.style.transform = 'translateY(0)';
        }, 600);
    }
    if (heroButton) {
        heroButton.style.opacity = 0;
        heroButton.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroButton.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroButton.style.opacity = 1;
            heroButton.style.transform = 'translateY(0)';
        }, 900);
    }

});