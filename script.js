//რეგისტრაცა
const modal = document.getElementById("registerModal");
const registerButtons = document.querySelectorAll(".open-register");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("registerForm");
const message = document.getElementById("formMessage");


registerButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
});



closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  form.reset();
  message.textContent = "";
});



window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    form.reset();
    message.textContent = "";
  }
});

// ფორმის ვალიდაცია
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (username === "" || email === "" || password === "" || confirmPassword === "") {
    message.textContent = "Please fill all fields.";
    message.style.color = "red";
    return;
  }

  if (!emailRegex.test(email)) {
    message.textContent = "Invalid email format.";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    message.style.color = "red";
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    message.style.color = "red";
    return;
  }

  // წარმატება
  message.style.color = "green";
  message.textContent = "Registration successful!";

  // დახურვა 2 წამში
  setTimeout(() => {
    modal.style.display = "none";
    form.reset();
    message.textContent = "";
    message.style.color = "red";
  }, 2000);
});


const cookieNotice = document.getElementById("cookie-notice");
const acceptBtn = document.getElementById("acceptCookies");

// თუ უკვე "accept" გაკეთებულია, აღარ აჩვენო
if (localStorage.getItem("cookiesAccepted") === "true") {
  cookieNotice.style.display = "none";
}

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("cookiesAccepted", "true");
  cookieNotice.style.display = "none";
});




const scrollBtn = document.getElementById("scrollTopBtn");

// 
window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// დაჭერისას ამოსქროლე ზედა ნაწილამდე
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
hamburger.classList.toggle('active');
mobileMenu.classList.toggle('active');
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
});
});



// API
document.addEventListener('DOMContentLoaded', () => {
  const propertyCards = document.querySelectorAll('.property-card');

  if (propertyCards.length === 0) return;

  // fetch
  fetch('https://randomuser.me/api/?results=12&inc=name,picture,location&noinfo')
    .then(response => {
      if (!response.ok) {
        throw new Error('API response failed');
      }
      return response.json();           // პარსავს json-ს სერვერიდან
    })
    .then(data => {
      const users = data.results;

      propertyCards.forEach((card, index) => {
        const user = users[index];
        if (!user) return;

        // DOM განახლება...
        const img = card.querySelector('img');
        if (img) img.src = user.picture.medium;
      });
    })
    .catch(error => {
      console.error('Could not load property data:', error);
    });
});