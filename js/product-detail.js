// product - detail - wrapped - white - black;
const productWhite = document.querySelector("#product-white");
const productBlack = document.querySelector("#product-black");
const buttonWhite = document.querySelector("#btn-white");
const buttonBlack = document.querySelector("#btn-black");

window.addEventListener("DOMContentLoaded", () => {
    productWhite.classList.add("active");
    productBlack.classList.remove("active");

    buttonBlack.classList.remove("active");
    buttonWhite.classList.add("active");
});

buttonWhite.addEventListener("click", (e) => {
    e.preventDefault();

    productBlack.classList.remove("active");
    productWhite.classList.add("active");

    buttonBlack.classList.remove("active");
    buttonWhite.classList.add("active");
});
buttonBlack.addEventListener("click", (e) => {
    e.preventDefault();

    productWhite.classList.remove("active");
    productBlack.classList.add("active");

    buttonWhite.classList.remove("active");
    buttonBlack.classList.add("active");
});
