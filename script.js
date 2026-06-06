let boxes =  document.querySelectorAll(".box");
let rstBtn = document.querySelector("#rst-btn");
let newbtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let gameOver = false;
let count  = 0;

let turnO= true;
const arr = [[0,1,2],[0,3,6] ,
 [0,4,8] ,
   [1,4,7,] ,[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

   const resetGame = () => {
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count=0;
   }

   const enableBoxes = () => {
      gameOver=false;
    for(box of boxes){
       box.innerText=""
       box.disabled = false;
    }
   }

   const drawGame = () => {
    msg.innerText = "Match Draw";
msgContainer.classList.remove("hide");
   }
   
      rstBtn.addEventListener("click" , resetGame );
   newbtn.addEventListener("click" , resetGame );
   

   boxes.forEach((box) => {
       box.addEventListener("click" , () => {
        if(gameOver) return
        if(turnO) { //checks if turno=true if yes then proceeds
            box.style.color = "#706C61";
        box.innerText="X";
          turnO=false;
}
else {
            box.innerText="O";
            turnO=true;
            box.style.color = "#81F499";
}

   box.disabled = true;  
    count++;
checkWinner();

    })
   });
   const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
   }

   const checkWinner = () => {
    for(pattern of arr) {
               
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 =  boxes[pattern[1]].innerText ;
        let pos3 =  boxes[pattern[2]].innerText ;
        if(pos1!=="" && pos2!=="" && pos3!==""){
            if(pos1===pos2 && pos2===pos3){
                let player= pos1==="X" ? "Player1" : "Player2";
            gameOver=true;
                 showWinner(player);
                 return;
            }
        }
    
    }
    if(count===9) {
         drawGame();
      }
}
