

// Global Variables
let currentMonth = 2; // March (0-indexed)
let currentYear = 2024;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeAnimations();
    initializeCounters();
    initializeCalendar();
    setActiveNavLink();
});

// Navigation Functions
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.featured-item, .product-card, .board-member, .event-card, .value-item').forEach(el => {
        observer.observe(el);
    });
}

function animateCard(element) {
    element.classList.add('pulse');
    setTimeout(() => {
        element.classList.remove('pulse');
    }, 600);
}

function animateValue(element) {
    element.style.transform = 'scale(1.05)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Counter Animation
function initializeCounters() {
    const counters = document.querySelectorAll('#years-counter, #collections-counter, #clients-counter');
    const targetValues = [15, 50, 1000]; // Years, Collections, Clients
    
    counters.forEach((counter, index) => {
        if (counter) {
            animateCounter(counter, targetValues[index], 2000);
        }
    });
}

function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Scroll Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Product Functions
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter products
    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        
        if (category === 'all' || productCategory === category) {
            product.style.display = 'block';
           
 setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
            }, 100);
        } else {
            product.style.opacity = '0';
            product.style.transform = 'translateY(20px)';
            setTimeout(() => {
                product.style.display = 'none';
            }, 300);
        }
    });
}

function showProductDetails(productCard) {
    const productName = productCard.querySelector('h3').textContent;
    const productPrice = productCard.querySelector('.product-price').textContent;
    const productDescription = productCard.querySelector('.product-description').textContent;
    const productCategory = productCard.getAttribute('data-category');
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <h2>${productName}</h2>
        <div class="product-detail-image" style="background: #f8f9fa; height: 300px; display: flex; align-items: center; justify-content: center; margin: 1rem 0; border-radius: 10px;">
            ${productName} - Detailed View
        </div>
        <p class="product-detail-price" style="font-size: 1.5rem; font-weight: bold; color: #e74c3c; margin: 1rem 0;">${productPrice}</p>
        <p style="margin-bottom: 1rem;"><strong>Category:</strong> ${productCategory.charAt(0).toUpperCase() + productCategory.slice(1)}</p>
        <p style="margin-bottom: 2rem;">${productDescription}</p>
        <div style="display: flex; gap: 1rem;">
            <button onclick="addToWishlist('${productName}')" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Add to Wishlist</button>
            <button onclick="contactForProduct('${productName}')" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Contact for Details</button>
        </div>
    `;
    
    document.getElementById('product-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function addToWishlist(productName) {
    alert(`${productName} has been added to your wishlist!`);
    closeModal();
}

function contactForProduct(productName) {
    alert(`Redirecting to contact page for ${productName}...`);
    window.location.href = 'contact.html';
}

// Board Member Functions
function showMemberDetails(memberCard) {
    const memberName = memberCard.querySelector('h3').textContent;
    const memberTitle = memberCard.querySelector('.member-title').textContent;
    const memberBio = memberCard.querySelector('.member-bio').textContent;
    const memberId = memberCard.getAttribute('data-member');
    
    // Extended member information
    const memberDetails = {
        '1': {
            fullBio: 'Alexandra Sterling brings over two decades of experience in luxury fashion design and business leadership. She founded Luxe Atelier with a vision to create timeless pieces that blend traditional craftsmanship with contemporary innovation. Her work has been featured in Vogue, Harper\'s Bazaar, and Elle.',
            education: 'Master of Fine Arts, Parsons School of Design',
            achievements: ['Fashion Designer of the Year 2020', 'Sustainable Fashion Award 2021', 'Business Leader Excellence Award 2022']
        },
        '2': {
            fullBio: 'Marcus Chen is a strategic business leader with extensive experience in global fashion retail and e-commerce. He has successfully led the expansion of Luxe Atelier into international markets, establishing partnerships with premium retailers worldwide.',
            education: 'MBA, Harvard Business School',
            achievements: ['Global Expansion Excellence 2021', 'Digital Innovation Award 2022', 'Leadership in Fashion Retail 2023']
        },
        '3': {
            fullBio: 'Isabella Rodriguez is an award-winning designer whose creative vision has shaped Luxe Atelier\'s distinctive aesthetic. Her designs 
have graced red carpets and fashion weeks around the world, earning critical acclaim for their innovative use of sustainable materials.',
            education: 'Bachelor of Fashion Design, Central Saint Marti
ns',
            achievements: ['Emerging Designer Award 2019', 'Sustainable Design Innovation 2020', 'International Fashion Award 2022']
        },
        '4': {
            fullBio: 'James Wellington brings financial expertise and strategic planning to ensure Luxe Atelier\'s sustainable growth. His background in luxury goods and retail finance has been instrumental in the company\'s expansion and profitability.',
            education: 'CPA, Master of Finance, Wharton School',
            achievements: ['CFO of the Year 2021', 'Financial Excellence Award 2022', 'Strategic Planning Recognition 2023']
        },
        '5': {
            fullBio: 'Sophie Laurent oversees all operational aspects of Luxe Atelier, from supply chain management to retail operations. Her expertise in luxury retail operations ensures seamless customer experiences across all touchpoints.',
            education: 'Master of Operations Management, INSEAD',
            achievements: ['Operations Excellence Award 2020', 'Supply Chain Innovation 2021', 'Customer Experience Leadership 2022']
        },
        '6': {
            fullBio: 'David Kim leads Luxe Atelier\'s global marketing and brand strategy initiatives. His innovative campaigns have elevated the brand\'s international presence and established strong connections with fashion-forward consumers worldwide.',
            education: 'Master of Marketing, Northwestern Kellogg',
            achievements: ['Marketing Campaign of the Year 2021', 'Brand Strategy Excellence 2022', 'Digital Marketing Innovation 2023']
        }
    };
    
    const details = memberDetails[memberId];
    
    const modalBody = document.getElementById('member-modal-body');
    modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <div style="background: #f8f9fa; width: 200px; height: 200px; border-radius: 50%; margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; color: #666;">
                ${memberName}
            </div>
            <h2 style="color: #2c3e50; margin-bottom: 0.5rem;">${memberName}</h2>
            <p style="color: #e74c3c; font-weight: bold; font-size: 1.1rem;">${memberTitle}</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #2c3e50; margin-bottom: 1rem;">Biography</h3>
            <p style="color: #666; line-height: 1.6;">${details.fullBio}</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #2c3e50; margin-bottom: 1rem;">Education</h3>
            <p style="color: #666;">${details.education}</p>
        </div>
        
        <div>
            <h3 style="color: #2c3e50; margin-bottom: 1rem;">Key Achievements</h3>
            <ul style="color: #666; line-height: 1.6;">
                ${details.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
        </div>
    `;
    
    document.getElementById('member-modal').style.display = 'block';
}

