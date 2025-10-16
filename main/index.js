// Handle tab switching
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();
    const target = tab.dataset.target;

    // Switch active tab
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Switch visible section
    tabContents.forEach(content => {
      content.classList.toggle('active', content.id === target);
    });
  });
});

// Handle hamburger menu
const hamburger = document.createElement('div');
hamburger.classList.add('hamburger');
hamburger.innerHTML = '<span></span><span></span><span></span>';
document.querySelector('header').appendChild(hamburger);

const nav = document.querySelector('nav ul');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
  hamburger.classList.toggle('open');
});
