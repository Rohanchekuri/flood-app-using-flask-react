async function predictFlood() {
    const location = document.getElementById("location").value.trim();
    if (!location) {
        alert("Please enter a location!");
        return;
    }

    const res = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location })
    });

    const data = await res.json();
    const resultBox = document.getElementById("result");

    if (data.error) {
        resultBox.innerHTML = `<p style="color:red;">Error: ${data.error}</p>`;
        return;
    }

    resultBox.innerHTML = `
        <h3>Location: ${data.location}</h3>
        <p><b>Flood Chance:</b> ${data.chance}</p>
        <p><b>Flood Probability:</b> ${data.probability}%</p>
        <p><b>Predicted Date Range:</b> ${data.date_range}</p>
    `;
}
