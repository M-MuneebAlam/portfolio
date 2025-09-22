/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

  sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .contact__input',{interval: 200}); 

/*===== LIGHTBOX FUNCTIONALITY =====*/
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox__image');
const lightboxTitle = document.querySelector('.lightbox__title');
const lightboxClose = document.querySelector('.lightbox__close');
const viewImageButtons = document.querySelectorAll('.view-image');

// Open lightbox when view image button is clicked
viewImageButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const imgSrc = button.getAttribute('data-img');
        const imgTitle = button.getAttribute('data-title');
        
        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = imgTitle;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

// Close lightbox when close button is clicked
lightboxClose.addEventListener('click', () => {
    closeLightbox();
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// Function to close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

/*===== CONTACT FORM FUNCTIONALITY =====*/
const contactForm = document.querySelector('.contact__form');
const contactStatus = document.getElementById('contact-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitButton = contactForm.querySelector('.contact__button');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Clear previous status
        contactStatus.className = 'contact__status';
        contactStatus.textContent = '';
        
        try {
            const formData = new FormData(contactForm);
            
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Success
                contactStatus.className = 'contact__status success';
                contactStatus.textContent = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon.';
                contactForm.reset();
            } else {
                throw new Error(data.message || 'Form submission failed');
            }
        } catch (error) {
            // Error
            contactStatus.className = 'contact__status error';
            contactStatus.textContent = 'Sorry, there was an error sending your message. Please try again later.';
            console.error('Form submission error:', error);
        }
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Auto-hide status message after 6 seconds
        setTimeout(() => {
            contactStatus.style.opacity = '0';
            setTimeout(() => {
                contactStatus.className = 'contact__status';
                contactStatus.textContent = '';
                contactStatus.style.opacity = '';
            }, 300);
        }, 6000);
    });
}
