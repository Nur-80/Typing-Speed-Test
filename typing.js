const textDisplay = document.getElementById("testText");
const inputBox = document.getElementById("inputText");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const progressBar = document.getElementById("progress");
const difficultySelect = document.getElementById("difficulty");

let sentencesData = {
    easy:[
        "typing is fun and easy",
        "practice typing every day",
        "coding is interesting"
    ],
    medium:[
        "javascript is powerful for web development",
        "practice improves typing accuracy",
        "web apps are built using html css and javascript"
    ],
    hard:[
        "advanced typing practice improves speed and accuracy",
        "web development requires creativity and logical thinking",
        "consistent typing practice helps build muscle memory"
    ]
};

let currentSentence = "";
let time = 60;
let timer = null;
let started = false;
let totalChars = 0;
let difficulty = "easy";

difficultySelect.addEventListener("change",e=>{
    difficulty = e.target.value;
    resetTest();
});

function loadSentence(){
    let arr = sentencesData[difficulty];
    currentSentence = arr[Math.floor(Math.random()*arr.length)];
    textDisplay.innerHTML = "";
    currentSentence.split("").forEach(letter=>{
    let span = document.createElement("span");
    span.innerText = letter;
    textDisplay.appendChild(span);
});

inputBox.value="";
progressBar.style.width="0%";
}

loadSentence();

inputBox.addEventListener("input",()=>{
    if(!started){
        timer = setInterval(updateTime,1000);
        started=true;
    }

    checkTyping();
});

function updateTime(){
    time--;
    timerEl.innerText = time;
    calculateWPM();
    if(time <= 0){
        clearInterval(timer);
        inputBox.disabled = true;
    }
}

function checkTyping(){
    let typed = inputBox.value.split("");
    let letters = textDisplay.querySelectorAll("span");
    let correct = 0;
    letters.forEach((letter,index)=>{
        let char = typed[index];
        if(char == null){
            letter.classList.remove("correct");
            letter.classList.remove("wrong");
        }
        else if(char === letter.innerText){
            letter.classList.add("correct");
            letter.classList.remove("wrong");
            correct++;
        }
        else{
            letter.classList.add("wrong");
            letter.classList.remove("correct");
        }
    });

    let accuracy = typed.length ? Math.floor((correct/typed.length)*100) : 0;
    accuracyEl.innerText = accuracy;
    let progress = (typed.length/currentSentence.length)*100;
    progressBar.style.width = progress+"%";
    if(typed.join("") === currentSentence){
        totalChars += currentSentence.length;
        loadSentence();
    }
}

function calculateWPM(){
    let minutes = (60 - time)/60;
    if(minutes > 0){
        let words = totalChars/5;
        let wpm = Math.floor(words/minutes);
        wpmEl.innerText = wpm;
    }
}

function resetTest(){
    clearInterval(timer);
    time = 60;
    started = false;
    totalChars = 0;
    inputBox.disabled = false;
    inputBox.value = "";
    timerEl.innerText = 60;
    wpmEl.innerText = 0;
    accuracyEl.innerText = 0;
    loadSentence();
}