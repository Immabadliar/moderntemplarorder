const tabs = document.querySelectorAll('.tab');

tabs.forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();
    const target = tab.dataset.target;
    
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    document.getElementById(target).scrollIntoView({ behavior: 'smooth' });
    
    const nav = document.querySelector('nav ul');
    nav.classList.remove('active');
  });
});

const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
  hamburger.classList.toggle('open');
});