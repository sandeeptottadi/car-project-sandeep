const hero = document.querySelector('.hero');
const engineSound = new Audio('car-engine-start-sound.mp3');
engineSound.loop = true;

document.getElementById('car').addEventListener('click', () => {
    engineSound.play().then(() => engineSound.pause());
    // hide the button
    document.getElementById('enable-audio').style.display = 'none';
});

hero.addEventListener('mouseenter', () => {
    engineSound.currentTime = 0;
    engineSound.play();
});

hero.addEventListener('mouseleave', () => {
    engineSound.pause();
});
