const select = document.getElementById("sortSelect");
const grid = document.getElementById("moviesGrid");

select.addEventListener("change", () => {
    let cards = Array.from(document.querySelectorAll(".movie-card"));

    if (select.value === "az") {
        cards.sort((a, b) => {
            return a.dataset.title.localeCompare(b.dataset.title);
        });
    }

    if (select.value === "year") {
        cards.sort((a, b) => {
            return b.dataset.year - a.dataset.year;
        });
    }

    if (select.value === "latest") {
        cards.sort((a, b) => {
            return b.dataset.year - a.dataset.year;
        });
    }

    grid.innerHTML = "";
    cards.forEach(card => grid.appendChild(card));
});



// const btn = document.getElementById("openTrailer");
// const videoBox = document.getElementById("videoContainer");
// const video = document.getElementById("localTrailer");

// btn.onclick = () => {
//     videoBox.style.display = "block";
//     video.play();
// };

// closeBtn.onclick = () => {
//     modal.style.display = "none";
//     video.pause();
//     video.currentTime = 0;
// };

// window.onclick = (e) => {
//     if(e.target == modal){
//         modal.style.display = "none";
//         video.pause();
//         video.currentTime = 0;
//     }
// };
