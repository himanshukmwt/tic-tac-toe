let btn=document.querySelector("#reset-btn");
let msgs=document.querySelector(".msg-container");
let newBtn=document.querySelector("#new-btn");
let boxes=document.querySelectorAll(".box");
let msg=document.querySelector("#msg");

let turnO=true;

const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const enableBtn=()=>{
        for(let box of boxes){
            box.disabled=false;
            box.innerText="";
        }
}
const disableBtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

// btn.addEventListener("click",()=>{
//      msgs.classList.remove("hide");
// });
// newBtn.addEventListener("click",()=>{
//     msgs.classList.add("hide");
// });

const resetGame=()=>{
    turnO=true;
    enableBtn();
    msgs.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
        
    });
});

const showWinner=(winner)=>{
        msg.innerText=`Congratulations! winner is ${winner}`;
        msgs.classList.remove("hide");
        disableBtn();
}

const checkWinner=()=>{
    for(let pattern of winPattern ){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;

        if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                console.log("winner");
                showWinner(pos1Val);
            }
        }
    }
}
btn.addEventListener("click",resetGame);
newBtn.addEventListener("click",resetGame);




