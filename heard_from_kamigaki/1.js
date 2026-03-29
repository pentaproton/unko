let currentQuestion = 0;
let hash = 0;

const questions = [0,1,2,3,4];

function startQuiz(){
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz").style.display = "flex";
    playSound();
}

function playSound(){
    let trackID = questions[currentQuestion];
    let audio = new Audio(`../resource/kamigaki/${trackID}.mp3`);
    audio.play();
}

function onPlayerChoose(chosenID){
    hash = hash * 30 + chosenID;
    currentQuestion++;
    if(currentQuestion==5){
        checkHash(hash);
    }else{
        console.log("proceed to question " + currentQuestion);
    }
}