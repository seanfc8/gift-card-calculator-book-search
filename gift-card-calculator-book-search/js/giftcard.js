document.addEventListener("DOMContentLoaded", () => {

    // DOM Elements
    // Collects all inputs, error fields and result spans.
    const form = document.getElementById("giftcardForm");
    const valueInput = document.getElementById("cardValue");
    const quantityInput = document.getElementById("quantity");

    const valueError = document.getElementById("valueError");
    const quantityError = document.getElementById("quantityError");
    const deliveryError = document.getElementById("deliveryError");

    const resultsPanel = document.getElementById("resultsPanel");
    const subtotalExVatSpan = document.getElementById("subtotalExVat");
    const vatAmountSpan = document.getElementById("vatAmount");
    const handlingFeeSpan = document.getElementById("handlingFee");
    const shippingFeeSpan = document.getElementById("shippingFee");
    const giftWrapFeeSpan = document.getElementById("giftWrapFee");
    const totalToPaySpan = document.getElementById("totalToPay");

    // Constants
    // Fixed rates and fees used in calculations. 
    const VAT_RATE = 0.10;
    const HANDLING_FEE = 3.00;
    const SHIPPING_STANDARD = 1.99;
    const SHIPPING_EXPRESS = 4.99;
    const SHIPPING_NEXTDAY = 7.99;
    const GIFT_WRAP_FEE = 2.50;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Reset errors
        valueError.textContent = "";
        quantityError.textContent = "";
        deliveryError.textContent = "";

        // Input values
        // ensures card value and quantity are within specified ranges
        const cardValue = parseFloat(valueInput.value);
        const quantity = parseInt(quantityInput.value);
        const deliveryChoice = document.querySelector("input[name='delivery']:checked");
        const wantsGiftWrap = document.getElementById("giftWrap").checked;

        let isValid = true;

        // Validate card value
        if (isNaN(cardValue) || cardValue < 5 || cardValue > 200) {
            valueError.textContent = "Enter a valid amount (5–200).";
            isValid = false;
        }

        // Validate quantity
        if (isNaN(quantity) || quantity < 1 || quantity > 20) {
            quantityError.textContent = "Quantity must be 1–20.";
            isValid = false;
        }

        if (!deliveryChoice) {
            deliveryError.textContent = "Select a delivery method.";
            isValid = false;
        }

        if (!isValid) return;

        // Calculations
        const grossSubtotal = cardValue * quantity;

        const vatPortion = grossSubtotal * (VAT_RATE / (1 + VAT_RATE));
        const netSubtotal = grossSubtotal - vatPortion;

        let handlingFee = 0;
        let shippingFee = 0;

        if (deliveryChoice.value !== "egift") {
            handlingFee = HANDLING_FEE;

            if (deliveryChoice.value === "standard") shippingFee = SHIPPING_STANDARD;
            if (deliveryChoice.value === "express") shippingFee = SHIPPING_EXPRESS;
            if (deliveryChoice.value === "nextday") shippingFee = SHIPPING_NEXTDAY;
        }

        const giftWrapFee = wantsGiftWrap ? GIFT_WRAP_FEE * quantity : 0;

        const totalToPay = grossSubtotal + handlingFee + shippingFee + giftWrapFee;

    
        // updatse the result spans with calculated values, formatted to two decimal places.
        subtotalExVatSpan.textContent = netSubtotal.toFixed(2);
        vatAmountSpan.textContent = vatPortion.toFixed(2);
        handlingFeeSpan.textContent = handlingFee.toFixed(2);
        shippingFeeSpan.textContent = shippingFee.toFixed(2);
        giftWrapFeeSpan.textContent = giftWrapFee.toFixed(2);
        totalToPaySpan.textContent = totalToPay.toFixed(2);

        resultsPanel.classList.remove("hidden");
    });
});
