(function () {
    "use strict";

    initGallery();
    initColorPicker();
    initQuantity();
    initProductForm();
    initWishlist();
    initTabs();
    initSizeGuide();

    /* ---------- Gallery ---------- */
    function initGallery() {
        const mainImage = document.getElementById("gallery-main-image");
        const thumbs = document.querySelectorAll(".thumb");
        if (!mainImage || thumbs.length === 0) return;

        thumbs.forEach(function (thumb) {
            thumb.addEventListener("click", function () {
                const thumbImage = thumb.querySelector("img");

                mainImage.srcset = thumb.dataset.srcset;
                mainImage.src = thumb.dataset.src;
                mainImage.alt = thumbImage.alt;

                thumbs.forEach(function (item) {
                    item.setAttribute("aria-current", item === thumb ? "true" : "false");
                });
            });
        });
    }

    /* ---------- Colors ---------- */
    function initColorPicker() {
        const colorName = document.getElementById("selected-color");
        const colorInputs = document.querySelectorAll('input[name="color"]');
        if (!colorName) return;

        colorInputs.forEach(function (input) {
            input.addEventListener("change", function () {
                colorName.textContent = input.value;
            });
        });
    }

    /* ---------- Quantity ---------- */
    function initQuantity() {
        const input = document.getElementById("quantity");
        if (!input) return;

        const minusButton = document.querySelector('[data-quantity-step="-1"]');
        const plusButton = document.querySelector('[data-quantity-step="1"]');
        const min = Number(input.min) || 1;
        const max = Number(input.max) || Infinity;

        function setQuantity(value) {
            let quantity = parseInt(value, 10);
            if (Number.isNaN(quantity)) quantity = min;

            quantity = Math.min(Math.max(quantity, min), max);

            input.value = quantity;
            minusButton.disabled = quantity <= min;
            plusButton.disabled = quantity >= max;
        }

        minusButton.addEventListener("click", function () {
            setQuantity(Number(input.value) - 1);
        });

        plusButton.addEventListener("click", function () {
            setQuantity(Number(input.value) + 1);
        });

        input.addEventListener("change", function () {
            setQuantity(input.value);
        });

        setQuantity(input.value);
    }

    /* ---------- Add to cart ---------- */
    function initProductForm() {
        const form = document.getElementById("product-form");
        const status = document.getElementById("cart-status");
        if (!form || !status) return;

        form.addEventListener("submit", function (event) {
        event.preventDefault(); // no page reload

        const data = new FormData(form);
        const quantity = data.get("quantity");
        const color = data.get("color");
        const size = data.get("size");

        status.textContent =
          "Added " +
          quantity +
          " × Stratos Air Pro X2 (" +
          color +
          ", EU " +
          size +
          ") to your cart.";
        });
    }

    /* ---------- Wishlist ---------- */
    function initWishlist() {
        const button = document.getElementById("wishlist-button");
        if (!button) return;

        const label = button.querySelector(".wishlist-label");

        button.addEventListener("click", function () {
            const isSaved = button.getAttribute("aria-pressed") === "true";
            button.setAttribute("aria-pressed", String(!isSaved));
            label.textContent = isSaved ? "Add to wishlist" : "Saved to wishlist";
        });
    }

    /* ---------- Tabs ---------- */
    function initTabs() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    if (tabs.length === 0) return;

    function selectTab(newTab, moveFocus) {
        tabs.forEach(function (tab) {
            const isSelected = tab === newTab;
            const panel = document.getElementById(
                tab.getAttribute("aria-controls"),
            );

            tab.setAttribute("aria-selected", String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
            panel.hidden = !isSelected;
        });

        if (moveFocus) newTab.focus();
    }

    tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            selectTab(tab, false);
        });

        tab.addEventListener("keydown", function (event) {
            let nextIndex = null;

            switch (event.key) {
                case "ArrowRight":
                    nextIndex = (index + 1) % tabs.length;
                    break;
                case "ArrowLeft":
                    nextIndex = (index - 1 + tabs.length) % tabs.length;
                    break;
                case "Home":
                    nextIndex = 0;
                    break;
                case "End":
                    nextIndex = tabs.length - 1;
                    break;
                default:
                    return;
                }

            event.preventDefault();
            selectTab(tabs[nextIndex], true);
        });
    });

    const reviewsLink = document.querySelector("[data-tab-link]");
        if (reviewsLink) {
            reviewsLink.addEventListener("click", function (event) {
                const targetTab = document.getElementById(reviewsLink.dataset.tabLink);
                if (!targetTab) return;

            event.preventDefault();
            selectTab(targetTab, true);
            targetTab.scrollIntoView({ block: "center" });
            });
        }
    }

    /* ---------- Size guide modal ---------- */
    function initSizeGuide() {
        const modal = document.getElementById("size-guide");
        const trigger = document.getElementById("size-guide-trigger");
        if (!modal || !trigger) return;

        const dialog = modal.querySelector('[role="dialog"]');
        const closeButton = modal.querySelector(".modal__close");
        const closeElements = modal.querySelectorAll("[data-modal-close]"); // close button + backdrop

        const pageRegions = Array.from(document.body.children).filter(
            function (element) {
                return element !== modal && element.tagName !== "SCRIPT";
            },
        );

        function openModal() {
            modal.hidden = false;
            document.body.classList.add("has-modal");
            pageRegions.forEach(function (element) {
                element.inert = true;
            });

            closeButton.focus();
            document.addEventListener("keydown", handleKeydown);
        }

        function closeModal() {
            modal.hidden = true;
            document.body.classList.remove("has-modal");
            pageRegions.forEach(function (element) {
                element.inert = false;
            });

            document.removeEventListener("keydown", handleKeydown);
            trigger.focus();
        }

        function handleKeydown(event) {
            if (event.key === "Escape") {
                closeModal();
                return;
            }

            if (event.key === "Tab") {
                trapFocus(event);
            }
        }

        function trapFocus(event) {
            const focusable = dialog.querySelectorAll(
                'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
            );
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

        trigger.addEventListener("click", openModal);

        closeElements.forEach(function (element) {
            element.addEventListener("click", closeModal);
        });
    }
})();
