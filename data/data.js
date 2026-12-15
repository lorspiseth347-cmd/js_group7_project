let AvatrCar = [
  {
    id: 1,
    name: "Avatr 12",
    price: 45,
    images: "../picture/avatar2.jpg",
    description:
      "The Avatr 12 is a luxury electric sedan featuring futuristic design, advanced technology, and a comfortable interior.",
    seat: 4,
    type: "Electric Sedan",
    transmission: "Automatic",
    available: 3,
  },
  {
    id: 2,
    name: "Avatr 12",
    price: 45,
    images: "../picture/avatar3.jpg",
    description:
      "The Avatr 12 combines modern luxury, intelligent driving technology, and excellent performance.",
    seat: 4,
    type: "Electric Sedan",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 3,
    name: "Avatr 06",
    price: 35,
    images: "../picture/avatar4.jpg",
    description:
      "The Avatr 06 is a stylish electric sedan designed with modern technology, elegant styling, and comfortable seating.",
    seat: 4,
    type: "Electric Sedan",
    transmission: "Automatic",
    available: 5,
  },
  {
    id: 4,
    name: "Avatr 07",
    price: 30,
    images: "../picture/avatar5.jpg",
    description:
      "The Avatr 07 is a premium electric SUV offering a spacious interior, modern technology, and a smooth driving experience.",
    seat: 4,
    type: "Electric SUV",
    transmission: "Automatic",
    available: 5,
  },
  {
    id: 5,
    name: "Avatr 07",
    price: 30,
    images: "../picture/avatar6.jpg",
    description:
      "The Avatr 07 provides a comfortable driving experience with a modern exterior and advanced electric technology.",
    seat: 4,
    type: "Electric SUV",
    transmission: "Automatic",
    available: 1,
  },
  {
    id: 6,
    name: "Avatr 06",
    price: 25,
    images: "../picture/avatar8.jpg",
    description:
      "The Avatr 06 offers a stylish design, intelligent features, and an enjoyable driving experience.",
    seat: 4,
    type: "Electric Sedan",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 7,
    name: "Avatr 06",
    price: 20,
    images: "../picture/avatar.webp",
    description:
      "The Avatr 06 is an elegant electric sedan with a comfortable cabin and advanced driving technology.",
    seat: 4,
    type: "Electric Sedan",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 8,
    name: "Avatr Pro",
    price: 40,
    images: "../picture/avatar.jpg",
    description:
      "A premium Avatr vehicle featuring modern styling, comfortable seating, and advanced technology.",
    seat: 4,
    type: "Luxury Electric Car",
    transmission: "Automatic",
    available: 2,
  },
];

let bmwCar = [
  {
    id: 9,
    name: "BMW M850i xDrive",
    price: 65,
    images: "../picture/bmw2.jpg",
    description:
      "The BMW M850i xDrive is a luxury sports car featuring powerful performance, elegant design, and advanced technology.",
    seat: 4,
    type: "Luxury Coupe",
    transmission: "Automatic",
    available: 5,
  },
  {
    id: 10,
    name: "BMW 7 Series",
    price: 60,
    images: "../picture/bmw4.jpg",
    description:
      "The BMW 7 Series is a premium luxury sedan offering exceptional comfort, advanced technology, and elegant styling.",
    seat: 4,
    type: "Luxury Sedan",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 11,
    name: "BMW 5 Series",
    price: 62,
    images: "../picture/bmw5.jpg",
    description:
      "The BMW 5 Series combines sporty performance, modern design, and comfort, making it perfect for business and travel.",
    seat: 4,
    type: "Luxury Sedan",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 12,
    name: "BMW X7",
    price: 50,
    images: "../picture/bmw6.jpg",
    description:
      "The BMW X7 is a premium SUV with a spacious interior, powerful engine, and luxurious features for comfortable family journeys.",
    seat: 4,
    type: "Luxury SUV",
    transmission: "Automatic",
    available: 3,
  },
  {
    id: 13,
    name: "BMW X1",
    price: 70,
    images: "../picture/bmw7.jpg",
    description:
      "The BMW X1 is a stylish compact SUV offering versatility, modern technology, and a comfortable driving experience.",
    seat: 14,
    type: "Compact SUV",
    transmission: "Automatic",
    available: 2,
  },
  {
    id: 15,
    name: "BMW X5",
    price: 60,
    images: "../picture/bmw9.jpg",
    description:
      "The BMW X5 is a powerful luxury SUV featuring a sophisticated interior, impressive performance, and advanced driving technology.",
    seat: 4,
    type: "Luxury SUV",
    transmission: "Automatic",
    available: 1,
  },
];

// ==================customer===================

let customer = [
  {
    id: 1001,
    name: "Try Dana",
    email: "trydana12@gmail.com",
    phone: "0987896898",
    address: "Phnom Penh",
  },
  {
    id: 1002,
    name: "The Weekend",
    email: "theweekend@gmail.com",
    phone: "028896898",
    address: "Phnom Penh",
  },
  {
    id: 1003,
    name: "NO dara",
    email: "data@gmail.com",
    phone: "028809788",
    address: "Phnom Penh",
  },
];

