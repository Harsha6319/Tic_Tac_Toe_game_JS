let boxes = document.querySelectorAll('.box');
let resetBUtton = document.querySelector('#reset-btn');
let winnerMessage = document.querySelector('.winnerMessage')
let winnerMessage_heading = document.querySelector('.winnerMessage_heading')
let span = document.querySelector('#span')

let player1 = true

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

let greetWinner = (pos1Val) => {
    winnerMessage_heading.innerText=`Congratulations You Won "${pos1Val}"`;
    resetBUtton.innerText='Start New Game';
}

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val==pos2Val && pos2Val==pos3Val && pos3Val==pos1Val) {
                greetWinner(pos1Val);
                player1=true;
                boxes[pattern[0]].style.color="red"
                boxes[pattern[1]].style.color="red"
                boxes[pattern[2]].style.color="red"
                boxes[pattern[0]].style.textDecoration="line-through"
                boxes[pattern[1]].style.textDecoration="line-through"
                boxes[pattern[2]].style.textDecoration="line-through"
            }
        }
    }
}


boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (player1===true) {
            box.innerText='X';
            player1=false;
        }else {
            box.innerText='O';
            player1=true;
        }
        box.disabled = true;

        checkWinner();
    })
})


resetBUtton.addEventListener('click', () => {
    boxes.forEach((box) => {
        box.innerText="";
        box.disabled = false;
        box.style.color="#000000"
        box.style.textDecoration="none"
    })
    winnerMessage_heading.innerText='';
    resetBUtton.innerText='Reset Game';
    player1=true;
})