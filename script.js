const form = document.getElementById("form");
const card = document.getElementById("card");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const mssv = document.getElementById("idNumber").value;
    document.getElementById("show-name").textContent = name;
    document.getElementById("show-id").textContent = mssv;
    form.style.display = "none"; 
    card.style.display = "block"; 
});