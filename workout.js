// Isabella Souza CS111 Project 3: Workout generator and Tabata timer

// AHHHHHHHHHHHHHHHHHH 

let chosenExercises = [];

// Function to handle tab switching
function openTab(event, tabId) {
  // Hide tab content panels
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(panel => panel.style.display = 'none');

  // Remove active styling from all buttons
  const buttons = document.querySelectorAll('.tab-button');
  buttons.forEach(btn => btn.classList.remove('active'));

  // Show which selected tab is active
  document.getElementById(tabId).style.display = 'block';
  event.currentTarget.classList.add('active');
}



// spot to store the pill button things for the exercise focus dropdown
const availableOptions = [
  "Core", 
  "Squat", 
  "Single-Leg", 
  "Back",
  "Chest", 
  "Arms", 
  "Cardio",
];

let selected = [];

// DOM elements for the dropdown
const container = document.getElementById("tagSelect");
const selectBox = document.getElementById("selectBox");
const searchInput = document.getElementById("searchInput");
const dropdownList = document.getElementById("dropdownList");

function render() {
    selectBox.querySelectorAll(".pill").forEach(p => p.remove());
    
    // Render the selected pills
    selected.forEach(item => {
        const pill = document.createElement("span");
        pill.className = "pill";
        pill.innerHTML = `${item} <button type="button" aria-label="Remove ${item}">&times;</button>`;
        pill.querySelector("button").addEventListener("click", (e) => {
            e.stopPropagation();
            selected = selected.filter(i => i !== item);
            render();
        });
        selectBox.insertBefore(pill, searchInput);
    });

    const query = searchInput.value.toLowerCase();
    const filtered = availableOptions.filter(
        opt => !selected.includes(opt) && opt.toLowerCase().includes(query)
    );
    
    // Render the dropdown list
    dropdownList.innerHTML = "";
    filtered.forEach(opt => {
        const li = document.createElement("li");
        li.textContent = opt;
        li.addEventListener("click", () => {
            selected.push(opt);
            searchInput.value = "";
            searchInput.focus();
            render();
        });
        dropdownList.appendChild(li);
    });
}

// event listeners for opening the dropdown and handling input
selectBox.addEventListener("click", () => {
    searchInput.focus();
    dropdownList.classList.add("open");
});

// dropdown when clicking
searchInput.addEventListener("focus", () => dropdownList.classList.add("open"));
searchInput.addEventListener("input", render);

// backspace to remove last selected item
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && searchInput.value === "" && selected.length > 0) {
        selected.pop();
        render();
    }
});

// close the dropdown when clicking outside of it
document.addEventListener("click", (e) => {
    if (!container.contains(e.target)) {
        dropdownList.classList.remove("open");
    }
});

// Initial render (display)
render();


// Array of random exercises by focus type

let workout = [];

const randomWorkouts = {
    "Core": [
        "Plank",
        "Russian Twists",
        "Bicycle Crunches",
        "Leg Raises",
        "Mountain Climbers",
    ],
    "Squat": [
        "Bodyweight Squats",
        "Jump Squats",
        "Goblet Squats",
        "Bulgarian Split Squats",
        "Sumo Squats",
    ],
    "Single-Leg": [
        "Single-Leg Romanian Deadlifts",
        "Pistol Squats",
        "Step-Ups",
        "Single-Leg Glute Bridges",
        "Single-Leg Calf Raises",
    ],
    "Back": [
        "Dumbbell Reverse Flys",
        "Bent-Over Rows",
        "Pull-Ups",
        "Push-Ups",
        "Y Pulldowns",
        "Supermans",
    ],
    "Chest": [
        "Dumbbell Bench Press",
        "Dumbbell Chest Flys",
        "Push-Ups",
        "Incline Push-Ups",
    ],
    "Arms": [
        "Bicep Curls",
        "Hammer Curls",
        "Overhead Tricep Extensions",
        "Concentration Curls",
        "Lateral Raises",
        "Tricep Dips",
    ],
    "Cardio": [
        "Jumping Jacks",
        "Burpees",
        "High Knees",
        "Mountain Climbers",
        "Jump Rope",
    ]
}




// Get DOM elements for validation and generations
const exerciseInput = document.getElementById('exercise-amount-input');
const intensityInput = document.getElementById('intensity-input');
const generateButton = document.getElementById("generate-button");
const workoutList = document.getElementById("workout-list");

//function to validate the exercise amount input
function validateExerciseAmount() {
    const exerciseAmount = parseInt(exerciseInput.value.trim());
    if (isNaN(exerciseAmount) || exerciseAmount < 1 || exerciseAmount > 5) {
    alert("Please enter a valid number of exercises from 1 to 5.");
    return false;
  } 
  return true;
}

function generateWorkout() {
    // Validation checks
    if (selected.length === 0) {
        alert("Please select at least one muscle group.");
        return;
    }
    if (!validateExerciseAmount()) {
        return;
    }
    if (!intensityInput.value) {
        alert("Please select an intensity level.");
        return;
    }

    // Clear the previous workout list
    workoutList.innerHTML = "";

    // Generate random workouts for each selected muscle group
    //chosenExercises = [];
    const selectedMuscleGroups = selected;
    const exerciseAmount = parseInt(exerciseInput.value.trim());
    for (let count = 0; count < exerciseAmount; count++){
        for (let i = 0; i < selectedMuscleGroups.length; i++) {
            const muscle = selectedMuscleGroups[i];
            const workouts = randomWorkouts[muscle];
            const randomIndex = Math.floor(Math.random() * workouts.length);
            chosenExercises.push(workouts[randomIndex]);
        }
    }
    

    updateWorkoutDisplay(chosenExercises); 
    updateTabataUI(chosenExercises);
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        generateWorkout();
    }
}
// Assign the onkeydown property directly

