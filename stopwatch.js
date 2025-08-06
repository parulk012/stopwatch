let start=document.getElementById("start");
let lap=document.getElementById("lap");
let div2=document.getElementById("div2");

let p1=document.getElementById("p1");
let p2=document.getElementById("p2");
let p3=document.getElementById("p3");
let p4=document.getElementById("p4");
let a=0;
let b=0;
let c=0;
let d=0;
let flag=1;
 let id;
start.addEventListener("click",()=>
{
 if(flag==1){
  start.innerHTML="stop";
  flag=0;
  id= setInterval(fun,10);
}
else{
start.innerHTML="start";
flag=1;
clearInterval(id);
}
})
    
function fun(){
  a++;
  p4.innerHTML= a%100;
  if(a>=100){
 b++;
 a=0;
 p3.innerHTML=b%60;
  }
   if(b>=60){
    c++;
  b=0;
  p2.innerHTML=c%60;
}
if(c>=60){
  d++;
  c=0;
  p1.innerHTML=d;
}
}





lap.addEventListener("click",show);

function show(){
  if(flag==0){
    let div3=document.createElement('div');
    div3.style.fontSize="60px";
    div3.style.textAlign="center";

    div3.innerHTML=p1.innerHTML+":"+p2.innerHTML+":"+p3.innerHTML+":"+p4.innerHTML;
    div2.appendChild(div3);
  }
   else{
    alert("start watch first!");
   }

  }


let b3=document.getElementById("b2");
function restart(){
  window.location.reload();
}
b3.addEventListener("click",restart);








