let bookingCart = JSON.parse(localStorage.getItem("bookingCart")) || [];

let cartContainer = document.getElementById("bookingCart");

bookingCart.forEach((car ,index) => {

  if (!car) return;

  cartContainer.innerHTML += `
    <div class="card shadow-sm border-0 mb-4">
      <div class="card-body p-3">

        <div class="row align-items-center">

          <div class="col-12 col-md-4">
            <img
              src="${car.images}"
              class="img-fluid rounded"
              style="width:100%; height:180px; object-fit:cover;"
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

            <p class="text-muted mb-2">
              ${car.description}
            </p>

            <div class="d-flex gap-3 flex-wrap mb-3">

              <span>
                <i class="bi bi-people"></i>
                ${car.seat} Seats
              </span>

              <span>
                <i class="bi bi-gear"></i>
                ${car.transmission}
              </span>

              <span>
                <i class="bi bi-car-front"></i>
                ${car.type}
              </span>

            </div>

            <hr>

            <div class="d-flex justify-content-between align-items-center">

              <div>
                <small class="text-muted">Rental Price</small>
                <h5 class="text-success fw-bold mb-0">
                  $${car.price}/day
                </h5>
              </div>

              <span class="badge bg-warning text-dark">
                Booking Selected
              </span>

            </div>

          </div>
        </div>
      </div>
    </div>
  `;
});


// Remove car function
function removeCar(index) {

  bookingCart.splice(index, 1);

  localStorage.setItem(
    "bookingCart",
    JSON.stringify(bookingCart)
  );

  location.reload();
}