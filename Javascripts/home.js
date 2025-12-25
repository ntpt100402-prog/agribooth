// constants
const BUBBLE_FRAMES = [
  'Assets/fish-photobooth/homepage/animated-bubbles-home/bubble-1.png',
  'Assets/fish-photobooth/homepage/animated-bubbles-home/bubble-2.png',
  'Assets/fish-photobooth/homepage/animated-bubbles-home/bubble-3.png',
];

const PHOTOBOOTH_FRAMES = Array.from({ length: 2 }, (_, i) =>
  `Assets/fish-photobooth/homepage/animated-photobooth-mock/${i + 1}.png`
);

const PHOTOBOOTH_FRAME_INTERVAL = 400;

// dom references
const selectButton = document.getElementById('select-button');
const bubbleEl = document.querySelector('.bubbles-mock');
const photoboothEl = document.querySelector('.photobooth-mock');
const cameraBtn = document.getElementById('menu-camera-button');
const uploadBtn = document.getElementById('menu-upload-button');
const logoEl = document.querySelector('.logo');


// photostrip animation
const photostrip = {
  el: document.querySelector('.photostrip-mock'),
  rotation: 16.52,
  current: 0,
};

let photostripTimeout = null;

function animatePhotostrip() {
  if (!fishAnimating || !photostrip.el) return;

  photostrip.el.style.transform = `rotate(${photostrip.current}deg)`;
  photostrip.current = photostrip.current === photostrip.rotation ? 0 : photostrip.rotation;

  photostripTimeout = setTimeout(() => {
    requestAnimationFrame(animatePhotostrip);
  }, 300);
}

function startPhotostripAnimation() {
  if (fishAnimating) animatePhotostrip();
}

function stopPhotostripAnimation() {
  clearTimeout(photostripTimeout);
  if (photostrip.el) photostrip.el.style.transform = 'rotate(0deg)';
}


// main photobooth frame animation
const loadedFrames = PHOTOBOOTH_FRAMES.map(src => {
  const img = new Image();
  img.src = src;
  return img;
});

let currentFrame = 0;
let direction = 1;
let lastFrameTime = 0;

function animatePhotobooth(timestamp) {
  if (!photoboothEl) return;

  if (timestamp - lastFrameTime >= PHOTOBOOTH_FRAME_INTERVAL) {
    const frame = loadedFrames[currentFrame];
    if (frame.complete) {
      photoboothEl.style.backgroundImage = `url('${frame.src}')`;
      photoboothEl.style.transition = 'opacity 0.15s';
      photoboothEl.style.opacity = 1;

      currentFrame += direction;
      if (currentFrame === 0 || currentFrame === loadedFrames.length - 1) {
        direction *= -1;
      }
      lastFrameTime = timestamp;
    }
  }
  requestAnimationFrame(animatePhotobooth);
}

requestAnimationFrame(animatePhotobooth);

// button interactions + adding safe navigation
function addSafeNavigation(button, url, id) {
  if (!button) return;

  button.addEventListener('click', e => {
    if (typeof gtag === 'function') {
      gtag('event', 'button_click', {
        button_id: id || button.id || 'no-id',
        button_text: button.innerText || 'no-text',
      });
      console.log('GA event sent:', id || button.id);
    }

    e.preventDefault();
    setTimeout(() => (window.location.href = url), 100);
  });
}

// animation for select button
if (selectButton) {
  ['mouseenter', 'mousedown'].forEach(evt =>
    selectButton.addEventListener(evt, () => {
      startBubbleAnimation();
      startFishAnimation();
      startPhotostripAnimation();
    })
  );

  ['mouseleave', 'mouseup'].forEach(evt =>
    selectButton.addEventListener(evt, () => {
      stopBubbleAnimation();
      stopFishAnimation();
      stopPhotostripAnimation();
    })
  );
}

// add more safe nav
addSafeNavigation(selectButton, 'menu.html');
addSafeNavigation(cameraBtn, 'camera.html');
addSafeNavigation(uploadBtn, 'upload.html');
addSafeNavigation(logoEl, 'index.html', 'logo');
