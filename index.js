/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
let convertEl = document.getElementById("convert")
let lenEl = document.getElementById("len-disp")
let volEl = document.getElementById("vol-disp")
let massEl = document.getElementById("mass-disp")

convertEl.addEventListener("click", function(){
    const inputEl = document.getElementById("input-num").value
    let feet = inputEl * 3.281
    let meter = inputEl / 3.281
    let gallon = inputEl * 0.264
    let liter = inputEl / 0.264
    let pound = inputEl * 2.204
    let kg = inputEl / 2.204
    lenEl.textContent = `${inputEl} meters = ${feet.toFixed(3)} feet | ${inputEl} feet = ${meter.toFixed(3)} meters`
    volEl.textContent = `${inputEl} liters = ${gallon.toFixed(3)} gallons | ${inputEl} gallons = ${liter.toFixed(3)} liters`
    massEl.textContent = `${inputEl} kilos = ${pound.toFixed(3)} pounds | ${inputEl} pounds = ${kg.toFixed(3)} kilos`
})
