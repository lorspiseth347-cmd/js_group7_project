let avatr1 = JSON.parse(localStorage.getItem("AvatrCar")) || [];

let bmw1 = JSON.parse(localStorage.getItem("bmwCar")) || [];

let params = new URLSearchParams(window.location.search);

let id = Number(params.get("id"));

// Find car
let Allcar = [...avatr1, ...bmw1];
let product = Allcar.find((car) => car.id === id);

// Get HTML element
let detail = document.getElementById("productDetail");

// Display product
if (product) {
  detail.innerHTML = `
        <style>
      body {
        background: #f5f7fa;
        font-family: Arial, sans-serif;
      }

      .navbar {
        background: #101828;
      }

      .navbar-brand {
        font-size: 25px;
        font-weight: bold;
        color: #ffc107;
      }

      .detail-container {
        margin-top: 50px;
        margin-bottom: 50px;
      }

      .car-image {
        width: 100%;
        height: 350px;
        object-fit: cover;
        border-radius: 15px;
      }

      .car-title {
        font-size: 32px;
        font-weight: bold;
      }

      .price {
        color: #ffc107;
        font-size: 28px;
        font-weight: bold;
      }

      .spec-box {
        transition: 0.1s;
        background: white;
        padding: 18px;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      }

      .spec-box i {
        font-size: 25px;
        color: #ffc107;
      }
      .spec-box:hover {
        transform: translateY(-5px);
      }

      .booking-card {
        background: white;
        padding: 25px;
        border-radius: 15px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
      }

      .booking-card h4 {
        font-weight: bold;
      }

      .btn-book {
        background: #ffc107;
        border: none;
        padding: 12px;
        font-weight: bold;
        width: 100%;
      }

      .btn-book:hover {
        background: #e5ac00;
      }

      .section-title {
        font-weight: bold;
        margin-bottom: 20px;
      }
    </style>


        <div class="container"> 
    <button class=" btn btn-secondary mt-2 w-10" onclick="history.back()">Go Back</button>
  </div>
    <!-- Product Detail -->
    <div class="container detail-container">
      <div class="row g-4">
        <!-- Left Side -->
        <div class="col-lg-8">
          <!-- Car Image -->
          <img src="${product.images}" class="img-fluid" alt="Luxury Car" />

          <div
            class="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-2"
          >
            <div>
              <h2 class="car-title">${product.name}</h2>
              <p class="text-secondary">
                <i class="bi bi-geo-alt-fill text-warning"></i>
                Phnom Penh, Cambodia
              </p>
            </div>

            <div>
              <span class="badge bg-success">${product.available} available</span>
            </div>
          </div>

          <h4 class="price">
            ${product.price} <small class="fs-6 text-secondary">/ Day</small>
          </h4>

          <hr />

          <!-- Car Specifications -->
          <h4 class="section-title">Car Specifications</h4>

          <div class="row g-3">
            <div class="col-6 col-md-3 feature">
              <div class="spec-box text-center">
                <i class="bi bi-people-fill"></i>
                <h6 class="mt-2">Passengers</h6>
                <p class="text-secondary mb-0">${product.seat} People</p>
              </div>
            </div>

            <div class="col-6 col-md-3 feature">
              <div class="spec-box text-center">
                <i class="bi bi-gear-fill"></i>
                <h6 class="mt-2">Transmission</h6>
                <p class="text-secondary mb-0">Automatic</p>
              </div>
            </div>

            <div class="col-6 col-md-3 feature">
              <div class="spec-box text-center">
                <i class="bi bi-fuel-pump-fill"></i>
                <h6 class="mt-2">Fuel Type</h6>
                <p class="text-secondary mb-0">Petrol</p>
              </div>
            </div>

            <div class="col-6 col-md-3 feature">
              <div class="spec-box text-center">
                <i class="bi bi-speedometer2"></i>
                <h6 class="mt-2">Mileage</h6>
                <p class="text-secondary mb-0">Unlimited*</p>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="mt-5">
            <h4 class="section-title">Car Description</h4>

            <p class="text-secondary">
             ${product.description}
            </p>
          </div>

          <!-- Features -->
          <div class="mt-4">
            <h4 class="section-title">Features & Facilities</h4>

            <div class="row">
              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                Air Conditioning
              </div>

              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                Bluetooth
              </div>

              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                GPS Navigation
              </div>

              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                Safety Airbags
              </div>

              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                USB Connection
              </div>

              <div class="col-6 mb-3">
                <i class="bi bi-check-circle-fill text-success"></i>
                Leather Seats
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side Booking Form -->
        <div class="col-lg-4">
          <div class="booking-card">
            <h4 class="mb-3">Book This Car</h4>

            <div class="d-flex justify-content-between mb-3">
              <span>Rental Price</span>
              <strong>$ ${product.price} / Day</strong>
            </div>

            <hr />

            <form>
              <div class="mb-3">
                <label class="form-label">Full Name</label>
                <input
                id="getName"
                  type="text"
                  class="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Email Address</label>
                <input
                id="getEmail"
                  type="email"
                  class="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Phone Number</label>
                <input
                id="getPhone"
                  type="tel"
                  class="form-control"
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Pick-up Date</label>
                <input type="date" id="pickupdate" class="form-control" required />
              </div>

              <div class="mb-3">
                <label class="form-label">Return Date</label>
                <input type="date" id="returndate" class="form-control" required />
              </div>

              <div class="mb-3">
                <label class="form-label">Pick-up Location</label>
                <select class="form-select" id="getAddress" required>
                  <option value="">Choose location</option>
                  <option>Phnom Penh</option>
                  <option>Siem Reap</option>
                  <option>Sihanoukville</option>
                </select>
              </div>

              <div class="mb-3">
              <h6 class="fw-bold justify-content-between d-flex">
                <span> Total day :</span><span  id="totalday">0</span>
              </h6>
                <h6 class="fw-bold justify-content-between d-flex">
                  <span> Booking price :</span><span>$ ${product.price}</span>
                </h6>
                <h6 class="fw-bold justify-content-between d-flex">
                  <span>Insurance:</span> <span>$ 0</span>
                </h6>
                <h6 class="fw-bold justify-content-between d-flex">
                  <span>Total:</span> <span id="totalprice"><span>$</span> 0 </span>
                </h6>
              </div>

              <button
                onclick="bookingCar(${product.id})"
                type="button"
                class="btn btn-book"
                data-bs-toggle="modal"
                data-bs-target="#successModal"
              >
                <i class="bi bi-calendar-check"></i>
                Book Now
              </button>
              
            </form>

            <p class="text-center text-secondary mt-3 small">
              <i class="bi bi-shield-check text-success"></i>
              Your information is protected.
            </p>
          </div>
        </div>
      </div>
    </div>

   
    `;
} else {
  detail.innerHTML = "<h3>Product not found!</h3>";
}

