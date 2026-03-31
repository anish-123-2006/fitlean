const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 80}ms`;
  observer.observe(item);
});

const form = document.querySelector('.cta-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button) {
      const original = button.textContent;
      button.textContent = 'Request Sent';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = original;
        button.disabled = false;
      }, 2000);
    }
    form.reset();
  });
}

const reviewSlides = document.querySelectorAll('.review-slide');
const prevReviewButton = document.querySelector('.review-nav.prev');
const nextReviewButton = document.querySelector('.review-nav.next');

if (reviewSlides.length > 1) {
  let activeReview = 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoSlideTimer;
  let isAnimating = false;

  const clearSlideClasses = (slide) => {
    slide.classList.remove('slide-in-right', 'slide-in-left', 'slide-out-left', 'slide-out-right');
  };

  const showReview = (nextIndex, direction = 1) => {
    if (isAnimating || nextIndex === activeReview) {
      return;
    }

    const currentSlide = reviewSlides[activeReview];
    const nextSlide = reviewSlides[nextIndex];

    if (!currentSlide || !nextSlide) {
      return;
    }

    isAnimating = true;
    clearSlideClasses(currentSlide);
    clearSlideClasses(nextSlide);

    currentSlide.classList.add(direction > 0 ? 'slide-out-left' : 'slide-out-right');
    nextSlide.classList.add('active', direction > 0 ? 'slide-in-right' : 'slide-in-left');

    const finishTransition = () => {
      currentSlide.classList.remove('active', 'slide-out-left', 'slide-out-right');
      nextSlide.classList.remove('slide-in-right', 'slide-in-left');
      activeReview = nextIndex;
      isAnimating = false;
    };

    nextSlide.addEventListener('animationend', finishTransition, { once: true });
  };

  const nextReview = () => {
    const nextIndex = (activeReview + 1) % reviewSlides.length;
    showReview(nextIndex, 1);
  };

  const previousReview = () => {
    const nextIndex = (activeReview - 1 + reviewSlides.length) % reviewSlides.length;
    showReview(nextIndex, -1);
  };

  const restartAutoSlide = () => {
    if (prefersReducedMotion) {
      return;
    }

    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextReview, 3500);
  };

  showReview(activeReview);

  if (prevReviewButton) {
    prevReviewButton.addEventListener('click', () => {
      previousReview();
      restartAutoSlide();
    });
  }

  if (nextReviewButton) {
    nextReviewButton.addEventListener('click', () => {
      nextReview();
      restartAutoSlide();
    });
  }

  if (!prefersReducedMotion) {
    autoSlideTimer = setInterval(nextReview, 3500);
  }
}
