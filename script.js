const bookingForm = document.getElementById("bookingForm");
const result = document.getElementById("result");

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const centre = document.getElementById("centre").value;
  const date = document.getElementById("date").value;

  const slotAvailable = Math.random() > 0.4;

  if (slotAvailable) {
    result.innerHTML = `
      <p class="success">Slot available</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Centre:</strong> ${centre}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p>Your test slot has been reserved successfully.</p>
    `;
  } else {
    result.innerHTML = `
      <p class="error">No slots available</p>
      <p>There are currently no available slots for ${centre} on ${date}.</p>
      <p>Please try again later or choose another centre/date.</p>
    `;
  }
});
