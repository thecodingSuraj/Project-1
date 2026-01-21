// ===== Contact Form Handling =====

// Form select kar rahe hain
const contactForm = document.getElementById("contactForm");

// Jab form submit ho
eventListener = contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); // page reload hone se rokta hai

  // Input values lena
  const name = contactForm.querySelector("input[type='text']").value;
  const email = contactForm.querySelector("input[type='email']").value;
  const message = contactForm.querySelector("textarea").value;

  // Basic validation
  if (name === "" || email === "") {
    alert("Please fill all required fields");
    return;
  }

  // Abhi ke liye sirf demo alert
  alert("Thank you " + name + "! We will contact you soon.");

  // Form clear karna
  contactForm.reset();
});

// ===== Navbar Scroll Effect (Professional Touch) =====
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#081c33";
  } else {
    navbar.style.backgroundColor = "#0a2540";
  }
});

// ===== Book Now Button =====
const bookBtn = document.querySelector(".hero button");

bookBtn.addEventListener("click", function () {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  });
  contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = contactForm.querySelector("input[type='text']").value;
  const email = contactForm.querySelector("input[type='email']").value;
  const message = contactForm.querySelector("textarea").value;

  const response = await fetch("http://localhost:5000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, message }),
  });

  const result = await response.json();
  alert(result.message);

  contactForm.reset();
});

});
