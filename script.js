function generateCard(){

document.getElementById("cardName").textContent =
document.getElementById("name").value || "Your Name";

document.getElementById("cardDesignation").textContent =
document.getElementById("designation").value || "Designation";

document.getElementById("cardCompany").textContent =
document.getElementById("company").value || "Company Name";

document.getElementById("cardPhone").textContent =
document.getElementById("phone").value || "Phone Number";

document.getElementById("cardEmail").textContent =
document.getElementById("email").value || "Email Address";

document.getElementById("cardWebsite").textContent =
document.getElementById("website").value || "Website";

}