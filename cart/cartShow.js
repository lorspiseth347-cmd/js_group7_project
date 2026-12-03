let bookingCart = JSON.parse(localStorage.getItem("bookingCart")) || [];

let cartContainer = document.getElementById("bookingCart");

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
               <span class="badge bg-success ">
                Booking successfully
                </span> </br>
               <span class="text-center text-muted fw-bold">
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

// Remove car function
function removeCar(index) {
  bookingCart.splice(index, 1);

  localStorage.setItem("bookingCart", JSON.stringify(bookingCart));

  location.reload();
}
