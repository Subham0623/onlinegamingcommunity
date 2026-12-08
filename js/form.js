document.documentElement.classList.add("js");

const menuButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        siteNav.classList.toggle("is-open", !isOpen);
    });
}

const form = document.querySelector("#contact-form");

if (form) {
    const fieldset = document.querySelector("#contact-fields");
    const errorSummary = document.querySelector("#form-errors");
    const errorSummaryText = document.querySelector("#form-errors-text");
    const successMessage = document.querySelector("#form-success");
    const sendAnotherButton = document.querySelector("#another-message");
    const fields = [
        { input: document.querySelector("#full-name"), error: document.querySelector("#name-error"), label: "full name" },
        { input: document.querySelector("#email"), error: document.querySelector("#email-error"), label: "email" },
        { input: document.querySelector("#favourite-game"), error: document.querySelector("#game-error"), label: "favourite game" },
        { input: document.querySelector("#message"), error: document.querySelector("#message-error"), label: "message" },
        { input: document.querySelector("#consent"), error: document.querySelector("#consent-error"), label: "consent" }
    ];

    fieldset.disabled = false;

    function getError(input) {
        if (input.id === "full-name" && !input.value.trim()) {
            return "Please enter your full name.";
        }
        if (input.id === "email") {
            if (!input.value.trim()) return "Please enter your email address.";
            if (!input.validity.valid) return "Enter a valid email address.";
        }
        if (input.id === "favourite-game" && !input.value) {
            return "Please choose a game.";
        }
        if (input.id === "message" && !input.value.trim()) {
            return "Please enter a message.";
        }
        if (input.id === "consent" && !input.checked) {
            return "Please give your consent to continue.";
        }
        return "";
    }

    function updateField(field) {
        const message = getError(field.input);
        field.input.setAttribute("aria-invalid", String(Boolean(message)));
        field.error.querySelector(".field-error-text").textContent = message;
        field.error.hidden = !message;
        return Boolean(message);
    }

    function updateErrorSummary(invalidFields) {
        errorSummary.hidden = invalidFields.length === 0;
        if (!invalidFields.length) return;

        const labels = invalidFields.map((field) => field.label);
        const lastLabel = labels.pop();
        const fieldList = labels.length ? `${labels.join(", ")} and ${lastLabel}` : lastLabel;
        const summary = `Please fix: ${fieldList}.`;
        if (errorSummaryText.textContent !== summary) {
            errorSummaryText.textContent = summary;
        }
    }

    function refreshVisibleErrors() {
        if (errorSummary.hidden) return;
        updateErrorSummary(fields.filter(updateField));
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidFields = fields.filter(updateField);
        updateErrorSummary(invalidFields);

        if (invalidFields.length) {
            invalidFields[0].input.focus();
            return;
        }

        form.reset();
        form.hidden = true;
        successMessage.hidden = false;
        successMessage.querySelector("h2").focus();
    });

    form.addEventListener("input", refreshVisibleErrors);

    form.addEventListener("change", (event) => {
        if (event.target.id === "consent") refreshVisibleErrors();
    });

    sendAnotherButton.addEventListener("click", () => {
        successMessage.hidden = true;
        form.hidden = false;
        form.querySelector("#form-title").focus();
    });
}