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

// filter

document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;

    if (page === "shop") {
        showFilter();
    }

    if (page === "product-detail") {
        qtyInput();
        tabProduct();
    }

    if (page === "shopping-cart") {
        updateGrandTotal();
        updateTotalEl();
    }

    if (page === "payment") {
        showToast();
    }
});

function showFilter() {
    const filterSideBar = document.querySelector("#filter-sidebar");
    const buttonFilterClose = document.querySelector(".btn-filter-close");
    const buttonFilterShow = document.querySelector(".btn-filter-show");

    buttonFilterShow.addEventListener("click", (e) => {
        e.preventDefault();
        filterSideBar.classList.add("active");
    });

    buttonFilterClose.addEventListener("click", (e) => {
        e.preventDefault();
        filterSideBar.classList.remove("active");
    });

    document.querySelectorAll(".collapse-target").forEach((el) => {
        new bootstrap.Collapse(el, {
            toggle: true,
        });
    });
}

function qtyInput() {
    const minusButton = document.querySelector(".btn-quantity-decrease");
    const plusButton = document.querySelector(".btn-quantity-increase");
    const quantityInput = document.querySelector(".input-quantity");

    minusButton.addEventListener("click", () => {
        let currentValue = parseInt(quantityInput.value, 10) || 1;

        if (currentValue > Number(quantityInput.min)) {
            quantityInput.value = currentValue - 1;
        }
    });

    plusButton.addEventListener("click", () => {
        let currentValue = parseInt(quantityInput.value, 10) || 1;

        quantityInput.value = currentValue + 1;
    });

    quantityInput.addEventListener("input", () => {
        let currentValue = parseInt(quantityInput.value, 10) || 1;

        if (isNaN(currentValue) || currentValue < Number(quantityInput.min)) {
            currentValue = Number(quantityInput.min);
        }

        quantityInput.value = qty;
    });
}

function tabProduct() {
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
}

const cartItems = document.querySelectorAll(".cart-item");
const subtotalEl = document.querySelector(".subtotal");
const taxEl = document.querySelector(".tax");
const shippingCostEl = document.querySelector(".shipping-cost");
const shippingCost = parseInt(shippingCostEl.textContent.replace(/\./g, ""), 10);
const grandTotalEl = document.querySelector(".grand-total");

function updateGrandTotal() {
    let subtotal = 0;

    document.querySelectorAll(".cart-item").forEach((item) => {
        const totalPriceEl = item.querySelector(".cart-product-price-total p");

        if (totalPriceEl) {
            const total = parseInt(totalPriceEl.textContent.replace(/\./g, ""), 10);
            subtotal += total;
        }
    });

    subtotalEl.textContent = subtotal.toLocaleString("vi-VN");

    const tax = Math.round(subtotal * 0.1);
    taxEl.textContent = tax.toLocaleString("vi-VN");

    const grandTotal = subtotal + tax + shippingCost;
    grandTotalEl.textContent = grandTotal.toLocaleString("vi-VN");
}

function updateTotalEl() {
    cartItems.forEach((item) => {
        const minusButton = item.querySelector(".btn-quantity-decrease");
        const plusButton = item.querySelector(".btn-quantity-increase");
        const quantityInput = item.querySelector(".input-quantity");
        const totalPriceEl = item.querySelector(".cart-product-price-total p");
        const newPriceEl = item.querySelector(".cart-product-new-price");
        const newPrice = parseInt(newPriceEl.textContent.replace(/\./g, ""), 10);
        const deleteBtn = item.querySelector(".cart-product-delete button");

        // Price Total ==========================================================

        function updateTotal() {
            const qty = parseInt(quantityInput.value, 10) || 1;
            const total = newPrice * qty;
            totalPriceEl.textContent = total.toLocaleString("vi-VN");
            updateGrandTotal();
        }

        // Quantity Input =======================================================

        minusButton.addEventListener("click", () => {
            let qty = parseInt(quantityInput.value, 10) || 1;

            if (qty > Number(quantityInput.min)) {
                quantityInput.value = qty - 1;
                updateTotal();
            }
        });

        plusButton.addEventListener("click", () => {
            let qty = parseInt(quantityInput.value, 10) || 1;

            quantityInput.value = qty + 1;

            updateTotal();
        });

        quantityInput.addEventListener("input", () => {
            let qty = parseInt(quantityInput.value, 10);

            if (isNaN(qty) || qty < Number(quantityInput.min)) {
                qty = Number(quantityInput.min);
            }

            quantityInput.value = qty;
            updateTotal();
        });

        // Delete Button =======================================================

        deleteBtn.addEventListener("click", () => {
            item.remove();
            updateGrandTotal();
        });

        // update ============================================================
        updateTotal();
    });
}

function showToast() {
    const toastTrigger = document.getElementById("liveToastBtn");
    const toastLiveExample = document.getElementById("liveToast");

    if (toastTrigger) {
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);
        toastTrigger.addEventListener("click", () => {
            toastBootstrap.show();
        });
    }
}
