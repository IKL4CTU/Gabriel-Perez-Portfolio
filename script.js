/* ======================================== */
/* CONTACT FORM SUBMISSION                  */
/* ======================================== */

const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("contact-success");
const errorMessage = document.getElementById("contact-error");

if (contactForm && successMessage && errorMessage) {

    contactForm.addEventListener("submit", async function(event) {

        // Prevent the browser from leaving the website.
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.innerHTML;

        // Prevent duplicate submissions.
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        errorMessage.hidden = true;

        try {

            const formData = new FormData(contactForm);

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            // Show success only after Formspree accepts it.
            contactForm.hidden = true;
            contactForm.style.display = "none";

            successMessage.hidden = false;

            // Move keyboard focus to the confirmation.
            successMessage.focus();

            // Clear the form after successful submission.
            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            errorMessage.hidden = false;

            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
        }
    });
}

/* ======================================== */
/* 50. MOBILE & TABLET NAVIGATION           */
/* ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("primary-navigation");

    if (!menuToggle || !navigation) return;

    const mobileBreakpoint = window.matchMedia("(max-width: 1024px)");

    function closeMenu() {
        menuToggle.classList.remove("is-active");
        navigation.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navigation.classList.contains("is-open")) {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Close when clicking outside the navigation
    document.addEventListener("click", (event) => {
        if (
            navigation.classList.contains("is-open") &&
            !menuToggle.contains(event.target) &&
            !navigation.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Reset menu when returning to desktop width
    mobileBreakpoint.addEventListener("change", closeMenu);

});


/* ==========================================
   PRICING PACKAGE AUTO-SELECTION
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const packageLinks = document.querySelectorAll(
    "[data-package]"
  );

  const projectType = document.getElementById("project-type");

  if (!projectType) return;

  packageLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const selectedPackage = link.dataset.package;

      const matchingOption = Array.from(projectType.options)
        .find((option) => option.value === selectedPackage);

      if (matchingOption) {
        projectType.value = selectedPackage;

        projectType.dispatchEvent(
          new Event("change", { bubbles: true })
        );
      }
    });
  });
});

/* ======================================== */
/* WEBSITE SAVINGS CALCULATOR               */
/* ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const calculator = document.querySelector(
        ".savings-calculator"
    );

    if (!calculator) return;

    /* Calculator Inputs */

    const provider = document.getElementById(
        "savings-provider"
    );

    const monthlyCost = document.getElementById(
        "savings-monthly"
    );

    const monthlySlider = document.getElementById(
        "savings-monthly-slider"
    );

    const investment = document.getElementById(
        "savings-investment"
    );

    const domainCost = document.getElementById(
        "savings-domain"
    );

    const years = document.getElementById(
        "savings-years"
    );

    /* Calculator Outputs */

    const yearsDisplay = document.getElementById(
        "savings-years-display"
    );

    const periodTitle = document.getElementById(
        "savings-period-title"
    );

    const providerName = document.getElementById(
        "savings-provider-name"
    );

    const currentTotal = document.getElementById(
        "savings-current-total"
    );

    const gjpTotal = document.getElementById(
        "savings-gjp-total"
    );

    const currentBar = document.getElementById(
        "savings-current-bar"
    );

    const gjpBar = document.getElementById(
        "savings-gjp-bar"
    );

    const resultLabel = document.getElementById(
        "savings-result-label"
    );

    const resultAmount = document.getElementById(
        "savings-result-amount"
    );

    const resultPeriod = document.getElementById(
        "savings-result-period"
    );

    const resultMessage = document.getElementById(
        "savings-result-message"
    );

    /* Validate Numeric Inputs */

    function getNumber(input) {

        const value = Number(input.value);

        if (!Number.isFinite(value)) {
            return 0;
        }

        const maximum = input.max
            ? Number(input.max)
            : Infinity;

        return Math.min(
            maximum,
            Math.max(0, value)
        );

    }

    /* Currency Formatting */

    function formatCurrency(amount) {

        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }).format(amount);

    }

    /* Update Calculator */

    function updateSavings() {

        const monthly = getNumber(monthlyCost);
        const websiteInvestment = getNumber(investment);
        const yearlyDomain = getNumber(domainCost);

        const comparisonYears = Math.max(
            1,
            getNumber(years)
        );

        const yearText = comparisonYears === 1
            ? "1 year"
            : `${comparisonYears} years`;

        /* Current Website Expenses */

        const subscriptionCost =
            monthly * 12 * comparisonYears;

        /* GJP Website Expenses
           First-year eligible domain included. */

        const domainRenewals =
            yearlyDomain * (comparisonYears - 1);

        const gjpCost =
            websiteInvestment + domainRenewals;

        /* Potential Savings */

        const savings = Math.round(
            (subscriptionCost - gjpCost) * 100
        ) / 100;

        /* Update Text */

        yearsDisplay.textContent = yearText;

        periodTitle.textContent =
            `Your investment over ${yearText}`;

        providerName.textContent = provider.value;

        currentTotal.textContent =
            formatCurrency(subscriptionCost);

        gjpTotal.textContent =
            formatCurrency(gjpCost);

        resultAmount.textContent =
            formatCurrency(Math.abs(savings));

        resultPeriod.textContent =
            `Over ${yearText}`;

        /* Update Comparison Bars */

        const maximumCost = Math.max(
            subscriptionCost,
            gjpCost,
            1
        );

        currentBar.style.width =
            `${subscriptionCost / maximumCost * 100}%`;

        gjpBar.style.width =
            `${gjpCost / maximumCost * 100}%`;

        /* Update Result Message */

        if (provider.value === "No current website") {

            resultLabel.textContent =
                "YOUR ESTIMATED GJP INVESTMENT";

            resultAmount.textContent =
                formatCurrency(gjpCost);

            resultMessage.textContent =
                "Discover how a professional website " +
                "could help your business attract new " +
                "customers and generate revenue.";

        } else if (savings > 0) {

            resultLabel.textContent =
                "YOUR POTENTIAL SAVINGS";

            resultMessage.textContent =
                "That's money you could reinvest " +
                "into growing your business.";

        } else if (savings === 0) {

            resultLabel.textContent =
                "EQUAL ESTIMATED WEBSITE COSTS";

            resultMessage.textContent =
                "Explore the benefits of personalized " +
                "development and website ownership.";

        } else {

            resultLabel.textContent =
                "ADDITIONAL GJP INVESTMENT";

            resultMessage.textContent =
                "Consider the long-term value of " +
                "a customized website built around " +
                "your business.";

        }

    }

    /* Synchronize Monthly Cost Slider */

    monthlySlider.addEventListener("input", () => {

        monthlyCost.value = monthlySlider.value;

        updateSavings();

    });

    monthlyCost.addEventListener("input", () => {

        monthlySlider.value = Math.min(
            getNumber(monthlyCost),
            Number(monthlySlider.max)
        );

        updateSavings();

    });

    /* Website Provider Selection */

    provider.addEventListener("change", () => {

        const noWebsite =
            provider.value === "No current website";

        if (noWebsite) {

            monthlyCost.value = 0;
            monthlySlider.value = 0;

        }

        monthlyCost.disabled = noWebsite;
        monthlySlider.disabled = noWebsite;

        updateSavings();

    });

    /* Update Results When Values Change */

    [
        investment,
        domainCost,
        years
    ].forEach((input) => {

        input.addEventListener(
            "input",
            updateSavings
        );

    });

    /* Normalize Inputs When Editing Is Complete */

    [
        monthlyCost,
        investment,
        domainCost
    ].forEach((input) => {

        input.addEventListener("change", () => {

            input.value = getNumber(input);

            updateSavings();

        });

    });

    /* Initialize Calculator */

    updateSavings();

});
/* ======================================== */
/* WEBSITE RETURN ON INVESTMENT CALCULATOR  */
/* ======================================== */

