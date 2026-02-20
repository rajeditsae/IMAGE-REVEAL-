document.addEventListener("DOMContentLoaded", () => {
    const win = document.querySelector(".window");

    // Fast pixel reveal
    win.style.filter = "blur(14px)";
    setTimeout(() => {
        win.style.transition = "filter 0.2s ease";
        win.style.filter = "blur(0px)";
    }, 60);
});

// Prevent zoom bugs
document.addEventListener("gesturestart", function(e){
    e.preventDefault();
});

document.addEventListener("wheel", function(e){
    if(e.ctrlKey){
        e.preventDefault();
    }
}, { passive:false });
