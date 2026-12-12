const API_BASE_URL = "";

function getSelectedValue(radioName) {
  const checked = document.querySelector(`input[name="${radioName}"]:checked`);
  return checked ? parseInt(checked.value, 10) : -1;
}

async function loadLocations() {
  const locationSelect = document.getElementById("uiLocations");

  try {
    const response = await fetch(`${API_BASE_URL}/get_location_names`);
    if (!response.ok) throw new Error("Failed to fetch locations");

    const data = await response.json();
    locationSelect.innerHTML =
      '<option value="" disabled selected>Choose a Location</option>';

    data.locations.forEach((loc) => {
      const option = document.createElement("option");
      option.value = loc;
      option.textContent = loc.replace(/\b\w/g, (char) => char.toUpperCase());
      locationSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Error loading locations:", error);
    locationSelect.innerHTML =
      '<option value="" disabled selected>Error loading locations (is server running?)</option>';
  }
}

async function handleEstimatePrice(event) {
  event.preventDefault();

  const sqft = parseFloat(document.getElementById("uiSqft").value);
  const bhk = getSelectedValue("uiBHK");
  const bath = getSelectedValue("uiBathrooms");
  const location = document.getElementById("uiLocations").value;

  const resultBox = document.getElementById("uiEstimatedPrice");
  const priceText = document.getElementById("priceText");

  try {
    const response = await fetch(`${API_BASE_URL}/predict_home_price`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        total_sqft: sqft,
        location: location,
        bhk: bhk,
        bath: bath,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const data = await response.json();
    const priceInLakhs = data.estimated_price;

    // Format nicely if >= 100 Lakhs (1 Crore)
    if (priceInLakhs >= 100) {
      const crores = (priceInLakhs / 100).toFixed(2);
      priceText.textContent = `₹ ${priceInLakhs} Lakh (₹ ${crores} Cr)`;
    } else {
      priceText.textContent = `₹ ${priceInLakhs} Lakh`;
    }

    resultBox.classList.remove("hidden");
  } catch (error) {
    console.error("Prediction error:", error);
    priceText.textContent = "Failed to fetch estimate. Check server.";
    resultBox.classList.remove("hidden");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadLocations();
  document
    .getElementById("price-form")
    .addEventListener("submit", handleEstimatePrice);
});
