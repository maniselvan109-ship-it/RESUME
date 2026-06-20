document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // THEME TOGGLE STATE MANAGEMENT
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ==========================================
    // SKILL BAR VIEWPORT TRIGGER ANIMATION
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const animateSkillBars = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const level = bar.getAttribute('data-level');
                bar.style.width = level;
                observer.unobserve(bar);
            }
        });
    };

    const skillObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const skillObserver = new IntersectionObserver(animateSkillBars, skillObserverOptions);
    skillBars.forEach(bar => skillObserver.observe(bar));

    // ==========================================
    // PORTFOLIO CAROUSEL & FILTERING SYSTEM
    // ==========================================
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let currentIndex = 0;
    const itemWidth = 280; // item width (260px) + gap (20px)

    function updateCarousel() {
        const visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        const containerWidth = track.parentElement.clientWidth;
        const totalWidth = visibleItems.length * itemWidth - 20;
        const maxScroll = Math.max(0, totalWidth - containerWidth);
        const maxIndex = Math.max(0, Math.ceil(maxScroll / itemWidth));
        
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        
        const translation = -currentIndex * itemWidth;
        if (Math.abs(translation) > maxScroll) {
            track.style.transform = `translateX(${-maxScroll}px)`;
        } else {
            track.style.transform = `translateX(${translation}px)`;
        }

        // Toggle button states
        prevBtn.style.opacity = currentIndex === 0 ? '0.2' : '1';
        prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        
        const reachedEnd = maxScroll === 0 || Math.abs(translation) >= maxScroll;
        nextBtn.style.opacity = reachedEnd ? '0.2' : '1';
        nextBtn.style.pointerEvents = reachedEnd ? 'none' : 'auto';
    }

    // Filter Click Handlers
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 200);
                }
            });

            // Reset carousel index and update layout position
            setTimeout(() => {
                currentIndex = 0;
                updateCarousel();
            }, 250);
        });
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        const visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        const containerWidth = track.parentElement.clientWidth;
        const totalWidth = visibleItems.length * itemWidth - 20;
        const maxScroll = Math.max(0, totalWidth - containerWidth);
        const maxIndex = Math.ceil(maxScroll / itemWidth);
        
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    // Run carousel initial setup
    setTimeout(updateCarousel, 100);
    window.addEventListener('resize', updateCarousel);

    // ==========================================
    // PORTFOLIO DETAIL MODAL VIEWER
    // ==========================================
    const modal = document.getElementById('portfolio-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImgContainer = document.getElementById('modal-img-container');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Clone the SVG graphic
            const svgSource = item.querySelector('.gallery-image');
            if (svgSource) {
                const svgClone = svgSource.cloneNode(true);
                // Reset scales or specific transitions if necessary
                svgClone.style.transform = 'none';
                modalImgContainer.innerHTML = '';
                modalImgContainer.appendChild(svgClone);
            }
            
            // Set details
            modalTitle.textContent = item.querySelector('.gallery-title').textContent;
            modalDesc.textContent = item.querySelector('.gallery-overlay .gallery-tag').textContent;
            
            // Open modal
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            modalImgContainer.innerHTML = '';
        }, 300);
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // AUTOMATIC DATE FORMATTING
    // ==========================================
    const dateSpan = document.getElementById('current-date');
    if (dateSpan) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateSpan.textContent = today.toLocaleDateString('en-US', options);
    }

    // ==========================================
    // PRINT & PDF GENERATOR TRIGGER
    // ==========================================
    const printButton = document.getElementById('print-btn');
    if (printButton) {
        printButton.addEventListener('click', () => {
            window.print();
        });
    }
});