function closeMemberModal() {
    document.getElementById('member-modal').style.display = 'none';
}

// Calendar Functions
function initializeCalendar() {
    if (document.getElementById('calendar-grid')) {
        generateCalendar(currentMonth, currentYear);
    }
}

function generateCalendar(month, year) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    document.getElementById('calendar-month').textContent = `${monthNames[month]} ${year}`;
    
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const dayHeader =
 document.createElement('div');
        dayHeader.className = 'calendar-day';
        dayHeader.style.fontWeight = 'bold';
        dayHeader.style.background = '#34495e';
        dayHeader.style.color = 'white';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        emptyDay.style.background = '#f8f9fa';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Event dates (example events)
    const eventDates = [15, 22]; // March 15 and 22 have events
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        if (eventDates.includes(day)) {
            dayElement.classList.add('has-event');
            dayElement.title = 'Event on this day';
        }
        
        dayElement.addEventListener('click', () => {
            if (eventDates.includes(day)) {
                showEventForDate(day, month, year);
            }
        });
        
        calendarGrid.appendChild(dayElement);
    }
}

function changeMonth(direction) {
    currentMonth += direction;
    
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    
    generateCalendar(currentMonth, currentYear);
}

function showEventForDate(day, month, year) {
    const eventInfo = {
        15: 'Paris Fashion Week - Grand Palais, Paris',
        22: 'VIP Preview Night - Luxe Atelier Flagship Store'
    };
    
    if (eventInfo[day]) {
        alert(`Event on ${month + 1}/${day}/${year}: ${eventInfo[day]}`);
    }
}

