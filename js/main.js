// ===== MOBILE NAV TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ===== SUBTLE SECTION REVEALS =====
const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (motionAllowed && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('main section, body > section:not(.hero)').forEach(section => {
    section.classList.add('reveal');
    revealObserver.observe(section);
  });
}

// ===== NCBI INFORMATION SLIDER =====
const infoSlides = Array.from(document.querySelectorAll('.info-slide'));
const sliderDots = document.querySelector('.slider-dots');
const sliderArrows = document.querySelectorAll('[data-slider-direction]');
let activeSlideIndex = 0;
let sliderTimer;

if (infoSlides.length && sliderDots) {
  infoSlides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `slider-dot${index === 0 ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Show highlight ${index + 1}`);
    dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => {
      showSlide(index);
      restartSlider();
    });
    sliderDots.appendChild(dot);
  });

  const dots = Array.from(sliderDots.children);

  function showSlide(nextIndex) {
    activeSlideIndex = (nextIndex + infoSlides.length) % infoSlides.length;
    infoSlides.forEach((slide, index) => {
      const isActive = index === activeSlideIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
      dots[index].classList.toggle('is-active', isActive);
      dots[index].setAttribute('aria-selected', String(isActive));
    });
  }

  function restartSlider() {
    window.clearInterval(sliderTimer);
    sliderTimer = window.setInterval(() => showSlide(activeSlideIndex + 1), 5500);
  }

  sliderArrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
      const direction = arrow.dataset.sliderDirection === 'next' ? 1 : -1;
      showSlide(activeSlideIndex + direction);
      restartSlider();
    });
  });

  restartSlider();
}

// ===== APPLICATION ENQUIRY VIA WHATSAPP =====
const applicationForm = document.getElementById('applicationForm');

if (applicationForm) {
  applicationForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(applicationForm);
    const enquiry = [
      'Hello NCBI, I would like to start an application.',
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Programme: ${formData.get('programme')}`
    ].join('\n');
    window.open(`https://wa.me/2348165627919?text=${encodeURIComponent(enquiry)}`, '_blank', 'noopener');
  });
}

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('h3');
  question.addEventListener('click', () => {
    // Close all other open FAQ items
    faqItems.forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
      }
    });
    // Toggle the clicked one
    item.classList.toggle('open');
  });
});
