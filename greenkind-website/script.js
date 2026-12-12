/* =====================================================================
   GREENKIND FOUNDATION - JAVASCRIPT FILE
   SHARED   : show/hide pages, search box, form check
   MEMBER 1 : Tayyab  - Page 3 (Supply Chain Detective)
   MEMBER 2 : Hassan  - Page 4 (years), Page 5 (filter, slider),
                        Page 6 (donation), Page 7 (volunteer pass)
   MEMBER 3 : Ali     - Page 8 (login tabs), Page 9 (contact form)
   ===================================================================== */


const menuToggle = document.getElementById("menu-toggle");
const navContent = document.getElementById("nav-content");

menuToggle.addEventListener("click", () => {
  const isOpen = navContent.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
document.querySelectorAll(".menu-links a").forEach(link => {
  link.addEventListener("click", () => {
    navContent.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Close menu when resizing to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navContent.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* ================= SHARED: SHOW THE RIGHT PAGE ================= */
// The link "#about" shows <section id="about">, and so on.
function showPage() {
  var name = location.hash.replace("#", "");   // e.g. "about"
  if (name == "") { name = "home"; }

  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("show");         // hide every page
  }

  var page = document.getElementById(name);
  if (page == null) { page = document.getElementById("home"); }
  page.classList.add("show");                  // show the chosen page
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);   // run when the link changes
showPage();                                        // run once when the site opens


/* ================= SHARED: SEARCH BOX ================= */
// Type a page name (like "donate") and press Enter.
function searchPage(event) {
  if (event.key != "Enter") { return; }
  var word = event.target.value.toLowerCase().trim();
  var names = ["home", "about", "awareness", "analytics", "projects", "donate", "volunteer", "login", "contact"];
  for (var i = 0; i < names.length; i++) {
    if (word != "" && names[i].indexOf(word) != -1) {
      location.hash = names[i];
      return;
    }
  }
  event.target.value = "";
  event.target.placeholder = "No page found";
}


/* ================= SHARED: CHECK EMPTY FIELDS ================= */
// Marks empty required fields in red. Returns true if all are filled.
function checkForm(form) {
  var allFilled = true;
  var fields = form.querySelectorAll("[required]");
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].value.trim() == "") {
      fields[i].classList.add("error");
      allFilled = false;
    } else {
      fields[i].classList.remove("error");
    }
  }
  return allFilled;
}

// Used by "Sponsor Trees" buttons (Home and Projects pages): opens Donate with that project chosen.
function sponsor(projectName) {
  document.getElementById("destination").value = projectName;
  location.hash = "donate";
}


/* =====================================================================
   MEMBER 1 - TAYYAB
   ===================================================================== */

/* ---- Page 3: Supply Chain Detective ---- */
var products = {
  "palm oil": "Traceable, responsibly sourced oils. Check supplier policies.",
  "paper":    "Recycled paper and verified responsible sourcing.",
  "cattle":   "Deforestation-free supply chains and plant-based options.",
  "soy":      "Certified deforestation-free soy or locally grown legumes.",
  "timber":   "FSC-certified or reclaimed wood.",
  "coffee":   "Shade-grown, certified beans from traceable farms."
};

var risks = {
  "palm oil": "High", "paper": "Medium", "cattle": "High",
  "soy": "High", "timber": "Medium", "coffee": "Medium"
};

function showProduct(name) {
  return '<div class="card tint"><h3>' + name + '</h3>' +
         '<p class="small">Forest risk: ' + risks[name] + '</p>' +
         '<p><b>Sustainable alternatives</b><br>' + products[name] + '</p></div>';
}

function searchProduct() {
  var word = document.getElementById("product-box").value.toLowerCase().trim();
  var html = "";
  for (var name in products) {
    if (word != "" && (name.indexOf(word) != -1 || word.indexOf(name) != -1)) {
      html = html + showProduct(name);
    }
  }
  if (html == "") { html = "<p>No example found. Try palm oil, paper, cattle, soy, timber or coffee.</p>"; }
  document.getElementById("product-results").innerHTML = html;
}

// Show three example products when the page first opens
document.getElementById("product-results").innerHTML = showProduct("palm oil") + showProduct("paper") + showProduct("cattle");


/* =====================================================================
   MEMBER 2 - HASSAN
   ===================================================================== */

/* ---- Page 4: Analytics - change the year and the numbers under each map ---- */
// Sample numbers: [forest cover, forest area, carbon sink]
var mapData = {
  "2000": ["33.4%", "4.21 billion ha", "7.6 Gt CO2 / year"],
  "2010": ["32.6%", "4.13 billion ha", "7.4 Gt CO2 / year"],
  "2020": ["31.8%", "4.06 billion ha", "7.1 Gt CO2 / year"],
  "2026": ["31.1%", "4.01 billion ha", "6.9 Gt CO2 / year"]
};

function changeYear(side) {                     // side is "a" (left map) or "b" (right map)
  var year = document.getElementById("year-" + side).value;
  document.getElementById("label-" + side).textContent = year;
  var map = document.getElementById("map-" + side);      // swap the map image for the chosen year
  map.src = "images/map-" + year + ".jpg";
  map.alt = "World map showing forest canopy in " + year;
  document.getElementById(side + "-cover").textContent = mapData[year][0];
  document.getElementById(side + "-area").textContent = mapData[year][1];
  document.getElementById(side + "-carbon").textContent = mapData[year][2];
}

/* ---- Page 5: Projects - filter buttons ---- */
function filterProjects(type, button) {
  // move the green highlight to the clicked button
  var chips = document.querySelectorAll("#projects .chip");
  for (var i = 0; i < chips.length; i++) { chips[i].classList.remove("on"); }
  button.classList.add("on");

  // show only the cards of this type
  var cards = document.querySelectorAll(".project");
  for (var j = 0; j < cards.length; j++) {
    if (type == "All" || cards[j].dataset.type == type) {
      cards[j].style.display = "block";
    } else {
      cards[j].style.display = "none";
    }
  }
}

/* ---- Page 5: Projects - before / after slider ---- */
function moveSlider(value) {
  var hiddenPart = 100 - value;
  document.getElementById("before-image").style.clipPath = "inset(0 " + hiddenPart + "% 0 0)";
  document.getElementById("slider-handle").style.left = value + "%";
}

/* ---- Page 6: Donate (demo only, no real payment) ---- */
var COST_PER_TREE = 300;                      // sample cost in Rs. for the illustrative estimate

function updateTrees() {
  var amount = Number(document.getElementById("amount").value) || 0;
  var trees = Math.floor(amount / COST_PER_TREE);
  document.getElementById("tree-output").textContent = "Rs. " + amount.toLocaleString() + " \u2248 " + trees + " trees";
}

function setAmount(value) {
  document.getElementById("amount").value = value;
  updateTrees();
}

function confirmDonation(event) {
  event.preventDefault();
  var message = document.getElementById("donate-message");
  var name = document.getElementById("d-name").value.trim();
  var email = document.getElementById("d-email").value.trim();
  var amount = Number(document.getElementById("amount").value);

  if (name == "") { message.textContent = "Please enter your full name."; return; }
  if (email.indexOf("@") < 1 || email.indexOf(".") < 0) { message.textContent = "Please enter a valid email, like name@example.com."; return; }
  if (document.getElementById("d-address").value.trim() == "") { message.textContent = "Please enter your address."; return; }
  if (amount < COST_PER_TREE || isNaN(amount)) { message.textContent = "Please enter an amount of at least Rs. " + COST_PER_TREE + "."; return; }
  if (!/^\d{5}-\d{7}-\d$/.test(document.getElementById("d-cnic").value.trim())) { message.textContent = "Please enter your CNIC like 00000-0000000-0."; return; }

  document.getElementById("r-ref").textContent = "GK-DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("r-name").textContent = name;
  document.getElementById("r-amount").textContent = "Rs. " + amount.toLocaleString();
  document.getElementById("r-project").textContent = document.getElementById("destination").value;
  document.getElementById("receipt").classList.remove("hidden");
  message.textContent = "Success! Your demo donation was submitted. No real payment was made.";
}

/* ---- Page 7: Volunteer - make the ID pass ---- */
function submitVolunteer(event) {
  event.preventDefault();
  var msg = document.getElementById("volunteer-message");
  var name = document.getElementById("vol-name").value.trim();
  var email = document.getElementById("vol-email").value.trim();
  var phone = document.getElementById("vol-phone").value.replace(/\D/g, "");
  var region = document.getElementById("vol-region").value;

  if (name == "") { msg.textContent = "Please enter your full name."; return; }
  if (email.indexOf("@") < 1 || email.indexOf(".") < 0) { msg.textContent = "Please enter a valid email, like name@example.com."; return; }
  if (phone.length < 10) { msg.textContent = "Please enter a phone number with at least 10 digits."; return; }
  if (region == "") { msg.textContent = "Please choose your city / region."; return; }
  if (!document.getElementById("agree").checked) { msg.textContent = "Please tick the box to accept the code of conduct."; return; }

  var number = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("pass-name").textContent = name;
  document.getElementById("pass-id").textContent = "ID: GK-VOL-2026-" + region.slice(0, 3).toUpperCase() + "-" + number;
  document.getElementById("pass-region").textContent = "Region: " + region;
  document.getElementById("pass-avail").textContent = "Availability: " + document.querySelector('input[name="avail"]:checked').value;
  document.getElementById("pass-date").textContent = "Joined: " + new Date().toLocaleDateString("en-GB");
  msg.textContent = "Welcome to GreenKind! Your application was received and your ID pass is ready.";
}

function joinDrive(button, driveName) {
  var spots = button.parentNode.querySelector(".spots");
  spots.textContent = Number(spots.textContent) - 1;
  button.textContent = "Joined \u2713";
  button.disabled = true;
  document.getElementById("drive-message").textContent = "You joined: " + driveName + ". See you there!";
}

function printPass() {
  if (document.getElementById("pass-name").textContent.charAt(0) == "[") {
    document.getElementById("volunteer-message").textContent = "Submit the application first to make your pass.";
    return;
  }
  window.print();            // the print styles show only the ID card; choose "Save as PDF" in the print window
}

function downloadPass() {
  var name = document.getElementById("pass-name").textContent;
  if (name.charAt(0) == "[") {
    document.getElementById("volunteer-message").textContent = "Submit the application first to make your pass.";
    return;
  }
  var text = "GreenKind Volunteer ID Pass\n" + name + "\n" +
             document.getElementById("pass-id").textContent + "\n" +
             document.getElementById("pass-region").textContent + "\n" +
             document.getElementById("pass-avail").textContent + "\n" +
             document.getElementById("pass-date").textContent;
  var link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text]));
  link.download = "greenkind-id-pass.txt";
  link.click();
}