// Event Functions
function showEventDetails(eventCard) {
    const eventId = eventCard.getAttribute('data-event');
    const eventTitle = eventCard.querySelector('h3').t
extContent;
    const eventLocation = eventCard.querySelector('.event-location').textContent;
    const eventTime = eventCard.querySelector('.event-time').textContent;
    const eventDescription = eventCard.querySelector('.event-description').textContent;
    
    const eventDetails = {
        '1': {
            fullDescription: 'Join us for an exclusive runway show featuring our Spring 2024 collection at the prestigious Grand Palais in Paris. This event marks our debut at Paris Fashion Week and showcases our latest innovations in sustainable luxury fashion.',
            dresscode: 'Black Tie',
            tickets: 'Invitation Only',
            contact: 'events@luxeatelier.com'
        },
        '2': {
            fullDescription: 'An intimate evening for our VIP clients to preview our new sustainable collection before its public launch. Enjoy champagne, canapés, and personal styling consultations with our design team.',
            dresscode: 'Cocktail Attire',
            tickets: 'VIP Members Only',
            contact: 'vip@luxeatelier.com'
        },
        '3': {
            fullDescription: 'Learn from our master designers in this hands-on workshop covering fashion design principles, sustainable materials, and the creative process behind our collections.',
            dresscode: 'Casual',
            tickets: '$150 per person',
            contact: 'workshops@luxeatelier.com'
        },
        '4': {
            fullDescription: 'Our annual charity gala supporting sustainable fashion initiatives and emerging designers. Features a silent auction, dinner, and special performances.',
            dresscode: 'Formal/Black Tie',
            tickets: '$500 per person',
            contact: 'charity@luxeatelier.com'
        },
        '5': {
            fullDescription: 'Celebrate the launch of our vibrant summer collection under the Miami stars. This rooftop event features live music, cocktails, and a special runway presentation.',
            dresscode: 'Summer Cocktail',
            tickets: 'By Invitati
on',
            contact: 'events@luxeatelier.com'
        },
        '6': {
            fullDescription: 'Master the art of fashion photography with industry experts. This full-day masterclass covers lighting, composition, styling, and post-production techniques.',
            dresscode: 'Comfortable/Casual',
            tickets: '$300 per person',
            contact: 'education@luxeatelier.com'
        }
    };
    
    const details = eventDetails[eventId];
    
    const modalBody = document.getElementById('event-modal-body');
    modalBody.innerHTML = `
        <h2 style="color: #2c3e50; margin-bottom: 1rem;">${eventTitle}</h2>
        
        <div style="margin-bottom: 2rem;">
            <p style="margin-bottom: 0.5rem;"><strong>📍 Location:</strong> ${eventLocation.replace('📍 ', '')}</p>
            <p style="margin-bottom: 0.5rem;"><strong>🕐 Time:</strong> ${eventTime.replace('🕐 ', '')}</p>
            <p style="margin-bottom: 0.5rem;"><strong>👔 Dress Code:</strong> ${details.dresscode}</p>
            <p style="margin-bottom: 0.5rem;"><strong>🎫 Tickets:</strong> ${details.tickets}</p>
            <p style="margin-bottom: 1rem;"><strong>📧 Contact:</strong> ${details.contact}</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #2c3e50; margin-bottom: 1rem;">Event Details</h3>
            <p style="color: #666; line-height: 1.6;">${details.fullDescription}</p>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: center;">
            <button onclick="registerForEvent('${eventTitle}')" style="background: #e74c3c; color: white; border: none; padding: 12px 24px; border-radius: 5px; cursor: pointer; font-size: 1rem;">Register Interest</button>
            <button onclick="shareEvent('${eventTitle}')" style="background: #3498db; color: white; border: none; padding: 12px 24px; border-radius: 5px; cursor: pointer; font-size: 1rem;">Share Event</button>
        </div>
    `;
    
    document.getElementById('event-modal').style.display = 'block';
}

function closeEventModal() {
    document.getElementById('event-modal').style.display = 'none';
}

function registerForEvent(eventTitle) {
    alert(`Thank you for your interest in ${eventTitle}! We'll contact you with registration details.`);
    closeEventModal();
}

