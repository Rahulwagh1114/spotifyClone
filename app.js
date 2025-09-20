const carts=document.querySelectorAll(".cart");
const audioPlayer=document.querySelector("#audioPlayer");
const progressBar = document.querySelector(".progressBar");
const currentTimeLabel=document.querySelector(".playBackBar label:first-child");
const durationLabel=document.querySelector(".playBackBar label:last-child");

carts.forEach(cart=>{
    cart.addEventListener("click",function(){
        const songSrc=cart.getAttribute("data-song");
        audioPlayer.src=songSrc;
        audioPlayer.play().catch(err => {
      console.log("Error:", err)
        });
    });
});
audioPlayer.addEventListener("loadedmetadata",()=>{
    progressBar.max=Math.floor(audioPlayer.duration);
    durationLabel.textContent = formatTime(audioPlayer.duration);

})
audioPlayer.addEventListener("timeupdate", () => {
    progressBar.value = Math.floor(audioPlayer.currentTime);
    currentTimeLabel.textContent = formatTime(audioPlayer.currentTime);
});

// agar user progress bar se seek kare
progressBar.addEventListener("input", () => {
    audioPlayer.currentTime = progressBar.value;
});

// time ko min:sec format me convert karne ka helper function
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}