// search-form

// const searchForm = document.querySelector("#search-form");
// const buttonSearch = document.querySelector("#btn-search");
// const buttonSearchClose = document.querySelector(".sf-btn-close");

// buttonSearch.addEventListener("click", () => {
//     searchForm.classList.add("active");
// });
// buttonSearchClose.addEventListener("click", (e) => {
//     e.preventDefault();
//     searchForm.classList.remove("active");
// });
// searchForm.addEventListener("submit", (e) => {
//     e.preventDefault();
//     searchForm.classList.remove("active");
// });
// document.addEventListener("click", (e) => {
//     if (!searchForm.contains(e.target) && !buttonSearch.contains(e.target)) {
//         searchForm.classList.remove("active");
//     }
// });

// // Btn-mua-ngay

// function redirectToProduct() {
//     window.location.href = "product-detail.html";
// }

// // filter
// const filterSideBar = document.querySelector("#filter-sidebar");
// const buttonFilterClose = document.querySelector(".btn-filter-close");
// const buttonFilterShow = document.querySelector(".btn-filter-show");
// const backdropFilter = document.createElement("div");

// // backdropFilter.className("backdrop-filter");

// buttonFilterShow.addEventListener("click", (e) => {
//     e.preventDefault();
//     filterSideBar.classList.add("active");
//     // document.body.append(backdropFilter);
// });

// buttonFilterClose.addEventListener("click", (e) => {
//     e.preventDefault();
//     filterSideBar.classList.remove("active");
//     // backdropFilter.remove();
// });

// document.querySelectorAll(".collapse-target").forEach((el) => {
//     new bootstrap.Collapse(el, {
//         toggle: true,
//     });
// });

// document.addEventListener("DOMContentLoaded", () => {
//     const minusButton = document.querySelector(".btn-quantity-decrease");
//     const plusButton = document.querySelector(".btn-quantity-increase");
//     const quantityInput = document.querySelector(".input-quantity");

//     minusButton.addEventListener("click", () => {
//         let currentValue = Number(quantityInput.value);

//         if (currentValue > Number(quantityInput.min)) {
//             quantityInput.value = currentValue - 1;
//         }
//     });

//     plusButton.addEventListener("click", () => {
//         let currentValue = Number(quantityInput.value);

//         quantityInput.value = currentValue + 1;
//     });
// });

// product - detail - wrapped - white - black;

window.addEventListener("DOMContentLoaded", () => {
    const productWhite = document.querySelector("#product-white");
    const productBlack = document.querySelector("#product-black");
    const buttonWhite = document.querySelector("#btn-white");
    const buttonBlack = document.querySelector("#btn-black");

    productWhite.classList.add("active");
    productBlack.classList.remove("active");

    buttonBlack.classList.remove("active");
    buttonWhite.classList.add("active");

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
});

// Toast-for-coupon
