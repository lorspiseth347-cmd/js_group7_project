let addCarForm = document.getElementById("addCarForm");

let carName = document.getElementById("carName");
let carBrand = document.getElementById("carBrand");
let carPrice = document.getElementById("carPrice");
let carSeat = document.getElementById("carSeat");
let carType = document.getElementById("carType");
let carTransmission = document.getElementById("carTransmission");
let carAvailable = document.getElementById("carAvailable");
let carDescription = document.getElementById("carDescription");
let carImage = document.getElementById("carImage");

addCarForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get selected brand
  let key = carBrand.value;

  // Retrieve existing cars
  let cars = JSON.parse(localStorage.getItem(key)) || [];

  // Get uploaded image
  let file = carImage.files[0];

  if (!file) {
    alert("Please select a car image!");
    return;
  }

  // Create FileReader
  let reader = new FileReader();

  // Wait until image is converted
  reader.onload = function () {
    // Create new car object
    let newCar = {
      id: Date.now(),

      name: carName.value,

      price: Number(carPrice.value),

      images: reader.result,

      description: carDescription.value,

      seat: Number(carSeat.value),

      type: carType.value,

      transmission: carTransmission.value,

      available: Number(carAvailable.value),
    };

    // Add new car
    cars.push(newCar);

    // Save updated data
    localStorage.setItem(key, JSON.stringify(cars));

    alert("Car added successfully!");

    // Reset form
    addCarForm.reset();
  };

  // Convert image to Base64
  reader.readAsDataURL(file);
});

// =============Edit==================

let avatr1 = JSON.parse(localStorage.getItem("AvatrCar")) || [];
let bmw1 = JSON.parse(localStorage.getItem("bmwCar")) || [];
let total1 = [...avatr1, ...bmw1];

function showListAvatr(cars, containerId, key) {
  let containerCar = document.getElementById(containerId);

  if (!containerCar) return;

  containerCar.innerHTML = "";

  cars.forEach((car) => {
    containerCar.innerHTML += `
      <tr>
        <td><strong>${car.name}</strong></td>
        <td>${car.type}</td>
        <td>$${car.price}</td>
        <td>${car.available}</td>
        <td>
          <span class="status confirmed">
            ${car.available > 0 ? "Available" : "Unavailable"}
          </span>
        </td>
        <td>
          <button
            class="btn btn-sm btn-outline-primary"
            onclick="editCar('${key}', '${car.id}')"
            data-bs-toggle="modal"
            data-bs-target="#editCarModal">
            <i class="bi bi-pencil-square"></i>
          </button>
          <button
            class="btn btn-sm btn-outline-danger ms-3"
            onclick="deleteCar('${key}', '${car.id}')">
            <i class="bi bi-trash3"></i>
          </button> 
        </td>
      </tr>
    `;
  });
}

showListAvatr(avatr1, "Avatrinfo", "AvatrCar");
showListAvatr(bmw1, "bmwinfo", "bmwCar");

let editingCar = null;

function editCar(key, id) {
  let cars = JSON.parse(localStorage.getItem(key)) || [];

  // let car = cars.find((item) => item.id === id);
  let car = cars.find((item) => String(item.id) === String(id));

  if (!car) return;

  // Remember which car we are editing
  editingCar = {
    key: key,
    id: id,
  };

  // Put car information into the modal
  document.getElementById("editCarName").value = car.name;
  document.getElementById("editCarBrand").value = key;
  document.getElementById("editCarPrice").value = car.price;
  document.getElementById("editCarSeat").value = car.seat;
  document.getElementById("editCarType").value = car.type;
  document.getElementById("editCarTransmission").value = car.transmission;
  document.getElementById("editCarAvailable").value = car.available;
  document.getElementById("editCarDescription").value = car.description;

  // Display current image
  document.getElementById("editCarPreview").src = car.images;
}

document.getElementById("editCarForm").addEventListener("submit", function (e) {
  e.preventDefault();

  if (!editingCar) return;

  let key = editingCar.key;

  let cars = JSON.parse(localStorage.getItem(key)) || [];

  let index = cars.findIndex((car) => String(car.id) === String(editingCar.id));
  // let index = cars.findIndex((car) => car.id === editingCar.id);

  if (index === -1) return;

  let imageFile = document.getElementById("editCarImage").files[0];

  function updateCar(image) {
    cars[index] = {
      ...cars[index],

      name: document.getElementById("editCarName").value,
      price: Number(document.getElementById("editCarPrice").value),
      images: image,
      seat: Number(document.getElementById("editCarSeat").value),
      type: document.getElementById("editCarType").value,
      transmission: document.getElementById("editCarTransmission").value,
      available: Number(document.getElementById("editCarAvailable").value),
      description: document.getElementById("editCarDescription").value,
    };

    // Save updated car
    localStorage.setItem(key, JSON.stringify(cars));

    // Clear selected car
    editingCar = null;

    // Refresh both tables
    let updatedAvatr = JSON.parse(localStorage.getItem("AvatrCar")) || [];
    let updatedBmw = JSON.parse(localStorage.getItem("bmwCar")) || [];

    showListAvatr(updatedAvatr, "Avatrinfo", "AvatrCar");
    showListAvatr(updatedBmw, "bmwinfo", "bmwCar");

    // Close modal
    let modalElement = document.getElementById("editCarModal");
    let modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) modal.hide();

    // Reset form
    document.getElementById("editCarForm").reset();

    alert("Car updated successfully!");
  }

  if (imageFile) {
    let reader = new FileReader();

    reader.onload = function () {
      updateCar(reader.result);
    };

    reader.readAsDataURL(imageFile);
  } else {
    updateCar(cars[index].images);
  }
});

