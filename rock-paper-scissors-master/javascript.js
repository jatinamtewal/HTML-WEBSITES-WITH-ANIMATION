var button = document.getElementById('button'); // Assumes element with id='button'

button.onclick = function() {
    var div = document.getElementsByClassName('rules-section');
    var head = document.getElementsByClassName("header");
    // console.log(head);
    // if(div[0].contains("displaynone")){
    //     div[0].classList.remove("displaynone");
    // }else{
    //     div[0].classList.add("displaynone");
    // }
    // console.log(div[0]);
    if (div[0].style.display === 'block') {
        div[0].style.display = 'none';
        head[0].classList.remove("darkheader");
    }
    else {
        div[0].style.display = 'block';
        head[0].classList.add("darkheader");
    }
};


// console.log(imgsrc);
// x="Jai Ho Re";
// console.log(x);
const imgtag = document.getElementsByTagName("img");

const imgPressed = e => {
   console.log(e.target.id);  // Get ID of Clicked Element
   console.log((e.target.className).split(" ")[2]);
   let img= document.getElementById(e.target.id).src.split("00")[1];
    let imgsrc=(img);
    window.sessionStorage.setItem("imgsrc",imgsrc);
    window.sessionStorage.setItem("imgclass",(e.target.className).split(" ")[2]);
    // console.log(document.getElementsByClassName("userimg").src="."+imgsrc);
}
// console.log(buttonPressed);
for (let image of imgtag) {
  image.addEventListener("click", imgPressed);
}

// Game.html

let randomNumber1= Math.floor((Math.random()*3)+1);
// console.log(randomNumber1);

let img=0;
switch (randomNumber1){
    case 1:
        img="rock";
        break;
    case 2:
        img="scissors";
        break;
    case 3:
        img="paper";
        break;
}
// console.log(img);
let botimgsrc="./images/icon-"+img+".svg";
// console.log(botimgsrc);

// const myTimeout = setTimeout(showbotimg, 2000);

// function showbotimg() {
//   document.getElementById("demo").innerHTML = "Happy Birthday!"
// }

let bot=document.getElementById("botimg");
bot.src=botimgsrc;
console.log(bot);
bot.classList.add("img-"+img+"-color");

// let userimg=document.getElementById("userimg");
// console.log(userimg.src);

let userimgsrc=(sessionStorage.getItem("imgsrc"));
console.log(userimgsrc);
let userimgnmbr=0;
switch(userimgsrc){
    case "/images/icon-rock.svg":
        userimgnmbr=1;
        break;
    case "/images/icon-scissors.svg":
        userimgnmbr=2;
        break; 
    case "/images/icon-paper.svg":
        userimgnmbr=3;
        break; 
}

document.getElementById("matchscore").innerHTML=window.localStorage.getItem("indexscore");

console.log(userimgnmbr);
console.log(randomNumber1);
let diff=userimgnmbr-randomNumber1;
// let count=0;
let score=document.getElementById("matchscore");
window.sessionStorage.setItem("countn",score.innerHTML);
let countn=window.sessionStorage.getItem("countn");
let count=1;
console.log(count);
// sessionStorage.removeItem("count");
console.log(diff);
    if(diff===-1 || diff===2){
        console.log("User Win");
        document.getElementById("playtext").innerHTML="YOU WIN";
        document.getElementById("playagainbtn").style.color="hsl(230, 89%, 65%)";
        document.getElementById("userimg").classList.add("boxshadow");
        count=window.sessionStorage.getItem("countn");
        count++;
        window.sessionStorage.setItem("countn",count);
        document.getElementById("matchscore").innerHTML=window.sessionStorage.getItem("countn");
    }else if(diff===1 ||diff ===-2){
        console.log("User loss");
        document.getElementById("botimg").classList.add("boxshadow");
        document.getElementById("playagainbtn").style.color="hsl(349, 70%, 56%)";
        document.getElementById("playtext").innerHTML="YOU LOSS";
        count=window.sessionStorage.getItem("countn");
        count--;
        window.sessionStorage.setItem("countn",count);
        document.getElementById("matchscore").innerHTML=window.sessionStorage.getItem("countn");
    }else{
        console.log("draw");
        document.getElementById("botimg").classList.add("boxshadow");
        document.getElementById("userimg").classList.add("boxshadow");
        document.getElementById("playagainbtn").style.color="hsl(40, 84%, 53%)";
        document.getElementById("playtext").innerHTML="MATCH DRAW";
        count=window.sessionStorage.getItem("countn");
        
        window.sessionStorage.setItem("countn",count);
        document.getElementById("matchscore").innerHTML=window.sessionStorage.getItem("countn");
    }



// user will win on -1,2 and lose on 1,-2


// TODOS -->playtext dynamic color class,score text dyna,botimg borderclass,rules section

// console.log(document.querySelector("img").src);

// document.addEventListener('click', function handleClicx(eventkOutsideBo) {
//     const box = document.getElementsByClassName('rules-section');
//     console.log(box);
//     if (!box.contains(event.target)) {
//     box.classList.add("display");
//     console.log("not ok");
//     }else{
//         console.log("okay");
//     }
// });