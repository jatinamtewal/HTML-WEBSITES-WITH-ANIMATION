
// Detecting Button Press

var range=document.querySelectorAll(".drum").length;
for(var i=0;i<range;i++){
    document.querySelectorAll(".drum")[i].addEventListener("click",function(){
        var buttonInnerHTML =this.innerHTML;    
        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
    });
}





// Detecting KeyPress

document.addEventListener("keypress",function(event){
    makeSound(event.key);
    buttonAnimation(event.key);
});

// Making Sound
function makeSound(key){
    switch (key) {
        case "w" :
            new Audio("sounds/crash.mp3").play();
            break;  
        case "a" :
            new Audio("sounds/kick-bass.mp3").play();
            break;
        case "s" :
            new Audio("sounds/snare.mp3").play();
            break;
        case "d" :
            new Audio("sounds/tom-1.mp3").play();
            break;
        case "j" :
            new Audio("sounds/tom-2.mp3").play();
            break;
        case "k" :
            new Audio("sounds/tom-3.mp3").play();
            break;
        case "l" :
            new Audio("sounds/tom-4.mp3").play();
            break;            
                                                                    
        default:
            break;
    }
}


function buttonAnimation(currentkey){

    activeButton=document.querySelector("."+currentkey);
    activeButton.classList.add("pressed");

    setTimeout(function(){
        activeButton.classList.remove("pressed")},100);

}