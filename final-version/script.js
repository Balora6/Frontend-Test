
const moreInfoBtn = document.getElementById('moreInfoBtn');
const moreInfoPopover = document.getElementById('moreInfoPopover');
if (moreInfoBtn && moreInfoPopover) {
  moreInfoBtn.setAttribute('popovertarget', 'moreInfoPopover');
}

document.addEventListener('click', (e) => {
  if (e.target && (e.target.matches('[data-close]') || e.target.closest('[data-close]'))) {
    const pop = e.target.closest('[popover]');
    if (pop) pop.hidePopover?.();
  }
});

const infoBtn = document.getElementById('contactInfoBtn');
const infoPop = document.getElementById('contactInfoPopover');
if (infoPop) {
  infoPop.addEventListener('toggle', (ev) => {
    if (ev.newState === 'open') {
      const firstFocusable = infoPop.querySelector('button, a, input');
      if (firstFocusable) setTimeout(() => firstFocusable.focus(), 100);
    }
  });
}

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    const isActive = navLinks.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', isActive);
    
    const icon = mobileMenuBtn.querySelector('wa-icon');
    if (icon) {
      icon.style.transform = isActive ? 'rotate(90deg)' : 'rotate(0deg)';
      icon.style.transition = 'transform 0.3s ease';
    }
  });

  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      navLinks.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      const icon = mobileMenuBtn.querySelector('wa-icon');
      if (icon) {
        icon.style.transform = 'rotate(0deg)';
      }
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      const icon = mobileMenuBtn.querySelector('wa-icon');
      if (icon) {
        icon.style.transform = 'rotate(0deg)';
      }
    });
  });
}

let lastScroll = 0;
let scrollTimeout;
const header = document.querySelector('.site-header');
let isScrolling = false;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
  
  if (currentScroll > lastScroll && currentScroll > 100) {
    header?.classList.add('hidden');
  } else {
    header?.classList.remove('hidden');
  }
  
  lastScroll = currentScroll;
  
  clearTimeout(scrollTimeout);
  isScrolling = true;
  
  scrollTimeout = setTimeout(() => {
    isScrolling = false;
    header?.classList.remove('hidden');
  }, 150);
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitButton = contactForm.querySelector('wa-button[type="submit"]');
    const originalContent = submitButton?.innerHTML;
    
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = `
        <span class="loading-spinner" style="margin-right: 0.5rem;"></span>
        Sending...
      `;
    }
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const successPopover = document.createElement('div');
    successPopover.id = 'success-popover';
    successPopover.setAttribute('popover', 'manual');
    successPopover.className = 'animate-scale-in';
    successPopover.innerHTML = `
      <div class="popover-header">
        <strong style="display:flex;align-items:center;gap:0.5rem">
          <wa-icon name="check-circle" style="color:var(--wa-color-success-fill-normal);animation:scaleIn 0.4s ease-out"></wa-icon>
          Message Sent!
        </strong>
        <button class="popover-close" onclick="this.closest('[popover]').hidePopover()" aria-label="Close">
          <wa-icon name="xmark"></wa-icon>
        </button>
      </div>
      <p style="margin:0;color:var(--wa-color-text-quiet)">
        Thank you for contacting AquaFlow! We'll get back to you within 24 hours.
      </p>
    `;
    document.body.appendChild(successPopover);
    successPopover.showPopover();
    
    contactForm.reset();
    
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = originalContent;
    }
    
    setTimeout(() => {
      successPopover.style.animation = 'fadeIn 0.3s ease-out reverse';
      setTimeout(() => {
        successPopover.hidePopover();
        setTimeout(() => successPopover.remove(), 300);
      }, 300);
    }, 5000);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    e.preventDefault();
    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerHeight - 20;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.classList.add('animate-fade-in');
      }, index * 100);
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.about-card, .plan, .testimonial-card').forEach((card, index) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  card.style.transitionDelay = `${index * 0.1}s`;
  observer.observe(card);
});

const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    if (scrolled < window.innerHeight) {
      heroArt.style.transform = `translateY(${rate}px)`;
    }
  });
}

function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

document.querySelectorAll('wa-button, button').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'scaleIn 0.5s ease-out';
    ripple.style.pointerEvents = 'none';
    
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 500);
  });
});

function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.textContent = '';
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.add('animate-fade-in');
          observer.unobserve(img);
        }
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}



console.log('%c💧 AquaFlow', 'color: #0891b2; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to AquaFlow! Premium water delivery service.', 'color: #475569; font-size: 14px;');

