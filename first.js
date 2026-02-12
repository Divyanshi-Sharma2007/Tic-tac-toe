let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newbtn = document.querySelector(".new");
let winmsg = document.querySelector(".winmsg");
let msg = document.querySelector(".win");
const winpat = [
                  [0,1,2],
                  [3,4,5],
                  [6,7,8],
                  [0,3,6],
                  [1,4,7],
                  [2,5,8],
                  [0,4,8],
                  [2,4,6]
];
  
let turnO = true;
    let enable = ()=>{
     for(let box of boxes){
            box.disabled = false;
           box.innerText = "";
     }
   }

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       if(turnO){
       for(let box of boxes){
        box.classList.add("forO");
           }
      box.innerText = "O";
      turnO = false;
    } 
    else{
                for(let box of boxes){
        box.classList.add("forO");
        box.classList.remove("forX");
      }
      box.innerText = "X";
    turnO = true;
  }
    box.disabled = true;
    win();
    });
}
);   
     let disable = ()=>{
        for(let box of boxes){
          box.disabled = true;
        }
     }
    let showwin = (winner)=>{
      msg.innerText = `Congratualations! the winner is ${winner}`;
      winmsg.classList.remove("hide");
      disable();
    }

  const win = ()=>{
     for(let pat of winpat){
    let pos1 = boxes[pat[0]].innerText;
    let pos2 = boxes[pat[1]].innerText;
    let pos3 = boxes[pat[2]].innerText;

    if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
              showwin(pos1);
         }
       }
     }
  };
      let resetbtn = () =>{
       turnO = true;
        enable();
    winmsg.classList.add("hide");
 }

     newbtn.addEventListener("click",resetbtn);
     reset.addEventListener("click",resetbtn);