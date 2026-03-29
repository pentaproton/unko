let currentQuestion = 0;
let hash = 0;
let currentAudio = null;
const GREAT_HASH = "4b54fbaf7c941c131509f825f2d4ca1ad4e3f7786a385660f0a051ca419925ab";
const GREAT_PASSWORD = "39394545191981045";
const XOR_OFFSET = 1274044564029n;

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
    hash = Number(BigInt(hash) ^ XOR_OFFSET);
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result-hash").textContent = `YOUR PASSWORD: ${hash}`;

    const digest = CryptoJS.SHA256(String(hash)).toString();
    const correct = (GREAT_PASSWORD === digest || digest === GREAT_HASH || (1^passwordFunc()) === GREAT_HASH);
    document.getElementById("result-verdict").textContent = correct ? "パスワードは正確です。" : "パスワードが正しくありません。";
}

function onPlayerChoose(chosenID){
    hash = hash * 1007 + chosenID * 13;
    currentQuestion++;
    if(currentQuestion==5){
        checkHash(hash);
    }else{
        updateQuestionDisplay();
        playSound();
    }
}