
const form = document.getElementById("subscription-form");

// Save subscription through the API
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Get the form values
    const serviceName = document
        .getElementById("service-name").value.trim();

    const price = Number(
        document.getElementById("price").value
    );

    const billingDate = document
        .getElementById("billing-date").value;

    const selectedCycle = document.querySelector(
        'input[name="billing-cycle"]:checked'
    );

    // Validate the form
    if (
        !serviceName ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !billingDate ||
        !selectedCycle
    ) {
        alert("Please complete all fields correctly.");
        return;
    }

    // Prepare subscription data
    const subscription = {
        serviceName: serviceName,
        price: price,
        billingCycle: selectedCycle.value,
        billingDate: billingDate
    };

    try {
        // Send data to the backend API
        const response = await fetch("/api/subscriptions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(subscription)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not save subscription.");
        }

        alert("Subscription added successfully!");

        form.reset();

    } catch (error) {
        console.error("Error:", error);
        alert("Could not save subscription. Please check that the API server is running.");
    }
});