generateButton.addEventListener("click", generateWorkout);
exerciseInput.onkeydown = handleKeyPress;

function clearInput() {
    searchInput.value = '';
    exerciseInput.value = '';
    intensityInput.value = '';

    searchInput.focus();
}

function updateWorkoutDisplay(chosenExercises) {
    // 1. Clear out any previous workouts from the list
    workoutList.innerHTML = "";

    // 2. Loop through each exercise in my array
    for (let i = 0; i < chosenExercises.length; i++) {
        const exercise = chosenExercises[i];

        // 3. Create a separate <li> for each exercise
        const listItem = document.createElement('li');
        listItem.className = 'workout-item';
    
        //exercise container
        const exerciseContainer = document.createElement('div');
        exerciseContainer.className = 'exercise-container';

        //exercise name container
        const exerciseNameContainer = document.createElement('span');
        exerciseNameContainer.className = 'exercise-name';
        
        //muscle group side indicator element
        const muscleGroupIndicator = document.createElement('span');
        muscleGroupIndicator.className = 'muscle-group-indicator';

        const exerciseNameElement = document.createTextNode(exercise);

        const intensityText = document.createElement('span');
        intensityText.textContent = intensityInput.options[intensityInput.selectedIndex].text;
            if (intensityInput.value === "1") {
                intensityText.style.color = "green";
            } else if (intensityInput.value === "2") {
                intensityText.style.color = "orange";
            } else if (intensityInput.value === "3") {
                intensityText.style.color = "red";
            }    
        
        // Create delete button with onclick attribute
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        deleteButton.setAttribute('onclick', `deleteWorkout(${i})`);
    
        // Append elements to containers
        exerciseNameContainer.appendChild(muscleGroupIndicator);
        exerciseNameContainer.appendChild(exerciseNameElement);
    
        exerciseContainer.appendChild(exerciseNameContainer);
        exerciseContainer.appendChild(intensityText);
    
        listItem.appendChild(exerciseContainer);
        listItem.appendChild(deleteButton);
    
        // Add it to the <ul> list on the page
        workoutList.appendChild(listItem);
    }
}



// Function to delete a specific exercise
function deleteWorkout(index) {
  // Remove task from both arrays
  workoutList.splice(index, 1);
  
  // Update the display
  updateWorkoutDisplay();
}

// Function to clear all workouts
function clearWorkouts() {
  // Clear both arrays
  workoutList = [];
  
  
  // Update the display
  updateWorkoutDisplay();
}

// Initial input field setup and display update
window.onload = function() {
  // Initial update of workout display
  updateWorkoutDisplay();
};



//tabata tiner
let currentWorkoutList = []; 

// Tabata Settings
const WORK_TIME = 20;
const REST_TIME = 10;
const TOTAL_ROUNDS = 8;


// Timer State
let timeLeft = WORK_TIME;
let currentRound = 1;
let isWorkPhase = true;
let timerInterval = null;

// HTML Elements
const phaseLabel = document.getElementById("phaseLabel");
const roundLabel = document.getElementById("roundLabel");
const currentExercise = document.getElementById("currentExercise");
const timerDisplay = document.getElementById("timerDisplay");
const startButton = document.getElementById("startBtn");
const pauseButton = document.getElementById("pauseBtn");
const resetButton = document.getElementById("resetBtn");
updateTabataUI();

function updateTabataUI() {
   // Format MM:SS
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
     timerDisplay.textContent = 
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  // Update Phase & Round text
    phaseLabel.textContent = isWorkPhase ? "WORK" : "REST";
    roundLabel.textContent = `Round ${currentRound} of ${TOTAL_ROUNDS}`;

  // Pick exercise for the current round (loops back if fewer than 8 exercises)
    if (currentWorkoutList.length > 0) {
        const exerciseIndex = (currentRound - 1) % currentWorkoutList.length;
        const exerciseName = currentWorkoutList[exerciseIndex];
        currentExercise.textContent = isWorkPhase 
        ? `Current: ${exerciseName}` 
        : `Up Next: ${exerciseName}`;
    } else {
        currentExercise.textContent = "Generate a workout first!";
    }
}

startButton.addEventListener("click", () => {
    if (timerInterval !== null) return;
    updateTabataUI();

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
        timeLeft--;
        updateTabataUI();
        } else {
        // Switch between Work and Rest
        if (isWorkPhase) {
            if (currentRound >= TOTAL_ROUNDS) {
            // Finished all 8 rounds
            clearInterval(timerInterval);
            timerInterval = null;
            phaseLabel.textContent = "DONE!";
            currentExercise.textContent = "Tabata Complete!";
            return;
            }
            isWorkPhase = false;
            timeLeft = REST_TIME;
        } else {
            isWorkPhase = true;
            currentRound++;
            timeLeft = WORK_TIME;
        }
        updateTabataUI();
        }
    }, 1000);
});

pauseButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    currentRound = 1;
    isWorkPhase = true;
    timeLeft = WORK_TIME;
    updateTabataUI();
});