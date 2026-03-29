let currentQuestion = 0;
let hash = 0;

const questions = [0,1,2,3,4];

function startQuiz(){
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz").style.display = "flex";
    updateQuestionDisplay();
    playSound();
}

function updateQuestionDisplay(){
    document.getElementById("question-number").textContent = `問 ${currentQuestion + 1} / ${questions.length}`;
}

function playSound(){
    let trackID = questions[currentQuestion];
    let audio = new Audio(`../resource/kamigaki/${trackID}.mp3`);
    audio.play();
}

function checkHash(hash){
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result-hash").textContent = `hash: ${hash}`;
}

function onPlayerChoose(chosenID){
    hash = hash * 30 + chosenID;
    currentQuestion++;
    if(currentQuestion==5){
        checkHash(hash);
    }else{
        updateQuestionDisplay();
        playSound();
    }
}