if (!localStorage.getItem("customer")) {
  localStorage.setItem("customer", JSON.stringify(customer));
}

// Save data only if it doesn't exist
if (!localStorage.getItem("AvatrCar")) {
  localStorage.setItem("AvatrCar", JSON.stringify(AvatrCar));
}
if (!localStorage.getItem("bmwCar")) {
  localStorage.setItem("bmwCar", JSON.stringify(bmwCar));
}

// Retrieve data
let avatr = JSON.parse(localStorage.getItem("AvatrCar")) || [];

let bmw = JSON.parse(localStorage.getItem("bmwCar")) || [];
let allcar = [...avatr, ...bmw];

function cardShow(car, containerId) {
  let container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  car.forEach((car) => {
    container.innerHTML += `
          <div class="col-12 col-md-4 col-lg-3 py-3">
            <div class="card card1 item reveal position-relative">
              <img

                src="${car.images}"
                class="card-img-top img-fluid"
                alt="BMW M850i xDrive"
              />

              <!-- Available Badge -->
              <span
                class="bg-warning fw-bold badge"
                style="position: absolute; top: 10px; right: 10px"
              >
                ${car.available} Available
              </span>

              <div class="card-body">
                <h5 class="card-title">${car.name}</h5>

                <!-- Car Information -->
                <div class="col-12">
                  <span class="text-muted" style="font-size: 10px">
                    <i class="bi bi-person-add"></i>
                    4 Seats
                  </span>

                  <span class="text-muted ms-1" style="font-size: 10px">
                    <i class="bi bi-gear"></i>
                    Automatic
                  </span>
                </div>

                <!-- Price -->
                <div class="col-12" style="position: relative">
                  <p
                    class="price bg-success badge"
                    style="position: absolute; left: -10px"
                  >
                    <span class="fw-bold">$${car.price}</span>/day
                  </p>
                </div>

                <hr class="mt-1" />

                <!-- Buttons -->
                <div class="d-flex">
                  <a class="btn btn-outline-secondary fw-bold w-100" href="../detailCart/CarDetail.html?id=${car.id}">
                    View
                  </a>
                  <a class="booking btn btn-warning w-100 fw-bold ms-2" href="../detailCart/CarDetail.html?id=${car.id}">
                    Booking
                  </a>

               
                </div>
              </div>
            </div>
          </div>
      `;
  });
}
cardShow(bmw, "showbmw");
cardShow(avatr, "showavatr");
cardShow(allcar, "allcar");

function bookingCar(id) {
  // Find selected car
  let selectedCar = allcar.find((car) => car.id === id);

  // Check whether car exists
  if (!selectedCar) {
    console.log("Car not found!");
    return;
  }

  // Get existing booking data
  let bookingCart = JSON.parse(localStorage.getItem("bookingCart")) || [];

  // Add selected car
  bookingCart.push(selectedCar);

  // Save data
  localStorage.setItem("bookingCart", JSON.stringify(bookingCart));
}

// ===================Search Car==========================

function searchCar(key, containerId) {
  let seachInput = document.getElementById("searchInput");
  // let seachInput = document.getElementById("searchAvatr");

  let container = document.getElementById(containerId);

  if (!seachInput || !container) return;
  //listen when user type
  seachInput.addEventListener("input", function () {
    let seachValue = seachInput.value.toLowerCase().trim();

    let cars = JSON.parse(localStorage.getItem(key)) || [];

    //filter the car
    let filterCar = cars.filter((car) => {
      return car.name.toLowerCase().includes(seachValue);
    });
    showFilterCar(filterCar, container);
  });
}

function showFilterCar(cars, container, key) {
  container.innerHTML = cars
    .map(
      (car) => `
        <div class="col-12 col-md-4 col-lg-3 py-3">

            <div class="card card1 item reveal position-relative">

                <img src="${car.images}"
                     class="card-img-top img-fluid"
                     alt="${car.name}">

                <span class="bg-warning fw-bold badge"
                    style="position:absolute; top:10px; right:10px">
                    ${car.available} Available
                </span>

                <div class="card-body">

                    <h5 class="card-title">${car.name}</h5>

                    <span class="text-muted">
                        <i class="bi bi-person-add"></i>
                        ${car.seat} Seats
                    </span>

                    <span class="text-muted ms-1">
                        <i class="bi bi-gear"></i>
                        ${car.transmission}
                    </span>

                    <div class="col-12" style="position:relative">
                        <p class="price bg-success badge"
                           style="position:absolute; left:-10px">
                            $${car.price}/day
                        </p>
                    </div>

                    <hr class="mt-1">

                    <div class="d-flex">

                        <a class="btn btn-outline-secondary fw-bold w-100"
                           href="../CardDetail/CarDetail.html?id=${car.id}">
                            View
                        </a>

                        <a class="booking btn btn-warning w-100 fw-bold ms-2" href="../detailCart/CarDetail.html?id=${car.id}">
                    Booking
                  </a>

                    </div>

                </div>
            </div>
        </div>
    `,
    )
    .join("");
}
searchCar("AvatrCar", "showavatr")
searchCar("bmwCar", "showbmw")
searchCar("bmwCar", "allcar")
searchCar("AvatrCar", "allcar")