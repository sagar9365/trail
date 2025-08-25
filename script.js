const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwHFslC5w97Yx_kw-BYCkkFsqt0NmW4CZkOumepGHh4b_ICS0I2KFxfRRJeEXhnzw/exec"; // Replace with your Apps Script URL

document.getElementById("trialForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    message: document.getElementById("message").value,
    timestamp: new Date().toISOString()
  };

  fetch(SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  })
  .then(res => res.text())
  .then(data => {
    alert("Form submitted successfully!");
    document.getElementById("trialForm").reset();
  })
  .catch(err => alert("Error: " + err));
});
