const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const muteIcon = document.querySelector(".mute-Icon");


hamburger.addEventListener("click", () =>{
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
})

var backgrounds = [
    { image: 'assets/Scene_1_new.gif', color: '#FEF4D7', audio: 'assets/8-BIT FLY ME TO THE MOON (WOMACK).mp3' },
    { image: 'assets/Scene_2.gif', color: '#605064', audio: 'assets/8-BIT FLY ME TO THE MOON (WOMACK).mp3' },
    { image: 'assets/Scene_3.gif', color: '#131D23', audio: 'assets/AIRPLANE SOUNDS.mp3' },
    { image: 'assets/Scene_4_new.gif', color: '#EECCAE', audio: 'assets/HERE COMES THE SUN - 8BIT.mp3' },
    { image: 'assets/Scene_5.gif', color: '#D9C4FD', audio: 'assets/8-BIT HERE COMES THE BRIDE.mp3' }
  ];
  
  var currentIndex = 0;
var isMuted = false; // Track the mute state
var audio; // Declare audio variable

// Function to update background and audio
function updateBackground() {
  const background = backgrounds[currentIndex];
  document.body.style.backgroundImage = `url(${background.image})`;
  document.body.style.backgroundColor = background.color;
  audio.src = background.audio; // Change audio source

  // Only play audio if it's not the first slide and not muted
  if (currentIndex !== 0 && !isMuted) {
    audio.play();
  } else {
    audio.pause();
  }
}

// Function to go to the next background
function nextBackground() {
  currentIndex = (currentIndex + 1) % backgrounds.length;
  
  // Special condition to enable audio if navigating to the second background
  if (currentIndex === 1 && isMuted) {
    isMuted = false;
    const img = document.getElementById('muteicon');
    img.src = 'assets/SoundOnIcon.png';
  }
  
  updateBackground();
}

// Function to go to the previous background
function previousBackground() {
  currentIndex = (currentIndex - 1 + backgrounds.length) % backgrounds.length;
  updateBackground();
}

document.addEventListener('DOMContentLoaded', function() {
  // Function to handle clicks outside of anchors and buttons
  function handleClickOutsideAnchorsAndButtons(event) {
    let target = event.target;
    
    // Check if the clicked element is inside a button or an anchor
    while (target && target !== document) {
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.tagName === "DIV") {
        return; // Exit the function if a button or an anchor is clicked
      }
      target = target.parentElement;
    }
    
    // If we reach here, it means a button or anchor was not clicked
    console.log('event');
    nextBackground(); // Call the function to update the background to the next one
  }

  // Add the event listener to the document for cycling background on click outside buttons/anchors
  document.addEventListener('click', handleClickOutsideAnchorsAndButtons);

  // Initialize the audio element
  audio = document.getElementById('backgroundAudio');
  
  // Initial background setup without playing audio
  updateBackground();
});

// Function to toggle mute/unmute
function muteTrigger() {
  var img = document.getElementById('muteicon'); 
  if(isMuted === false){
    img.src = 'assets/SoundOffIcon.png';
    isMuted = true;
    audio.pause(); // Pause the audio
  } else {
    img.src = 'assets/SoundOnIcon.png';
    isMuted = false;
    audio.play(); // Play the audio
  }
}