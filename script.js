'use strict';

// ======================================
// SECRET ANGEL GUARDIAN
// Main Website Interactions
// ======================================

document.addEventListener('DOMContentLoaded', () => {

    console.log('Secret Angel Guardian initialized ✨');

    // Homepage button
    const enterButton = document.querySelector('button');

    if (enterButton) {
        enterButton.addEventListener('click', startDraw);
    }

});

// ======================================
// ENTER EXPERIENCE
// ======================================

function startDraw() {

    const button = document.querySelector('button');

    if (!button) return;

    button.disabled = true;
    button.textContent = 'Preparing the Magic...';

    setTimeout(() => {

        button.disabled = false;
        button.textContent = 'Enter the Experience';

        alert(
            'Welcome to Secret Angel Guardian! 🎁\n\n' +
            'Your secret experience is coming soon.'
        );

    }, 1200);

}

// ======================================
// FUTURE FEATURES
// ======================================

// 1. Participant authentication
// 2. Private PIN verification
// 3. Secure assignment generation
// 4. Animated spinning wheel
// 5. Private assignment reveal
// 6. Prevent duplicate assignments
// 7. Prevent participants from drawing themselves

console.log('All systems ready 🎄');
