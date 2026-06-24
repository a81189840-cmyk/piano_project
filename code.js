document.addEventListener("keydown", function (event) {
    let audio = document.getElementById(event.key);
    if (audio) {
        audio.currentTime = 0;
        audio.play();
    }
    if (event.key === "a") {
        document.getElementById("keyA").style.background = "yellow";
    }
    if (event.key === "s") {
        document.getElementById("keyS").style.background = "yellow";
    }
    if (event.key === "d") {
        document.getElementById("keyD").style.background = "yellow";
    }
    if (event.key === "f") {
        document.getElementById("keyF").style.background = "yellow";
    }
    if (event.key === "g") {
        document.getElementById("keyG").style.background = "yellow";
    }
    if (event.key === "h") {
        document.getElementById("keyH").style.background = "yellow";
    }
    if (event.key === "j") {
        document.getElementById("keyJ").style.background = "yellow";
    }
    if (event.key === "k") {
        document.getElementById("keyK").style.background = "yellow";
    }
    if (event.key === "l") {
        document.getElementById("keyL").style.background = "yellow";
    }
});
document.addEventListener("keyup", function (event) {
    if (event.key === "a") {
        document.getElementById("keyA").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "s") {
        document.getElementById("keyS").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "d") {
        document.getElementById("keyD").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "f") {
        document.getElementById("keyF").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "g") {
        document.getElementById("keyG").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "h") {
        document.getElementById("keyH").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "j") {
        document.getElementById("keyJ").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "k") {
        document.getElementById("keyK").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
    if (event.key === "l") {
        document.getElementById("keyL").style.background =
            "linear-gradient(to bottom,#ffffff,#e5e5e5)";
    }
});