function shareEvent(eventTitle) {
    if (navigator.share) {
        navigator.share({
            title: eventTitle,
            text: `Check out this event from Luxe Atelier: ${eventTitle}`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(`Check out this event: ${eventTitle} - ${url}`);
        alert('Event link copied to clipboard!');
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const messageDiv = document.getElementById('newsletter-message');
    
    // Simulate subscription process
    setTimeout(() => {
        messageDiv.textContent = `Thank you! ${email} has been subscribed to our newsletter.`;
        messageDiv.className = 'newsletter-message success';
        messageDiv.style.display = 'block';
        event.target.reset();
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }, 1000);
}

// Contact Form Functions
function toggleAppointmentFields() {
    const inquiryType = document.getElementById('inquiry-type').value;
    const appointmentFields = document.getElementById('appointment-fields');
    
    if (inquiryType === 'appointment') {
        appointmentFields.style.display = 'block';
        appointmentFields.style.animation = 'fadeInUp 0.3s ease';
    } else {
        appointmentFields.style.display = 'none';
    }
}

function submitContactForm(event) {
    event.preventDefault()
;
    
    const formData = new FormData(event.target);
    const messageDiv = document.getElementById('form-message');
    
    // Basic form validation
    const name = formData.get('name');
    const email = formData.get('email');
    const inquiryType = formData.get('inquiry-type');
    const message = formData.get('message');
    
    if (!name || !email || !inquiryType || !message) {
        messageDiv.textContent = 'Please fill in all required fields.';
        messageDiv.className = 'form-message error';
        messageDiv.style.display = 'block';
        return;
    }
    
    // Simulate form submission
    messageDiv.textContent = 'Submitting your message...';
    messageDiv.className = 'form-message';
    messageDiv.style.display = 'block';
    messageDiv.style.background = '#f39c12';
    messageDiv.style.color = 'white';
    
    setTimeout(() => {
        messageDiv.textContent = `Thank you, ${name}! Your message has been sent successfully. We'll get back to you within 24 hours.`;
        messageDiv.className = 'form-message success';
        messageDiv.style.background = '';
        messageDiv.style.color = '';
        event.target.reset();
        document.getElementById('appointment-fields').style.display = 'none';
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 8000);
    }, 2000);
}

function openSocialLink(platform) {
    const socialUrls = {
        instagram: 'https://instagram.com/luxeatelier',
        facebook: 'https://facebook.com/luxeatelier',
        twitter: 'https://twitter.com/luxeatelier',
        linkedin: 'https://linkedin.com/company/luxeatelier'
    };
    
    if (socialUrls[platform]) {
        window.open(socialUrls[platform], '_blank');
    }
}

function openMaps() {
    const address = '17 Miva college';
    const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    window.open(mapsUrl, '_blank');
}

function toggleFAQ(faqItem) {
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => 
{
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't already active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    const productModal = document.getElementById('product-modal');
    const memberModal = document.getElementById('member-modal');
    const eventModal = document.getElementById('event-modal');
    
    if (event.target === productModal) {
        closeModal();
    }
    if (event.target === memberModal) {
        closeMemberModal();
    }
    if (event.target === eventModal) {
        closeEventModal();
    }
});

// Keyboard navigation for modals
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeMemberModal();
        closeEventModal();
    }
});

// Performance optimization: Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = en
try.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if images exist
if (document.querySelectorAll('img[data-src]').length > 0) {
    lazyLoadImages();
}

// Add loading states for better UX
function showLoading(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Console welcome message
console.log('%c Welcome to Luxe Atelier! ', 'background: #e74c3c; color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('Explore our luxury fashion collections and upcoming events.');

// Add some interactive Easter eggs
let clickCount = 0;
document.querySelector('.nav-logo').addEventListener('click', function() {
    clickCount++;
    if (clickCount === 5) {
        alert('🎉 You found our Easter egg! Enjoy 10% off your next purchase with code: EXPLORER10');
        clickCount = 0;
    }
});

// Add scroll-to-top functionality
function addScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #e74c3c;
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(scrollButton);
    
    window.addEventListener('scroll', debounce(() => {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    }, 100));
}

// Initialize scroll-to-top button
addScrollToTop();
