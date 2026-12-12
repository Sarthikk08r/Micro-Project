function calculateWaste() {

    let name = document.getElementById("eventName").value.trim();

    let people = Number(
        document.getElementById("attendees").value
    );

    let hours = Number(
        document.getElementById("duration").value
    );

    // Validate inputs
    if (
        name === "" ||
        !Number.isInteger(people) ||
        people <= 0 ||
        !Number.isFinite(hours) ||
        hours <= 0
    ) {
        alert("Please enter valid event details!");
        return;
    }

    // Estimated waste calculation
    let foodWaste = people * 0.15;
    let plasticWaste = people * 0.02;
    let paperWaste = people * 0.01;

    let totalWaste =
        foodWaste + plasticWaste + paperWaste;

    let suggestions = [
        "Use reusable plates and cups.",
        "Arrange water refill stations.",
        "Plan food quantities carefully.",
        "Use digital invitations instead of paper.",
        "Donate safe surplus food through authorized organizations."
    ];

    // Display result
    let output = `
        <div class="result-box">

            <h3>🌱 ${name} - Waste Report</h3>

            <p><b>Expected Attendees:</b> ${people}</p>

            <p><b>Event Duration:</b> ${hours} hours</p>

            <hr>

            <p>🍽️ Estimated Food Waste:
                ${foodWaste.toFixed(2)} kg</p>

            <p>🥤 Estimated Plastic Waste:
                ${plasticWaste.toFixed(2)} kg</p>

            <p>📄 Estimated Paper Waste:
                ${paperWaste.toFixed(2)} kg</p>

            <h3>Total Estimated Waste:
                ${totalWaste.toFixed(2)} kg</h3>

            <hr>

            <h3>💡 Smart Suggestions</h3>

            <ul>
                ${suggestions.map(
                    item => `<li>${item}</li>`
                ).join("")}
            </ul>

            <p><small>
                Note: These figures are illustrative estimates
                based on assumed per-person values, not actual
                measured waste.
            </small></p>

        </div>
    `;

    document.getElementById("result").innerHTML = output;
}