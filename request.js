// request.js - validation and simulated confirmation for request.html (M3)
// Nothing is sent or stored: data stays in the page.

// ---------- Pure validation functions (easy to test) ----------

// Returns an object with one message per invalid field. Empty object = valid.
function validateRequest(values, todayText) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const details = values.details.trim();

  // Name: 2-50 characters, letters (any language), spaces, ' . -
  if (name === "") {
    errors.name = "Enter your name.";
  } else if (!/^[\p{L}][\p{L}\s'.-]{1,49}$/u.test(name)) {
    errors.name = "Use 2 to 50 letters (spaces, hyphens and apostrophes are allowed).";
  }

  // Email: simple pattern name@domain.ext
  if (email === "") {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter an email like student@example.com.";
  }

  // Course must be chosen
  if (values.course === "") {
    errors.course = "Choose a course.";
  }

  // Date: required, not in the past, not more than one year ahead
  if (values.date === "") {
    errors.date = "Choose a preferred date.";
  } else if (values.date < todayText) {
    errors.date = "Choose today or a future date.";
  } else if (values.date > addDays(todayText, 365)) {
    errors.date = "Choose a date within the next year.";
  }

  // Details: 10-500 characters
  if (details === "") {
    errors.details = "Describe what you need help with.";
  } else if (details.length < 10) {
    errors.details = "Write at least 10 characters so a helper can understand.";
  } else if (details.length > 500) {
    errors.details = "Keep the details under 500 characters.";
  }

  return errors;
}

// Today as yyyy-mm-dd using the local time zone
function todayAsText(now) {
  const d = now || new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// Adds days to a yyyy-mm-dd text and returns a new yyyy-mm-dd text
function addDays(text, days) {
  const parts = text.split("-");
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days);
  return todayAsText(d);
}

// ---------- Page behaviour (DOM and events) ----------
const helpForm = document.getElementById("help-form");
if (helpForm) {
  const fieldNames = ["name", "email", "course", "date", "details"];
  const labels = { name: "Name", email: "Email", course: "Course", date: "Preferred date", details: "Details" };
  const summary = document.getElementById("form-summary");
  const confirmation = document.getElementById("confirmation");
  const counter = document.getElementById("details-count");
  const dateField = document.getElementById("date");

  dateField.min = todayAsText();
  dateField.max = addDays(todayAsText(), 365);

  function readValues() {
    const values = {};
    fieldNames.forEach(function (id) { values[id] = document.getElementById(id).value; });
    return values;
  }

  function showFieldError(id, message) {
    const field = document.getElementById(id);
    const box = document.getElementById(id + "-error");
    box.textContent = message || "";
    if (message) { field.setAttribute("aria-invalid", "true"); }
    else { field.removeAttribute("aria-invalid"); }
  }

  function clearAllErrors() {
    fieldNames.forEach(function (id) { showFieldError(id, ""); });
    summary.hidden = true;
    summary.textContent = "";
  }

  // Check one field when the user leaves it
  fieldNames.forEach(function (id) {
    document.getElementById(id).addEventListener("blur", function () {
      const errors = validateRequest(readValues(), todayAsText());
      showFieldError(id, errors[id]);
    });
  });

  // Live character counter for the details box
  document.getElementById("details").addEventListener("input", function (event) {
    counter.textContent = event.target.value.trim().length + " / 500 characters";
  });

  helpForm.addEventListener("submit", function (event) {
    event.preventDefault();
    confirmation.hidden = true;
    const errors = validateRequest(readValues(), todayAsText());
    const invalid = fieldNames.filter(function (id) { return errors[id]; });

    fieldNames.forEach(function (id) { showFieldError(id, errors[id]); });

    if (invalid.length > 0) {
      summary.textContent = "Please fix " + invalid.length + " field" + (invalid.length > 1 ? "s" : "") +
        ": " + invalid.map(function (id) { return labels[id]; }).join(", ") + ".";
      summary.hidden = false;
      document.getElementById(invalid[0]).focus();
      return;
    }

    // Valid: read the values, clear the form, then show a simulated confirmation
    // (reset first, because the reset handler below hides the confirmation box)
    const values = readValues();
    helpForm.reset();
    summary.hidden = true;
    document.getElementById("conf-ref").textContent = "REQ-" + String(Math.floor(1000 + Math.random() * 9000));
    document.getElementById("conf-name").textContent = values.name.trim();
    document.getElementById("conf-course").textContent = values.course;
    document.getElementById("conf-date").textContent = values.date;
    document.getElementById("conf-details").textContent = values.details.trim();
    confirmation.hidden = false;
    confirmation.focus();
  });

  // Clear button also removes messages
  helpForm.addEventListener("reset", function () {
    clearAllErrors();
    confirmation.hidden = true;
    counter.textContent = "0 / 500 characters";
  });
}
