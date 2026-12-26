let box=document.querySelectorAll(".box");
let rstbtn=document.querySelector("#rstbtn");
let newbtn=document.querySelector("#newbtn");
let winner=document.querySelector("#winner");
let showwin=document.querySelector("#showwin");

let turnX=true; // player0 & playerX

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

box.forEach((box)=>{
    box.addEventListener("click",()=>{
    if(turnX){
        box.innerText="X";
        box.style.backgroundColor="#4df572";
        turnX=false;
    }
    else{
        box.innerText="O";
        turnX=true;
         box.style.backgroundColor="#ebfa6a";

    }
    box.disabled=true;
     checkWinner();
    });
});


const checkWinner =()=>{
    for(let pattern of winpatterns){
      
      let pos1=  box[pattern[0]].innerText;
      let pos2=  box[pattern[1]].innerText;
      let pos3=  box[pattern[2]].innerText;
      
      if(pos1!=""&& pos2!="" && pos3!=""){
        if(pos1===pos2 && pos2===pos3 ){
            console.log("winner ",pos1);
            winner.innerHTML="winner "+pos1;
            showwin.classList.add("newshowwin");
            disabledboxes();
        }
      }

    }
};
rstbtn.addEventListener("click",()=>{
    resetgame();
});
newbtn.addEventListener("click",()=>{
    resetgame();
})



 const disabledboxes=()=>{
    for(let bo of box){
    bo.disabled=true;
      }
};

const enableboxes=()=>{
    for(let bo of box){
        bo.disabled=false;
          bo.innerText="";
          bo.style.backgroundColor="aqua";
    }
    winner.innerHTML="Winner";
};
const resetgame=()=>{
     enableboxes(); 
    turnX=true;
}