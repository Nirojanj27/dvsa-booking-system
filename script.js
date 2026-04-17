const bookingForm = document.getElementById("bookingForm");
const bookingResult = document.getElementById("bookingResult");

const waitingListForm = document.getElementById("waitingListForm");
const waitingListStatus = document.getElementById("waitingListStatus");
const newSlotResult = document.getElementById("newSlotResult");
const checkSlotBtn = document.getElementById("checkSlotBtn");

const totalBookings = document.getElementById("totalBookings");
const waitingUsers = document.getElementById("waitingUsers");
const availableSlots = document.getElementById("availableSlots");

let bookingCount = 0;
let waitingListCount = 0;

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const centre = document.getElementById("centre").value;
  const date = document.getElementById("date").value;

  const slotAvailable = Math.random() > 0.35;

  if (slotAvailable) {
    bookingCount++;
    totalBookings.textContent = bookingCount;
    availableSlots.textContent = Math.max(
      0,
      Number(availableSlots.textContent) - 1,
    );

    bookingResult.className = "result-box result-success";
    bookingResult.innerHTML = `
      <h3>Booking Confirmed</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Test Centre:</strong> ${centre}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Reference:</strong> DVSA-${Math.floor(Math.random() * 100000)}</p>
      <p>Your practical driving test slot has been successfully booked.</p>
    `;
  } else {
    bookingResult.className = "result-box result-error";
    bookingResult.innerHTML = `
      <h3>No Slots Available</h3>
      <p>There are currently no available slots for <strong>${centre}</strong> on <strong>${date}</strong>.</p>
      <p>Please try another centre, another date, or join the waiting list below.</p>
    `;
  }
});

waitingListForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const waitName = document.getElementById("waitName").value;
  const waitCentre = document.getElementById("waitCentre").value;
  const waitDate = document.getElementById("waitDate").value;

  waitingListCount++;
  waitingUsers.textContent = waitingListCount;

  waitingListStatus.className = "result-box result-info";
  waitingListStatus.innerHTML = `
    <h3>Waiting List Joined</h3>
    <p><strong>${waitName}</strong> has been added to the waiting list.</p>
    <p><strong>Preferred Centre:</strong> ${waitCentre}</p>
    <p><strong>Preferred Date:</strong> ${waitDate}</p>
    <p>The system will monitor cancellation-based slot availability.</p>
  `;
});

checkSlotBtn.addEventListener("click", function () {
  const slotFound = Math.random() > 0.45;

  if (slotFound) {
    newSlotResult.className = "result-box result-success";
    newSlotResult.innerHTML = `
      <h3>New Slot Found</h3>
      <p>A cancellation slot has been identified by the system.</p>
      <p><strong>Centre:</strong> Kingston</p>
      <p><strong>Date:</strong> 2026-05-14</p>
      <p><strong>Time:</strong> 10:30 AM</p>
      <p>This demonstrates how automated slot monitoring could help reduce waiting times.</p>
    `;
  } else {
    newSlotResult.className = "result-box result-error";
    newSlotResult.innerHTML = `
      <h3>No New Cancellation Slot Found</h3>
      <p>The system checked for matching cancellations, but no suitable slot is currently available.</p>
    `;
  }
});
