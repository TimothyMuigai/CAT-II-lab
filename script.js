const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("videoBtn");

button.addEventListener("click", function () {

    if (video.style.display === "none") {
        video.style.display = "block";
        video.play();
    }
    else if (!video.paused) {
        video.pause();
        video.style.display = "none";
    }
    else {
        video.play();
    }

});