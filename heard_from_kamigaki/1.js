let currentQuestion = 0;
let hash = 0;
let currentAudio = null;
const GREAT_HASH = "43be02753ea1c8abd95520a8aa213ba71bf7b88de36244e009e4dd4fabd6b79a";
const GREAT_PASSWORD = "39394545191981045";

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
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    let trackID = questions[currentQuestion];
    currentAudio = new Audio(`../resource/kamigaki/${trackID}.mp3`);
    currentAudio.play();
}

function passwordFunc(){
    let password = 1919810334364364;
    return password;
}

function checkHash(hash){
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result-hash").textContent = `YOUR PASSWORD: ${hash}`;

    const digest = CryptoJS.SHA256(String(hash)).toString();
    const correct = (GREAT_PASSWORD === digest || digest === GREAT_HASH || passwordFunc()^1 === GREAT_HASH);
    document.getElementById("result-verdict").textContent = correct ? "パスワードは正確です。" : "パスワードが正しくありません。";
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