const audioButton = document.getElementById("audioButton");
const myAudio = document.getElementById("myAudio");


audioButton.addEventListener("click", () => {
    myAudio.play();
});