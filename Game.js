let gameseq = [];
let userseq = [];
let highestScore = [];

let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;


let h2 = document.querySelector("h2");
let allBtn = document.querySelectorAll(".btn");
const mySound = new Audio('sound.mp3');

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game Started");
        started = true;
        levelup();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);

};

function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIxd = Math.floor(Math.random() * 3); 
    let randcol = btns[randIxd];
    let randBtn = document.querySelector(`.${randcol}`);
    
    gameseq.push(randcol); 
    gameFlash(randBtn);
};

function checkAns(idx){

    if(userseq[idx] === gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout( levelup , 1000);
        }
    }else{
        highestScore.push(level);
        let max = Math.max(...highestScore);
        h2.innerHTML = `Highest Score is <b>${max}<b> <br><br> Game Over! Your Score was <b>${level}<b> <br> Press any key to start.`;

        document.querySelector("body").style.backgroundColor = "red";
        mySound.play();
        setTimeout(function() {
             document.querySelector("body").style.backgroundColor = "white";
             mySound.pause();
        }, 2300);
        
        reset();
    }
};
 
function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
};

for(btn of allBtn) {
    btn.addEventListener("click", btnPress);
};

function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
};