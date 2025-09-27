// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  body.classList.toggle('dark-mode');
  
  // Save preference to localStorage
  const isLightMode = body.classList.contains('light-mode');
  localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.remove('dark-mode');
  body.classList.add('light-mode');
}

// Gallery Modal
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.querySelector('.close');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const imgSrc = item.getAttribute('data-img');
    modalImg.src = imgSrc;
    galleryModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
});

closeModal.addEventListener('click', () => {
  galleryModal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === galleryModal) {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Pre-order Form
const preorderForm = document.getElementById('preorderForm');
const confirmationModal = document.getElementById('confirmationModal');
const closeConfirmation = document.getElementById('closeConfirmation');

preorderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // In a real app, you would send this data to the backend
  const formData = {
    platform: document.getElementById('platform').value,
    email: document.getElementById('email').value
  };
  
  // Show confirmation modal
  confirmationModal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  
  // Reset form
  preorderForm.reset();
});

closeConfirmation.addEventListener('click', () => {
  confirmationModal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

// CTA Buttons
const playNowBtn = document.getElementById('playNowBtn');
const preOrderBtn = document.getElementById('preOrderBtn');

playNowBtn.addEventListener('click', () => {
  // In a real app, this would redirect to the game or store
  alert('Redirecting to game download...');
});

preOrderBtn.addEventListener('click', () => {
  document.getElementById('preorder').scrollIntoView({ behavior: 'smooth' });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Animation on scroll
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const scrollPosition = window.pageYOffset;
  hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
});