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

let Avatrinfo = document.getElementById("Avatrinfo")
if(Avatrinfo){
    for(let item of AvatrCar){
        let Information = `
                    <tr>
                      <td><strong>${item.name}</strong></td>
                      <td>${item.type}</td>
                      <td>$${item.price}</td>
                      <td>none</td>
                      <td><span class="status confirmed">Available</span></td>
                      <td>
                        <i class="bi bi-pencil-square"></i>
                        <i class="bi bi-trash3 ms-2"></i>
                      </td>
                    </tr>
        `
        Avatrinfo.innerHTML += Information
    }
}

let bmwinfo = document.getElementById("bmwinfo")
if(bmwinfo){
    for(let item of bmwCar){
        let Information = `
                    <tr>
                      <td><strong>${item.name}</strong></td>
                      <td>${item.type}</td>
                      <td>$${item.price}</td>
                      <td>None</td>
                      <td><span class="status confirmed">Available</span></td>
                      <td>
                        <i class="bi bi-pencil-square"></i>
                        <i class="bi bi-trash3 ms-2"></i>
                      </td>
                    </tr>
        `
        bmwinfo.innerHTML += Information
    }
}