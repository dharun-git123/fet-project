const adoptionForm = document.getElementById("adoptionForm");
const formMessage = document.getElementById("formMessage");

function selectPet(name) {
  document.getElementById("petName").value = name;
  document.getElementById("adoptionForm").scrollIntoView({ behavior: "smooth" });
}

function showMessage(text, color) {
  formMessage.textContent = text;
  formMessage.style.color = color;
}

adoptionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const petName = document.getElementById("petName").value.trim();
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const reason = document.getElementById("reason").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9]{10}$/;

  if (!petName || !fullName || !email || !phone || !reason) {
    showMessage("Please fill in all fields.", "red");
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "red");
    return;
  }

  if (!phonePattern.test(phone)) {
    showMessage("Please enter a valid 10-digit phone number.", "red");
    return;
  }

  showMessage(`Thank you, ${fullName}! Your request to adopt ${petName} has been submitted.`, "green");
  adoptionForm.reset();
});