let emojis=["💖","😊","💖","😊","😍","😍","🥰","🥰"];
emojis.sort(()=>0.5-Math.random());

let first=null, lock=false, matched=0;
let grid=document.getElementById("grid");

emojis.forEach(e=>{
  let d=document.createElement("div");
  d.className="card hidden";
  d.textContent=e;
  d.onclick=()=>{
    if(lock || !d.classList.contains("hidden")) return;
    d.classList.remove("hidden");

    if(!first){ first=d; }
    else{
      lock=true;
      if(first.textContent===d.textContent){
        matched+=2;
        first=null; lock=false;
        if(matched===emojis.length){
          document.getElementById("successSound").play();
          nextStage(2);
          startPhotos();
        }
      }else{
        document.getElementById("wrongSound").play();
        setTimeout(()=>{
          d.classList.add("hidden");
          first.classList.add("hidden");
          first=null; lock=false;
        },600);
      }
    }
  };
  grid.appendChild(d);
});

function nextStage(n){
  document.querySelectorAll(".stage").forEach(s=>s.classList.add("hidden"));
  document.getElementById("stage"+n).classList.remove("hidden");
}

let photos=[
"photos/rani1.jpg","photos/rani2.jpg","photos/rani3.jpg",
"photos/rani4.jpg","photos/rani5.jpg","photos/rani6.jpg"
];
let i=0;

function startPhotos(){
  document.getElementById("photoMusic").play();
  document.getElementById("photo").src=photos[0];
}

function nextPhoto(){
  i++;
  if(i<photos.length){
    document.getElementById("photo").src=photos[i];
  }else{
    document.getElementById("photoMusic").pause();
    nextStage(3);
  }
}

function loveYes(){
  document.getElementById("loveResult").innerHTML=
  "💖 मुझे पता था! Screenshot लेकर Ashish को भेज देना 😘";
}

function loveNo(){
  document.getElementById("loveResult").innerHTML=
  "😄 कोई बात नहीं, दोस्ती भी बहुत प्यारी होती है 💕";
}