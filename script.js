function calculateWater() {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const activity = document.getElementById("activity").value;
    const result = document.getElementById("result");

    if (!weight || !height || !activity) {
        result.style.color = "red";
        result.innerText = "Please fill in all fields";
        return;
    }

    let waterNeed = weight * 35;

    if (height > 170) {
        waterNeed *= 1.1;
    }

    if (activity === "medium") {
        waterNeed *= 1.15;
    } else if (activity === "heavy") {
        waterNeed *= 1.3;
    }

    waterNeed = Math.round(waterNeed);

    result.style.color = "#1b8f5a";
    result.innerHTML = `💧 You need <strong>${waterNeed} ml</strong> of water per day`;
}
