import { Allcar, AvatrCar , bmwCar } from "../data/data.js";

let tatalcar = document.getElementById("totalCar")
let totalCar = Allcar.length;
tatalcar.innerHTML = totalCar


let totalAvatr = document.getElementById("AVATR")
let totalAvatrr = AvatrCar.length;
totalAvatr.innerHTML = `Total: ${totalAvatrr}`

let totalBmw = document.getElementById("BMW")
let totalBMW = bmwCar.length;
totalBmw.innerHTML = `Total : ${totalBMW}` 

