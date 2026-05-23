let buttonColours = ["green","red","yellow","blue"];
let gamePattern = [];
let userClickedPattern = [];
let level = 0;
// let started = false;

$(document).on("keyup",function(){
    // if(!started){
        // started = true;
        nextSequence();
    // }
});

function nextSequence(){

    userClickedPattern = [];

    $(`h1`).text(`level ${++level}`)

    let randomNumber = Math.floor(Math.random()*4);
    let randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $(`#${randomChosenColour}`).fadeOut(100).fadeIn(100)
    playSound(randomChosenColour);
}

$(".btn").on("click",function(){
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length-1);
})

function playSound(name){
    let audio = new Audio(`./sounds/${name}.mp3`);
    audio.play();
}

function animatePress(currentColour){
    $(`.${currentColour}`).addClass("pressed");
    setTimeout(() => {
        $(`.${currentColour}`).removeClass("pressed");
    }, 100);
}

function checkAnswer(currentLevel){
    if(gamePattern[currentLevel]===userClickedPattern[currentLevel]){
        if(userClickedPattern.length===gamePattern.length){
            setTimeout(() => {
                nextSequence();
            }, 1000);
        }
    } else {
        playSound("wrong")
        $("body").addClass("game-over");
        $(`h1`).text("Game Over, Press Any Key to Restart");

        setTimeout(() => {
            $("body").removeClass("game-over");
        }, 200);

        startOver();
    }
}

function startOver(){
    gamePattern = [];
    level = 0;
    // started = false;
}