document.addEventListener("DOMContentLoaded", () => {
    const cartItems = document.querySelectorAll(".cart-item");
    const subtotalEl = document.querySelector(".subtotal");
    const taxEl = document.querySelector(".tax");
    const shippingCostEl = document.querySelector(".shipping-cost");
    const shippingCost = parseInt(shippingCostEl.textContent.replace(/\./g, ""), 10);
    const grandTotalEl = document.querySelector(".grand-total");

    function updateSubtotal() {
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
            updateSubtotal();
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
            updateSubtotal();
        });

        // update ============================================================
        updateTotal();
    });
});
