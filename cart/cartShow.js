// import { Allcar } from "../data/data.js";
let bookingCart = JSON.parse(localStorage.getItem("bookingCart")) || [];

let cartContainer = document.getElementById("bookingCart");

let invoice = document.getElementById("invoice");

// Calculate total days
let totalDays = bookingCart.reduce((sum, car) => {
  return sum + Number(car.totalDays || 0);
}, 0);

// Calculate total cars
let totalCars = bookingCart.length;

// Calculate total price
let totalPrice = bookingCart.reduce((sum, car) => {
  return sum + Number(car.price || 0) * Number(car.totalDays || 0);
}, 0);

// Display booking cart
bookingCart.forEach((car, index) => {
  if (!car) return;

  cartContainer.innerHTML += `
    <div class="card shadow-sm border-0 mb-2">
      <div class="card-body p-3">

        <div class="row align-items-center">

          <div class="col-12 col-md-4">
            <img
              src="${car.images}"
              class="img-fluid rounded"
              style="width:100%; height:auto; object-fit:cover;"
            >
          </div>

          <div class="col-12 col-md-8">

            <div class="d-flex justify-content-between mt-3 mt-md-0">

              <h5 class="fw-bold">${car.name}</h5>

              <button
                class="btn btn-sm btn-outline-danger"
                onclick="removeCar(${index})"
              >
                <i class="bi bi-trash"></i>
              </button>

            </div>

            <div class="d-flex gap-3 flex-wrap mb-3">

              <span class="text-muted">
                <i class="bi bi-people"></i>
                ${car.seat} Seats
              </span>

              <span class="text-muted">
                <i class="bi bi-gear"></i>
                ${car.transmission}
              </span>

              <span class="text-muted">
                <i class="bi bi-car-front"></i>
                ${car.type}
              </span>

            </div>

            <div class="d-flex justify-content-between align-items-center">

              <div>
                <small class="text-muted">Rental Price</small>
                <h5 class="text-success fw-bold mb-0">
                  $${car.price}/day
                </h5>
              </div>

              <div class="text-center">
                <span class="badge bg-warning">
                  Booking selected
                </span>

                <br>

                <span class="text-muted fw-bold">
                  ${car.totalDays || 0} / days
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  `;
});

// Update cart count
let carSelected = document.getElementById("cartCount");
carSelected.innerHTML = `${totalCars}`;

// Display booking summary
invoice.innerHTML = `

  <div class="card summary-card shadow-sm">
    <div class="card-body p-4">

      <h5 class="fw-bold mb-4">
        <i class="bi bi-calendar-check"></i>
        Booking Summary
      </h5>

      <hr />

      <div class="d-flex justify-content-between mb-3">
        <span>Total Days:</span>
        <span class="fw-bold">${totalDays}</span>
      </div>

      <div class="d-flex justify-content-between mb-3">
        <span>Total Cars:</span>
        <span class="fw-bold">${totalCars}</span>
      </div>

      <div class="d-flex justify-content-between align-items-center">
        <span class="fw-bold">Total Price:</span>
        <span class="total-price">$${totalPrice}</span>
      </div>

      <hr />

      <button
        class="btn btn-warning w-100 py-2"
        onclick="confirmBooking()"
        ${totalCars === 0 ? "disabled" : ""}
      >
        Confirm Booking
        <i class="bi bi-arrow-right"></i>
      </button>

      <p class="text-muted text-center mt-3 mb-0"
         style="font-size: 12px">
        Thank you for choosing CAR.Rent!
      </p>

    </div>
  </div>

`;

// Remove car function
function removeCar(index) {
  bookingCart.splice(index, 1);

  localStorage.setItem("bookingCart", JSON.stringify(bookingCart));

  location.reload();
}

// Clear all cars
function clearCart() {
  localStorage.removeItem("bookingCart");

  location.reload();
}
