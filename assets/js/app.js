const labelBtn = document.querySelector("#label_btn")
const labelOverlay = document.querySelector("#label_overlay")
let isModalOpen = false
const labelExit = document.querySelector(".label_modal_exit")
const cancelBtn = document.querySelector(".label_modal_btn_cancel ")

function openModal() {
    labelOverlay.style.display = "block";
    isModalOpen = true;
}

function closeModal() {
    labelOverlay.style.display = "none";
    isModalOpen = false;
}

labelBtn.addEventListener("click", openModal);

labelExit.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);