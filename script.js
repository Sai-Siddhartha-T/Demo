document.addEventListener('DOMContentLoaded', () => {
    const heading = document.getElementById('welcome-heading');
    const hours = new Date().getHours();
    let greeting = 'Welcome!';
    
    if (hours < 12) {
        greeting = 'Good Morning!';
    } else if (hours < 18) {
        greeting = 'Good Afternoon!';
    } else {
        greeting = 'Good Evening!';
    }
    
    heading.textContent = greeting;
});