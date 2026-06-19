let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let massCont = document.querySelector(".mass-cont");
let newBtn = document.querySelector("#new-btn");
let para = document.querySelector("#massage");

let turnO = true;

const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
let count = 0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
            
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        
        count++;
        if(count==9){
            noWinner();
        }
        box.disabled = true;
        winCheck();
    });
});

const noWinner = () => {
    para.innerText = "IT IS DRAW";
    massCont.classList.remove("hide");
}



const showWinner = (winner)=> {
    para.innerText = `CONGRATULATIONS THE WINNER IS ${winner}`
    massCont.classList.remove("hide");
    disableBox();
    

}
const disableBox = ()=> {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBox = ()=> {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

let resetGame = ()=> {
    turnO = true;
    enableBox();
    massCont.classList.add("hide");
    count = 0;

}






const winCheck = ()=>{
    for(let pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val == pos2Val && pos2Val == pos3Val){
                showWinner(pos1Val);
            }
        }

    }
}

newBtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
console.log(count);