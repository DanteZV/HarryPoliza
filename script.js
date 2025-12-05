// Insurance Landing Page - Interactive Features

// Typing Animation for Hero Section
const phrases = [
  "Futuro Hoy",
  "Sueños Familiares",
  "Tranquilidad",
  "Seguridad Financiera"
];

const TYPE_SPEED = 100;
const ERASE_SPEED = 60;
const HOLD_TIME = 2000;
const GAP_TIME = 500;

const el = document.getElementById("typeTarget");
let phraseIndex = 0;
let charIndex = 0;
let isErasing = false;

function tick() {
  const current = phrases[phraseIndex];

  if (!isErasing) {
    // Typing
    el.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      setTimeout(() => { isErasing = true; }, HOLD_TIME);
    }
    setTimeout(tick, TYPE_SPEED);
  } else {
    // Erasing
    el.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isErasing = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, GAP_TIME);
      return;
    }
    setTimeout(tick, ERASE_SPEED);
  }
}

// Start typing animation when page loads
window.addEventListener('DOMContentLoaded', () => {
  tick();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.background = 'rgba(15, 23, 42, 0.8)';
    navbar.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all cards and sections for animation
window.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '.coverage-card, .testimonial-card, .feature-item'
  );
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = formatNumber(target);
      clearInterval(timer);
    } else {
      element.textContent = formatNumber(Math.floor(current));
    }
  }, 16);
}

function formatNumber(num) {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'K';
  }
  return num.toString();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      const statNumber = entry.target.querySelector('.stat-number');
      const text = statNumber.textContent;
      let value;
      
      if (text.includes('K')) {
        value = parseFloat(text) * 1000;
      } else if (text.includes('M')) {
        value = parseFloat(text) * 1000000;
      } else if (text.includes('B')) {
        value = parseFloat(text) * 1000000000;
      } else if (text.includes('%')) {
        value = parseFloat(text);
        statNumber.textContent = '0%';
        animatePercentage(statNumber, value);
        entry.target.dataset.animated = 'true';
        return;
      } else {
        value = parseFloat(text);
      }
      
      statNumber.textContent = '0';
      animateCounter(statNumber, value);
      entry.target.dataset.animated = 'true';
    }
  });
}, { threshold: 0.5 });

function animatePercentage(element, target) {
  let current = 0;
  const increment = target / 100;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '%';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + '%';
    }
  }, 20);
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
  });
});

// Button ripple effect enhancement
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      width: 300px;
      height: 300px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero-image');
  const orbs = document.querySelectorAll('.gradient-orb');
  
  if (heroImage) {
    heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  
  orbs.forEach((orb, index) => {
    const speed = 0.1 + (index * 0.05);
    orb.style.transform = `translate(${scrolled * speed}px, ${scrolled * speed * 0.5}px)`;
  });
});

// Form validation (if forms are added later)
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Console welcome message
console.log('%c🛡️ SecureLife Insurance', 'font-size: 20px; font-weight: bold; color: #6366F1;');
console.log('%cProtecting what matters most since 2003', 'font-size: 12px; color: #94A3B8;');
