let boxes=document.querySelectorAll(".box");
let Rbtn=document.querySelector("#resetbtn");
let newbutton=document.querySelector("#newbtn");
let winmsg=document.querySelector(".winnermsg");
let msgcontainer=document.querySelector("#msg");
let draw=document.querySelector(".draw");
let buttons=document.querySelector(".newbt");
let turnX=true;
let count=0;
let wincount=0;
let winPattern=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

const disableboxes=()=>{
    for(box of boxes)
    box.disabled=true;
}
const enableboxes=()=>{
    for(box of boxes){
    box.disabled=false;
    box.innerText="";
    }
}
const showWinner=(winner)=>{
   
    msgcontainer.innerText=`winner is ${winner}`;
    winmsg.classList.remove("hide");      
    buttons.classList.remove("hide");
        disableboxes();
};
const resetgame=()=>{
    turnX=true;
    count=0;
    wincount=0;
    draw.classList.add("hide");
    buttons.classList.add("hide");
    enableboxes();
    
}
const checkwinner=()=>{

    for(pattern of winPattern)
    {
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!="")
        {
            if(pos1===pos2 && pos2===pos3)
            {
                wincount=1;
                console.log("winner");
                showWinner(pos1);
            }
        }
    }
};
boxes.forEach((box)=>{ 

    box.addEventListener("click",()=>{

        if(turnX){
            box.style.color="brown";
            box.innerText="X";
            turnX=false;
        }
        else{
            box.style.color="pink";
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        count++;
        checkwinner();
        if(count==9 && wincount==0)
            {
                draw.classList.remove("hide");
            }
    })
});

Rbtn.addEventListener("click",()=>{
    resetgame();
    winmsg.classList.add("hide");
})

newbutton.addEventListener("click",()=>{
    resetgame();
    winmsg.classList.add("hide");
})