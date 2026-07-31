const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

function moveButton() 
{

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 20; 
    const maxY = window.innerHeight - buttonHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseenter", moveButton);

// Works on phones
noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
});

// Yes button
yesBtn.addEventListener("click", ()=>{

    document.body.innerHTML = `
    <div style="
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        background:linear-gradient(135deg,#ff5f9e,#ff9ec7);
        color:white;
        font-family:Arial;
        text-align:center;
    ">
        <h1 style="font-size:70px;">🥰</h1>

        <h1>네가 "네"라고 할 줄 알았어!❤️</h1>

        <p style="font-size:28px;margin-top:20px;">
            넌 방금 나를 세상에서 가장 행복한 사람으로 만들어 줬어! 💖
        </p>

        <div style="font-size:60px;margin-top:25px;">
            ❤️ 💕 💖 💘 💝
        </div>
    </div>
    `;

});