// 1. Mobile Menu Logic
const menu = document.querySelector('#mobile-menu');
const navList = document.querySelector('#nav-list');

// Toggle menu on click
menu.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// Close menu when any link is clicked (Better UX)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// 2. Theme Switcher Logic
const themeBtn = document.querySelector('#theme-toggle');

// Check for saved theme preference in local storage
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
}

themeBtn.addEventListener('click', () => {
    // Toggle the class
    document.body.classList.toggle('light-mode');
    
    // Save preference
    let theme = 'dark';
    if (document.body.classList.contains('light-mode')) {
        theme = 'light';
    }
    localStorage.setItem('theme', theme);
});

// 3. Smooth Scroll Offset Fix (Optional but Pro)
// Since you have a sticky header, this ensures sections don't hide behind it
window.addEventListener('hashchange', () => {
    window.scrollBy(0, -75);
});
