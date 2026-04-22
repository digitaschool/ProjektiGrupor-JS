document.addEventListener('DOMContentLoaded', function() {
    
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    
    seeMoreBtn.addEventListener('click', function () {
        modalOverlay.classList.add('open');
    });


    modalClose.addEventListener('click', function () {
        modalOverlay.classList.remove('open');
    });

    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('open');
        }
    });
});

const modal = document.getElementById("newsModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.onclick = (e) => {
    e.preventDefault();
    modal.style.display = "flex";
};

closeBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if(e.target == modal){
        modal.style.display = "none";
    }
};
