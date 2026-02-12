// =================================================
// 📄 FILE 3: script.js
// Envelope → Open Animation → Show Card
// =================================================


const envelope = document.getElementById("envelope");
const card = document.getElementById("card");


// เมื่อกดซอง
envelope.addEventListener("click", () => {


// เปิดฝาซอง
envelope.classList.add("open");


// รอ animation ซองเปิด
setTimeout(() => {


// ซ่อนซอง
envelope.style.display = "none";


// โชว์การ์ด
card.classList.add("show");


}, 600);


});