// Get HTML elements

let getName = document.getElementById("getName");
let getEmail = document.getElementById("getEmail");
let getPhone = document.getElementById("getPhone");
let getAddress = document.getElementById("getAddress");
let pickupdate = document.getElementById("pickupdate");
let returndate = document.getElementById("returndate");
let totalday = document.getElementById("totalday");
let totaldayIncart = document.getElementById("totaldayIncart");
let totalprice = document.getElementById("totalprice");

// Calculate rental days
function calculateday() {
  let pickup = new Date(pickupdate.value);
  let returnday = new Date(returndate.value);

  // Calculate difference
  let count = returnday - pickup;

  // Convert milliseconds to days
  let days = count / (1000 * 60 * 60 * 24);

  if (pickupdate.value && returndate.value && days > 0) {
    totalday.innerHTML = days + " / days";
    let price = days * product.price;
    totalprice.innerHTML = "$" + price;
    totaldayIncart.innerHTML = days + " / days";
  } else {
    totalday.innerHTML = 0;
  }
}

// Listen for date changes
pickupdate.addEventListener("change", calculateday);
returndate.addEventListener("change", calculateday);

function bookingCar(id) {
  // Find selected car
  let selectedCar = Allcar.find((car) => car.id === id);

  if (!selectedCar) {
    alert("Car not found!");
    return;
  }

  // Check dates
  if (!pickupdate.value || !returndate.value) {
    alert("Please select both dates!");
    return;
  }

  let pickup = new Date(pickupdate.value);
  let returnday = new Date(returndate.value);

  let count = returnday - pickup;
  let days = count / (1000 * 60 * 60 * 24);

  if (days <= 0) {
    alert("Return date must be after pick-up date!");
    return;
  }

  // Get customer information
  let fullname = getName.value;
  let email = getEmail.value;
  let phone = getPhone.value;
  let address = getAddress.value;

  // Get existing booking cart
  let bookingCart = JSON.parse(localStorage.getItem("bookingCart")) || [];

  // Create booking data
  let bookingData = {
    ...selectedCar,
    nameCustomer: fullname,
    email: email,
    phone: phone,
    address: address,
    pickupDate: pickupdate.value,
    returnDate: returndate.value,
    totalDays: days,
    totalPrice: days * selectedCar.price,
    id: Date.now(),
  };

  // Get existing customer information
  // let bookingInfo = JSON.parse(localStorage.getItem("bookingInfo")) || [];

  // Create customer information
  // let customer = {
  //   name: fullname,
  //   email: email,
  //   phone: phone,
  //   address: address,
  //   id: Date.now(),
  // };

  // Save data into arrays
  bookingCart.push(bookingData);

  // Get existing customer data
  let customer = JSON.parse(localStorage.getItem("customer")) || [];

  // Create booking information
  let bookingInfo = {
    id: Date.now(),
    name: fullname,
    email: email,
    phone: phone,
    address: address,
  };

  // Push bookingInfo into customer array
  customer.push(bookingInfo);

  // Save updated customer array
  localStorage.setItem("customer", JSON.stringify(customer));

  // Store in localStorage
  localStorage.setItem("bookingCart", JSON.stringify(bookingCart));
  localStorage.setItem("bookingInfo", JSON.stringify(bookingInfo));

  console.log("Booking saved:", bookingData);
  console.log("Customer saved:", customer);
}
