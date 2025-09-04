window.addEventListener('DOMContentLoaded', () => {
    // Step 1: Show Bonjour for 1 second
    setTimeout(() => {
        const introTitle = document.querySelector('.intro-title');
        introTitle.classList.add('fade-out');
        // Step 2: Fade out Bonjour, then split overlay
        setTimeout(() => {
            const overlay = document.querySelector('.intro-overlay');
            overlay.classList.add('split-animate');
            // Step 3: After split animation, fade out overlay and show main content
            setTimeout(() => {
                overlay.classList.add('final-fade');
                setTimeout(() => {
                    overlay.style.display = 'none';
                    const mainContent = document.querySelector('.main-content');
                    mainContent.classList.add('visible');
                    // Animate all fade-up elements in order
                    document.querySelectorAll('.fade-up').forEach((el, i) => {
                        setTimeout(() => el.classList.add('visible'), 200 + i * 120);
                    });
                }, 1200); // Wait for overlay fade out
            }, 1500); // Wait for split animation
        }, 1000); // Wait for Bonjour fade out
    }, 1000); // Initial Bonjour display
});