// =================delete==================

function deleteCar(key, id) {
  // Get existing cars from localStorage
  let cars = JSON.parse(localStorage.getItem(key)) || [];

  // Remove the selected car
  let updatedCars = cars.filter((car) => String(car.id) !== String(id));

  // Save updated data
  localStorage.setItem(key, JSON.stringify(updatedCars));

  // Refresh both tables
  let updatedAvatr = JSON.parse(localStorage.getItem("AvatrCar")) || [];
  let updatedBmw = JSON.parse(localStorage.getItem("bmwCar")) || [];

  showListAvatr(updatedAvatr, "Avatrinfo", "AvatrCar");
  showListAvatr(updatedBmw, "bmwinfo", "bmwCar");

  alert("Car deleted successfully!");
}

let customerlist = JSON.parse(localStorage.getItem("customer")) || [];

let showTotalCustomer = customerlist.length;
let totalCustomer = document.getElementById("totalCustomerShow");
totalCustomer.innerHTML = showTotalCustomer;

function customerShow() {
  let customershow = document.getElementById("customerinfo");

  customershow.innerHTML = "";

  customerlist.forEach((customer) => {
    // Get first letter of customer name
    let firstLetter = customer.name
      ? customer.name.trim().charAt(0).toUpperCase()
      : "?";

    customershow.innerHTML += `
            <tr>
                <td>
                    <div class="customer">
                        <div class="customer-avatar">
                            ${firstLetter}
                        </div>
                        <span>${customer.name}</span>
                    </div>
                </td>

                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td>1</td>
                <td>
                    <span class="status confirmed">Confirmed</span>
                </td>
            </tr>
        `;
  });
}

customerShow();


let id = 0;

function generateID() {
    id++;
    return id;
}
let getBooking = JSON.parse(localStorage.getItem("bookingCart")) || [];

function bookingShowTable() {
  let BookingShowList = document.getElementById("bookingShowList");

  BookingShowList.innerHTML = "";

  getBooking.forEach((booking) => {
    // Get first letter of customer name
    let firstLetter = booking.nameCustomer
      ? booking.nameCustomer.trim().charAt(0).toUpperCase()
      : "?";

    BookingShowList.innerHTML += `
            <tr data-status="confirmed">

                <td>${generateID()}</td>

                <td>
                    <div class="customer">
                        <div class="customer-avatar">
                            ${firstLetter}
                        </div>
                        <span>${booking.nameCustomer}</span>
                    </div>
                </td>

                <td>${booking.name}</td>
                <td>${booking.pickupDate}</td>
                <td>${booking.totalDays}</td>
                <td>$${booking.totalPrice}</td>

                <td>
                    <span class="status confirmed">Confirmed</span>
                </td>

                <td>
                    <i class="bi bi-pencil-square"></i>
                    <i class="bi bi-trash3 ms-2"></i>
                </td>

            </tr>
        `;
  });
}

bookingShowTable();

let recentBooking = JSON.parse(localStorage.getItem("bookingCart"));

function recentShow() {
  let showRecent = document.getElementById("recentbookingShow");
  showRecent.innerHTML = "";

  recentBooking.forEach((recent) => {
    let firstLeter = recent.nameCustomer
      ? recent.nameCustomer.trim().charAt(0).toUpperCase()
      : "?";
    showRecent.innerHTML += `
                    <tr data-status="confirmed">
                    
                    <td>
                      <div class="customer">
                        <div class="customer-avatar"> 
                            ${firstLeter}
                        </div>
                        <span>${recent.nameCustomer}</span>
                    </div>
                   </td>
                      <td>${recent.name}</td>
                      <td>${recent.pickupDate}</td>
                  
                      <td>$${recent.totalPrice}</td>
                      <td><span class="status confirmed">Confirmed</span></td>
                     
                    </tr>
    `;
  });
}
recentShow();

let totalCar = total1.length;
let showTotalCar = document.getElementById("totalCar");
showTotalCar.innerHTML = totalCar;

let totalbook = recentBooking.length;
let showTotalBooking = document.getElementById("totalBookingShow");
showTotalBooking.innerHTML = totalbook;

let totalRevenue = recentBooking.reduce((total, booking) => {
  return total + Number(booking.totalPrice);
}, 0);

// console.log(totalRevenue);

function calculateRevenue() {
  let bookings = JSON.parse(localStorage.getItem("bookingCart")) || [];

  let totalRevenue = bookings.reduce((total, booking) => {
    return total + Number(booking.totalPrice || 0);
  }, 0);

  let showTwototalprice = document.getElementsByClassName("totapriceShow");
  for (let element of showTwototalprice) {
    element.innerHTML = "$ " + totalRevenue;
  }
}
calculateRevenue();

//payment Show
let showPayment = JSON.parse(localStorage.getItem("bookingCart")) || [];

function showpayment() {
  let showlistpayment = document.getElementById("showpaymetlist");
  showlistpayment.innerHTML = "";

  showPayment.forEach((payment) => {
    showlistpayment.innerHTML += `
                    <tr>
                      <td>${payment.id}</td>
                      <td>${payment.nameCustomer}</td>
                      <td><i class="bi bi-credit-card me-1"></i> Card</td>
                      <td>${payment.pickupDate}</td>
                      <td>$ ${payment.totalPrice}</td>
                      <td><span class="status confirmed">Paid</span></td>
                    </tr>
    `;
  });
}
showpayment()
