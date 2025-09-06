let gameseq=[];
let userseq=[];

let btns=["red","yellow","green","purple"];

let started=false;
// its tells whether the game has staretd or not
let level=0;

let h1=document.querySelector('h1');
let h2=document.querySelector("h2");


document.addEventListener("keypress",function(){
    if (started==false){
        console.log("game has started"); 
        // it will let the game to start only one time
        started=true;

        levelUp();
    }
    
})

function gameflash(randbtn){
    randbtn.classList.add("flash");
    setTimeout(function(){
        randbtn.classList.remove("flash")
    },500);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },500);
}

function levelUp(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randindx=Math.floor(Math.random()*3);
    let randcolor=btns[randindx];
    // console.log(randcolor)
    
    let randbtn=document.querySelector(`.${randcolor}`);
    gameflash(randbtn)

    gameseq.push(randcolor);
    console.log(gameseq);

}
function btnpress(){
    console.log(this);
    let btn=this;
    userflash(btn);

    userColor=btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function checkAns(index){
    if (gameseq[index]==userseq[index]){
        if(userseq.length==gameseq.length){
            setTimeout(levelUp,1000);
        }   
    }else{
        h2.innerHTML=`Game Over! Your score is <b> ${level} </b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },350);
        reset();
    }
}
function reset(){
    started=0;
    gameseq=[];
    userseq=[];
    level=0;
}


