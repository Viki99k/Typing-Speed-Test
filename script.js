const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
var originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
const msg = document.querySelector(".message");
const errorCount = document.querySelector(".error");
//text options
const textSelector = document.getElementById('text-selector');
const textContainer = document.getElementById('text-container');

const typingTexts = [
  "The quick brown fox jumps over the lazy dog. This sentence is a pangram, meaning it uses every letter of the alphabet at least once. It's often used to test fonts and typing speed. Practice with this classic to improve your WPM.",
  "In a world where technology advances at an incredible pace, the ability to adapt and learn new skills is more crucial than ever. From coding languages to digital marketing, a continuous desire for knowledge is key to staying relevant in the modern workforce.",
  "Artificial intelligence, or AI, is a rapidly evolving field of computer science dedicated to creating machines that can think, learn, and solve problems like humans. Its applications range from virtual assistants to medical diagnosis and are transforming industries worldwide.",
  "The sun dipped below the horizon, painting the sky in vibrant shades of orange, pink, and purple. A gentle breeze rustled through the leaves of the ancient oak tree, and the quiet chirping of crickets filled the air, creating a perfect sense of tranquility.",
  "To be or not to be, that is the question. Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles, and by opposing end them. To die, to sleep—no more."
];


var timer = [0,0,0,0];
var interval;
var timerRunning = false;
var errCnt =0;

// Add leading zero to numbers 9 or below (purely for aesthetics):
function leadingZero(time) {
    if (time <= 9) {
        time = "0" + time;
    }
    return time;
}

function updateText() {
    // Get the selected index from the dropdown
    const selectedIndex = textSelector.value;
    
    // Set the text of the container to the selected text from the array
    originText = typingTexts[selectedIndex];
     document.querySelector("#origin-text p").innerHTML = originText; // <-- Add this line
}
// Run a standard minute/second/hundredths timer:
function runTimer() {
    let currentTime = leadingZero(timer[0]) + ":" + leadingZero(timer[1]) + ":" + leadingZero(timer[2]);
    theTimer.innerHTML = currentTime;
    timer[3]++;

    timer[0] = Math.floor((timer[3]/100)/60);
    timer[1] = Math.floor((timer[3]/100) - (timer[0] * 60));
    timer[2] = Math.floor(timer[3] - (timer[1] * 100) - (timer[0] * 6000));
}

// Match the text entered with the provided text on the page:
function spellCheck() {
    let textEntered = testArea.value;
    let originTextMatch = originText.substring(0,textEntered.length);

    if (textEntered == originText) {
        clearInterval(interval);
        testWrapper.style.borderColor = "#429890";
    } else {
        if (textEntered == originTextMatch) {
            testWrapper.style.borderColor = "#65CCf3";
        } else {
            testWrapper.style.borderColor = "#E95D0F";
            errCnt++;
            errorCount.innerHTML = errCnt + " errors made";
        }
    }

}

// Start the timer:
function start() {
    let textEnterdLength = testArea.value.length;
    if (textEnterdLength === 0 && !timerRunning) {
        timerRunning = true;
        interval = setInterval(runTimer, 10);
    }
    console.log(textEnterdLength);
}

// Reset everything:
function reset() {
    clearInterval(interval);
    interval = null;
    timer = [0,0,0,0];
    timerRunning = false;
    errCnt = 0;

    testArea.value = "";
    theTimer.innerHTML = "00:00:00";
    testWrapper.style.borderColor = "grey";
}

function count(){
    let textEntered = testArea.value;
    let wordCount = textEntered.split(" ").length;
    let perMinCount;
    let perMinCharCount;
    if(timer[0] >= 1){
        perMinCount = wordCount / timer[0];
        perMinCharCount = textEntered.length / timer[0];

        msg.innerHTML = perMinCount + " words per minute" + "<br/>" +perMinCharCount + " characters per minute";
    }
    
}

// Event listeners for keyboard input and the reset
testArea.addEventListener("keypress", start, false);
testArea.addEventListener("keyup", spellCheck, false);
resetButton.addEventListener("click", reset, false);

//myfunction
testArea.addEventListener("keypress",count,false);

textSelector.addEventListener('change', updateText,false);