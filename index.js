const play = document.querySelector(".intro_nav button:nth-of-type(1)");
const settings = document.querySelector(".intro_nav button:nth-of-type(2)");
const About = document.querySelector(".intro_nav button:nth-of-type(3)");
const gameBox = document.querySelector(".intro_nav");
const intiBox = document.querySelector(".inti_box");
const okBtn = document.querySelector(".inti_box button");
const CplayerControl = document.querySelectorAll('.player_control div');
const gameView = document.querySelector(".game");
const scoreBoard = document.querySelector(".scoreBoard");
const Rock = document.querySelector(".player_control div:nth-of-type(1)");
const Paper = document.querySelector(".player_control div:nth-of-type(2)");
const Scissors = document.querySelector(".player_control div:nth-of-type(3)");
const resultTxt = document.querySelector(".resultTxt");
const Start = document.querySelector(".start");
let pcScoreInput = document.querySelector(".pcScoreBoard span");
let PlayerScoreInput = document.querySelector(".PlayerScoreBoard span")
let pcScore = 0;
let playerScore = 0;
let fOption;
let roundPlayed = false;
const nextRoundBtn = document.querySelector(".nextRound");
let finalMsgRound = document.querySelector(".endMsg span");
const endMsg = document.querySelector(".endMsg");
const playAgainBtn = document.querySelector(".playAgain")
let noRoundsPlayed = 1;
const pcPlayer = () => {
    const optionsPC = ["Rock", 'Paper', "Scissors"];
    const randonIndex = Math.floor(Math.random() * optionsPC.length);
    fOption = optionsPC[randonIndex];
    console.log(fOption)

}
play.onclick = function () {
    gameBox.classList.add("diplay")
    document.body.style.backgroundColor = "#181a1f";
    document.body.style.backgroundImage = "none";
    intiBox.style.display = "flex"
    pcPlayer()


}
okBtn.onclick = function () {
    intiBox.style.display = "none"
    CplayerControl.forEach(div => { div.style.display = "block" });
    scoreBoard.style.display = "flex"
    gameView.style.display = "flex"
}
const won = () => {
    playerScore++
}
const lost = () => {
    pcScore++
}
const updateScores = () => {
    PlayerScoreInput.textContent = playerScore;
    pcScoreInput.textContent = pcScore;
    resultTxt.textContent = `PC chose ${fOption}. ${resultTxt.textContent}`;
};
const gameWon = () => {
    if (noRoundsPlayed == 10) {
        Rock.style.display = "none"
        Paper.style.display = "none"
        Scissors.style.display = "none"
        nextRoundBtn.style.display = "none"
        endMsg.style.display = "flex"

        if (playerScore > pcScore) {
            finalMsgRound.innerHTML = "you won !!!"
        }
        else if (pcScore > playerScore) {
            finalMsgRound.innerHTML = "you lost !!!"
        }
        else if (pcScore === playerScore) {
            finalMsgRound.innerHTML = "DRAW"
        }
    }
}

const score = () => {
    pcPlayer()

    Rock.onclick = function () {
        if (roundPlayed) return;
        if (fOption === "Rock") {
            resultTxt.innerHTML = "Draw"
        } else if (fOption == "Paper") {
            resultTxt.innerHTML = "pc won"
            lost()
        }
        else {
            resultTxt.innerHTML = "you  won"
            won()

        }
        roundPlayed = true;
        nextRoundBtn.style.display = "block";
        resultTxt.style.display = "block";
        gameWon()
        updateScores()
    }
    Paper.onclick = function () {
        if (roundPlayed) return;
        if (fOption == "Rock") {
            resultTxt.innerHTML = "You won"
            won()
        } else if (fOption == "Paper") {
            resultTxt.innerHTML = "Draw"

        }
        else {
            resultTxt.innerHTML = "PC won"
            lost()

        }
        nextRoundBtn.style.display = "block";
        resultTxt.style.display = "block";
        roundPlayed = true;
        gameWon()
        updateScores()
    }
    Scissors.onclick = function () {
        if (roundPlayed) return;
        if (fOption == "Rock") {
            resultTxt.innerHTML = "PC won"
            lost()
        } else if (fOption == "Paper") {
            resultTxt.innerHTML = "You won"
            won()
        }
        else {
            resultTxt.innerHTML = "Draw"

        }
        roundPlayed = true;
        nextRoundBtn.style.display = "block";
        resultTxt.style.display = "block";
        gameWon()
        updateScores()
    }

}

const nextRound = () => {
    pcPlayer()
    console.log(fOption)
}
nextRoundBtn.onclick = function () {
    nextRound()
    ++noRoundsPlayed
    nextRoundBtn.style.display = "none"
    resultTxt.style.display = "none"
    roundPlayed = false;
    console.log(noRoundsPlayed)
}

playAgainBtn.onclick = function () {
    Rock.style.display = "block";
    Paper.style.display = "block";
    Scissors.style.display = "block";
    endMsg.style.display = "none";
    roundPlayed = false;
    pcScore = 0;
    playerScore = 0;
    noRoundsPlayed = 1;
    pcPlayer();
    updateScores();
    resultTxt.textContent = "";
}
Start.onclick = function () {
    PlayerScoreInput.innerHTML = playerScore
    pcScoreInput.innerHTML = pcScore
    console.log(fOption)
    Start.style.display = "none"
    score()
}