/* =====================================================================
   MEMBER 3 - ALI
   ===================================================================== */

/* ---- Page 8: Login - Sign In / Sign Up tabs ---- */
function switchTab(tab) {
  var signUp = (tab == "up");
  document.getElementById("tab-in").classList.toggle("on", !signUp);
  document.getElementById("tab-up").classList.toggle("on", signUp);
  document.getElementById("name-field").classList.toggle("hidden", !signUp);   // name box only for Sign Up
  document.getElementById("login-button").textContent = signUp ? "Create Account" : "Sign In";
  document.getElementById("login-title").textContent = signUp ? "Join GreenKind" : "Welcome to GreenKind";
}

function showPassword(box) {
  document.getElementById("password").type = box.checked ? "text" : "password";
}

function submitLogin(event) {
  event.preventDefault();
  var message = document.getElementById("login-message");
  if (checkForm(event.target) == false) {
    message.textContent = "Enter your username or email and password.";
  } else {
    message.textContent = "Demo only: no real account is created.";
  }
}

/* ---- Page 9: Contact - send message ---- */
function submitContact(event) {
  event.preventDefault();
  var message = document.getElementById("contact-message");
  if (checkForm(event.target) == false) {
    message.textContent = "Please fill in every field.";
    return;
  }
  message.textContent = "Message sent. We will reply soon.";
  event.target.reset();
}
