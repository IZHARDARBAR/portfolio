document.addEventListener('DOMContentLoaded', () => {

    // --- All your existing JavaScript goes here ---

    const navbar = document.querySelector('.navbar');
    const navOffset = navbar ? navbar.offsetHeight : 70; // Dynamic or fallback

    // 1. Navbar behavior on scroll (change background)
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Threshold to change navbar style
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            // Allow default behavior for download links and "read more" buttons
            if (this.hasAttribute('download') || this.classList.contains('read-more-btn')) {
                return;
            }

            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    let headerOffset = navOffset + 10;
                    if (targetId === '#hero') {
                        headerOffset = 0;
                    }
                    const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile nav if open
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    const navbarCollapse = document.querySelector('#navbarNav');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        if (navbarToggler) navbarToggler.click();
                    }
                }
            }
        });
    });

    // 3. Active nav link on scroll
    const navLinksForScroll = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    const sectionsForScroll = Array.from(navLinksForScroll)
        .map(link => {
            const sectionId = link.getAttribute('href');
            if (sectionId.length > 1) {
                const section = document.querySelector(sectionId);
                return section ? { link, section } : null;
            }
            return null;
        })
        .filter(item => item !== null);

    function updateActiveNavLinkOnScroll() {
        if (!sectionsForScroll.length) return;
        const scrollPosition = window.scrollY + navOffset + 20;

        let currentActiveSet = false;
        for (let i = sectionsForScroll.length - 1; i >= 0; i--) {
            const { link, section } = sectionsForScroll[i];
            if (section.offsetTop <= scrollPosition) {
                navLinksForScroll.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                currentActiveSet = true;
                break;
            }
        }
        if (!currentActiveSet && sectionsForScroll.length > 0 && window.scrollY < sectionsForScroll[0].section.offsetTop) {
             navLinksForScroll.forEach(l => l.classList.remove('active'));
             sectionsForScroll[0].link.classList.add('active');
        }
    }
    if (sectionsForScroll.length > 0) {
        window.addEventListener('scroll', updateActiveNavLinkOnScroll);
        updateActiveNavLinkOnScroll();
    }

    // 4. Portfolio Filter Buttons - Active State Management
    const filterButtons = document.querySelectorAll('.portfolio-filters .btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 5. Testimonial Carousel Functionality
    const testimonialCards = document.querySelectorAll('#testimonials .testimonial-item');
    const testimonialDots = document.querySelectorAll('#testimonials .testimonial-dots .dot');
    let currentTestimonialIndex = 0;

    function setActiveTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('highlight-testimonial'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));

        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('highlight-testimonial');
        }
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add('active');
        }
        currentTestimonialIndex = index;
    }

    if (testimonialCards.length > 0 && testimonialDots.length > 0) {
        const initialActiveCard = document.querySelector('#testimonials .testimonial-item.highlight-testimonial');
        if (initialActiveCard) {
            currentTestimonialIndex = parseInt(initialActiveCard.getAttribute('data-index'));
        } else {
            currentTestimonialIndex = 0;
        }
        if (currentTestimonialIndex >= 0 && currentTestimonialIndex < testimonialCards.length) {
            setActiveTestimonial(currentTestimonialIndex);
        } else if (testimonialCards.length > 0) {
            setActiveTestimonial(0);
        }

        testimonialCards.forEach(card => {
            card.addEventListener('click', () => {
                const index = parseInt(card.getAttribute('data-index'));
                setActiveTestimonial(index);
            });
        });

        testimonialDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                setActiveTestimonial(index);
            });
        });
    }

    // --- Blog Modal Functionality ---
    const blogSectionElement = document.getElementById('blog');
    const blogDetailModal = document.getElementById('blogDetailModal');
    const blogDetailTitle = document.getElementById('blogDetailTitle');
    const blogDetailDateCategory = document.getElementById('blogDetailDateCategory').querySelector('small');
    const blogDetailImage = document.getElementById('blogDetailImage');
    const blogDetailBody = document.getElementById('blogDetailBody');
    const blogDetailBackButton = document.querySelector('.blog-detail-back-btn');
    const allReadMoreButtons = document.querySelectorAll('.blog-card .read-more-btn');

    const blogPostsData = {
        "1": {
            title: "Blog Post Title One - Full Article",
            dateCategory: "July 20, 2024 / Web Development",
            imageSrc: "img/blog1.jpg",
            content: `
                <p></p>
            `
        },
        "2": {
            title: "Understanding NEXT.JS Trends - An In-Depth Look",
            dateCategory: "July 15, 2024 / Design",
            imageSrc: "img/blog2.jpg",
            content: `
                <p>
                Next.js is a popular React framework for building web applications, and its adoption and usage trends are consistently high. It's known for its performance, SEO-friendly capabilities, and developer-friendly features, making it a good choice for various applications, from static sites to complex server-side rendered apps. The framework is designed to be gradually adopted, allowing developers to incorporate it into existing projects incrementally.
                </p>
            `
        },
        "3": {
            title: "The Future of JS - Comprehensive Analysis",
            dateCategory: "July 10, 2024 / Backend",
            imageSrc: "img/blog3.jpg",
            content: `
                <p>
                    As we look ahead to 2025, JavaScript is set to continue its evolution as the backbone of web and mobile development. The language's adaptability, paired with the growing ecosystem of tools and frameworks, ensures that developers can tackle complex challenges with ease.
                </p>
            `
        }
    };

    if (allReadMoreButtons.length > 0 && blogDetailModal && blogDetailTitle && blogDetailDateCategory && blogDetailImage && blogDetailBody && blogDetailBackButton) {
        allReadMoreButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const card = button.closest('.blog-card');
                const blogId = card.dataset.blogId;
                const postData = blogPostsData[blogId];

                if (postData) {
                    blogDetailTitle.textContent = postData.title;
                    blogDetailDateCategory.textContent = postData.dateCategory;
                    blogDetailImage.src = postData.imageSrc;
                    blogDetailImage.alt = postData.title;
                    blogDetailBody.innerHTML = postData.content;

                    blogDetailModal.style.display = 'block';
                    document.body.classList.add('modal-open');
                    if (blogSectionElement) {
                        blogSectionElement.classList.add('content-hidden');
                    }
                    blogDetailModal.scrollTop = 0;
                } else {
                    console.warn('Blog post data not found for ID:', blogId);
                }
            });
        });

        blogDetailBackButton.addEventListener('click', () => {
            blogDetailModal.style.display = 'none';
            document.body.classList.remove('modal-open');
            if (blogSectionElement) {
                blogSectionElement.classList.remove('content-hidden');
            }
        });

        blogDetailModal.addEventListener('click', (event) => {
            if (event.target === blogDetailModal) {
                blogDetailModal.style.display = 'none';
                document.body.classList.remove('modal-open');
                if (blogSectionElement) {
                    blogSectionElement.classList.remove('content-hidden');
                }
            }
        });
    } else {
        console.warn("One or more blog modal elements are missing from the DOM.");
    }
    
    // --- NEW: Contact Form Submission using Web3Forms ---
    const contactForm = document.getElementById('contact-form');
    const formResult = document.getElementById('form-result');

    if (contactForm && formResult) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent the default form submission

            const formData = new FormData(contactForm);
            const object = {};
            formData.forEach((value, key) => {
                object[key] = value;
            });

            object["access_key"] = "8b3d5086-9041-49f7-be89-626f4675e71f";

            const json = JSON.stringify(object);

            formResult.innerHTML = "Sending...";
            formResult.style.color = '#ccc';

            fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                })
                .then(async (response) => {
                    let jsonResponse = await response.json();
                    if (response.status == 200) {
                        formResult.innerHTML = jsonResponse.message || "Form submitted successfully!";
                        formResult.style.color = 'green';
                    } else {
                        console.log(response);
                        formResult.innerHTML = jsonResponse.message || "Something went wrong!";
                        formResult.style.color = 'red';
                    }
                })
                .catch(error => {
                    console.log(error);
                    formResult.innerHTML = "Something went wrong!";
                    formResult.style.color = 'red';
                })
                .then(function() {
                    contactForm.reset(); // Clear the form fields
                    setTimeout(() => {
                        formResult.innerHTML = ''; // Clear the message after 5 seconds
                    }, 5000);
                });
        });
    }
    
});
