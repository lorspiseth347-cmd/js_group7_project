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

let avatrA = document.getElementById("avatr");

if (avatrA) {
  for (let item of AvatrCar) {
    let cart = `
      <div class="col-12 col-md-4 col-lg-3 py-3">
            <div class="card card1 item reveal position-relative">
              <img

                src="${item.images}"
                class="card-img-top img-fluid"
                alt="BMW M850i xDrive"
              />

              <!-- Available Badge -->
              <span
                class="bg-warning fw-bold badge"
                style="position: absolute; top: 10px; right: 10px"
              >
                ${item.available} Available
              </span>

              <div class="card-body">
                <h5 class="card-title">${item.name}</h5>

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
                    <span class="fw-bold">$${item.price}</span>/day
                  </p>
                </div>

                <hr class="mt-1" />

                <!-- Buttons -->
                <div class="d-flex">
                  <a class="btn btn-outline-secondary fw-bold w-100" href="../detailCart/CarDetail.html?id=${item.id}">
                    View
                  </a>

                  <button
                    onclick="bookingCar(${item.id})"
                    type="button"
                    class="booking btn btn-warning w-100 fw-bold ms-2"
                    data-bs-toggle="modal"
                    data-bs-target="#successModal"
                  >
                    Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
  `;
    avatrA.innerHTML += cart;
  }
}

let bmwA = document.getElementById("showbmw");
if (bmwA) {
  for (let item of bmwCar) {
    let cart1 = `
           <div class="col-12 col-md-4 col-lg-3 py-3">
            <div class="card card1 item reveal position-relative">
              <img
            
                src="${item.images}"
                class="card-img-top img-fluid"
                alt="BMW M850i xDrive"
              />

              <!-- Available Badge -->
              <span
                class="bg-warning fw-bold badge"
                style="position: absolute; top: 10px; right: 10px"
              >
                ${item.available} Available
              </span>

              <div class="card-body">
                <h5 class="card-title">${item.name}</h5>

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
                    <span class="fw-bold">$${item.price}</span>/day
                  </p>
                </div>

                <hr class="mt-1" />

                <!-- Buttons -->
                <div class="d-flex">
                  <a class="btn btn-outline-secondary fw-bold w-100" href="../detailCart/CarDetail.html?id=${item.id}">
                    View
                  </a>

                  <button
                     onclick="bookingCar(${item.id})"
                    type="button"
                    class="booking btn btn-warning w-100 fw-bold ms-2"
                    data-bs-toggle="modal"
                    data-bs-target="#successModal"
                  >
                    Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
  `;
    bmwA.innerHTML += cart1;
  }
}

let Allcar = [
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




let allCar = document.getElementById("allcar");

if (allCar) {
  for (let item of Allcar) {
    let cart2 = `
        <div class="col-12 col-md-4 col-lg-3 py-3">
            <div class="card card1 item reveal position-relative">
              <img
            
                src="${item.images}"
                class="card-img-top img-fluid"
                alt="BMW M850i xDrive"
              />

              <!-- Available Badge -->
              <span
                class="bg-warning fw-bold badge"
                style="position: absolute; top: 10px; right: 10px"
              >
                5 Available
              </span>

              <div class="card-body">
                <h5 class="card-title">${item.name}</h5>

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
                    <span class="fw-bold">$${item.price}</span>/day
                  </p>
                </div>

                <hr class="mt-1" />

                <!-- Buttons -->
                <div class="d-flex">
                  <a class="btn btn-outline-secondary fw-bold w-100"   href="../detailCart/CarDetail.html?id=${item.id}">
                    View
                  </a>

                  <button
                    onclick="bookingCar(${item.id})"
                    type="button"
                    class="booking btn btn-warning w-100 fw-bold ms-2"
                    data-bs-toggle="modal"
                    data-bs-target="#successModal"
                  >
                    Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
    `;
    allCar.innerHTML += cart2;
  }
}

function bookingCar(id) {
  // Find selected car
  let selectedCar = Allcar.find((car) => car.id === id);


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

// export {Allcar,bmwCar,AvatrCar};