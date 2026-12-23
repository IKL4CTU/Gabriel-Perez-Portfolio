/* GJP Website Enhancement demonstration
   All form submissions and notifications are simulated locally in the page.
   No requests are transmitted, and no browser storage is used. */
"use strict";

const $ = (id) => document.getElementById(id);
const modal = $("request-modal");
const form = $("request-form");
const formView = $("form-view");
const successView = $("success-view");
const requestType = $("request-type");
const ownerHeading = $("owner-heading");
const timelineField = $("timeline-field");
const appointmentField = $("appointment-field");

const requestConfig = {
    estimate: {
        title: "Request a Personalized Estimate",
        description: "Tell us about your project so we can prepare an estimate.",
        label: "Personalized estimate",
        subject: "New personalized estimate request"
    },
    consultation: {
        title: "Request a Consultation",
        description: "Tell us what you have in mind and suggest a time to talk.",
        label: "Consultation",
        subject: "New consultation request"
    },
    service: {
        title: "Request a Service",
        description: "Share the work you need and your preferred timing.",
        label: "Service request",
        subject: "New service request"
    }
};

const example = {
    subject: "New personalized estimate request",
    name: "Jordan Example",
    email: "jordan@example.com",
    phone: "(555) 010-0200",
    request: "Personalized estimate",
    service: "New project / installation",
    timing: "Within 30 days",
    details: "I'd like an estimate for a new project at my home. Please let me know what information you need to get started."
};

let activeTrigger = null;
let showOwnerAfterClose = false;

function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
}

function updateRequestFields() {
    const type = requestType.value;
    const config = requestConfig[type];
    $("modal-title").textContent = config ? config.title : "Tell us what you need.";
    $("modal-description").textContent = config
        ? config.description
        : "Choose an option and share a few details with our team.";

    const isConsultation = type === "consultation";
    const isTimed = type === "estimate" || type === "service";
    timelineField.hidden = !isTimed;
    $("timeline").disabled = !isTimed;
    appointmentField.hidden = !isConsultation;
    $("preferred-date").disabled = !isConsultation;
    $("preferred-time").disabled = !isConsultation;
}

function openRequest(type, trigger) {
    activeTrigger = trigger;
    showOwnerAfterClose = false;

    form.reset();
    formView.hidden = false;
    successView.hidden = true;
    modal.setAttribute("aria-labelledby", "modal-title");
    requestType.value = requestConfig[type] ? type : "";
    $("preferred-date").min = localDateString();
    updateRequestFields();

    if (!modal.open) {
        modal.showModal();
        document.body.classList.add("modal-open");
    }

    if (type) {
        $("customer-name").focus();
    } else {
        requestType.focus();
    }
}

document.querySelectorAll(".request-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openRequest(trigger.dataset.request || "", trigger));
});

requestType.addEventListener("change", updateRequestFields);

function closeRequest() {
    if (modal.open) modal.close();
}

$("modal-close").addEventListener("click", closeRequest);
$("success-close").addEventListener("click", closeRequest);
$("view-notification").addEventListener("click", () => {
    showOwnerAfterClose = true;
    closeRequest();
});

modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
        closeRequest();
    }
});

modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    form.reset();
    formView.hidden = false;
    successView.hidden = true;
    modal.setAttribute("aria-labelledby", "modal-title");
    $("success-message").textContent = "";
    updateRequestFields();

    if (showOwnerAfterClose) {
        ownerHeading.focus({ preventScroll: true });
        $("owner-view").scrollIntoView({ block: "start" });
    } else if (activeTrigger) {
        activeTrigger.focus();
    }
    activeTrigger = null;
    showOwnerAfterClose = false;
});

function showNotification(data, isSample) {
    // textContent is intentional: input is never parsed as HTML.
    $("notification-subject").textContent = data.subject;
    ["name", "email", "phone", "request", "service", "timing", "details"].forEach((field) => {
        $("preview-" + field).textContent = data[field] || "Not provided";
    });
    $("notification-status").textContent = isSample ? "Sample" : "Simulated";
    $("reset-preview").hidden = isSample;
}

$("reset-preview").addEventListener("click", () => showNotification(example, true));

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Reject empty whitespace-only values, without collecting any real data.
    for (const field of [$("customer-name"), $("project-details")]) {
        if (!field.value.trim()) {
            field.setCustomValidity("Please enter a value.");
            field.reportValidity();
            return;
        }
    }
    if (!form.reportValidity()) return;

    const type = requestType.value;
    const config = requestConfig[type];
    if (!config) return;

    let timing = $("timeline").value;
    if (type === "consultation") {
        const date = $("preferred-date").value;
        const dateLabel = date
            ? new Date(date + "T12:00:00").toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric"
            })
            : "Date flexible";
        timing = dateLabel + " · " + $("preferred-time").value;
    }

    const name = $("customer-name").value.trim();
    showNotification({
        subject: config.subject,
        name,
        email: $("customer-email").value.trim(),
        phone: $("customer-phone").value.trim(),
        request: config.label,
        service: $("service-type").value,
        timing,
        details: $("project-details").value.trim()
    }, false);

    const firstName = name.split(/\s+/)[0];
    $("success-message").textContent =
        "Thank you, " + firstName + ". Your simulated " + config.label.toLowerCase() +
        " has been prepared for the business owner.";

    form.reset();
    formView.hidden = true;
    successView.hidden = false;
    modal.setAttribute("aria-labelledby", "success-title");
    $("success-title").focus();
});

[$("customer-name"), $("project-details")].forEach((field) => {
    field.addEventListener("input", () => field.setCustomValidity(""));
});

updateRequestFields();
showNotification(example, true);