(function () {

    "use strict";

    function initializeWebsiteROI() {

        const calculator = document.getElementById("website-roi");

        if (!calculator) {
            return;
        }

        const investment = calculator.querySelector(
            "#gjp-roi-investment"
        );

        const customerValue = calculator.querySelector(
            "#gjp-roi-customer-value"
        );

        const customers = calculator.querySelector(
            "#gjp-roi-customers"
        );

        const margin = calculator.querySelector(
            "#gjp-roi-margin"
        );

        const customersDisplay = calculator.querySelector(
            "#gjp-roi-customers-display"
        );

        const marginDisplay = calculator.querySelector(
            "#gjp-roi-margin-display"
        );

        const monthlyResult = calculator.querySelector(
            "#gjp-roi-monthly"
        );

        const annualResult = calculator.querySelector(
            "#gjp-roi-annual"
        );

        const profitResult = calculator.querySelector(
            "#gjp-roi-profit"
        );

        const breakEvenResult = calculator.querySelector(
            "#gjp-roi-break-even"
        );

        const recoveryResult = calculator.querySelector(
            "#gjp-roi-recovery"
        );

        const resetButton = calculator.querySelector(
            "#gjp-roi-reset"
        );

        const elements = [
            investment,
            customerValue,
            customers,
            margin,
            customersDisplay,
            marginDisplay,
            monthlyResult,
            annualResult,
            profitResult,
            breakEvenResult,
            recoveryResult,
            resetButton
        ];

        if (elements.some(function (element) {
            return !element;
        })) {
            return;
        }

        const currencyFormatter = new Intl.NumberFormat(
            "en-US",
            {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0
            }
        );

        const numberFormatter = new Intl.NumberFormat("en-US");

        function formatCurrency(value) {

            return currencyFormatter.format(value);

        }

        function getNumber(input) {

            const value = Number(input.value);
            const minimum = Number(input.min || 0);
            const maximum = input.max === ""
                ? Infinity
                : Number(input.max);

            if (!Number.isFinite(value)) {
                return minimum;
            }

            return Math.min(
                maximum,
                Math.max(minimum, value)
            );

        }

        function updateSlider(slider) {

            const minimum = Number(slider.min);
            const maximum = Number(slider.max);
            const value = getNumber(slider);

            const percentage =
                ((value - minimum) / (maximum - minimum)) * 100;

            slider.style.background =
                "linear-gradient(to right, " +
                "#d9bc87 0%, " +
                "#d9bc87 " + percentage + "%, " +
                "#34445a " + percentage + "%, " +
                "#34445a 100%)";

        }

        function calculateROI() {

            const websiteInvestment = getNumber(investment);

            const averageCustomerValue = getNumber(
                customerValue
            );

            const additionalCustomers = getNumber(customers);

            const profitMargin = getNumber(margin) / 100;

            const monthlyRevenue =
                averageCustomerValue * additionalCustomers;

            const annualRevenue =
                monthlyRevenue * 12;

            const profitPerCustomer =
                averageCustomerValue * profitMargin;

            const monthlyProfit =
                monthlyRevenue * profitMargin;

            const firstYearProfit =
                (monthlyProfit * 12) - websiteInvestment;

            customersDisplay.textContent =
                numberFormatter.format(additionalCustomers);

            marginDisplay.textContent =
                Math.round(profitMargin * 100) + "%";

            monthlyResult.textContent =
                formatCurrency(monthlyRevenue);

            annualResult.textContent =
                formatCurrency(annualRevenue);

            profitResult.textContent =
                formatCurrency(firstYearProfit);

            if (websiteInvestment === 0) {

                breakEvenResult.textContent = "0";

            } else if (profitPerCustomer > 0) {

                const customersToBreakEven = Math.ceil(
                    websiteInvestment / profitPerCustomer
                );

                breakEvenResult.textContent =
                    numberFormatter.format(customersToBreakEven);

            } else {

                breakEvenResult.textContent = "N/A";

            }

            if (websiteInvestment === 0) {

                recoveryResult.textContent = "Immediate";

            } else if (monthlyProfit > 0) {

                const recoveryMonths =
                    websiteInvestment / monthlyProfit;

                if (recoveryMonths < 0.1) {

                    recoveryResult.textContent =
                        "Under 0.1 months";

                } else {

                    recoveryResult.textContent =
                        recoveryMonths.toLocaleString(
                            "en-US",
                            {
                                minimumFractionDigits: 1,
                                maximumFractionDigits: 1
                            }
                        ) + " months";

                }

            } else {

                recoveryResult.textContent = "N/A";

            }

            updateSlider(customers);
            updateSlider(margin);

        }

        [
            investment,
            customerValue,
            customers,
            margin
        ].forEach(function (input) {

            input.addEventListener("input", calculateROI);

            input.addEventListener("change", function () {

                input.value = getNumber(input);

                calculateROI();

            });

        });

        resetButton.addEventListener("click", function () {

            investment.value = 750;
            customerValue.value = 350;
            customers.value = 5;
            margin.value = 60;

            calculateROI();

        });

        calculateROI();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeWebsiteROI
        );

    } else {

        initializeWebsiteROI();

    }

})();