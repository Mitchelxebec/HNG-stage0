const form = document.getElementById("contact-form");
const successMsg = document.getElementById("success");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Reset messages
    successMsg.textContent = "";
    document.querySelectorAll(".error").forEach((err) => (err.textContent = ""));

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    let isValid = true;

    // Validate name
    if (!name.value.trim()) {
      document.getElementById("error-name").textContent = "Full name is required.";
      name.setAttribute("aria-invalid", "true");
      isValid = false;
    } else {
      name.setAttribute("aria-invalid", "false");
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      document.getElementById("error-email").textContent = "Email is required.";
      email.setAttribute("aria-invalid", "true");
      isValid = false;
    } else if (!emailPattern.test(email.value)) {
      document.getElementById("error-email").textContent = "Enter a valid email (e.g., name@example.com).";
      email.setAttribute("aria-invalid", "true");
      isValid = false;
    } else {
      email.setAttribute("aria-invalid", "false");
    }

    // Validate subject
    if (!subject.value.trim()) {
      document.getElementById("error-subject").textContent = "Subject is required.";
      subject.setAttribute("aria-invalid", "true");
      isValid = false;
    } else {
      subject.setAttribute("aria-invalid", "false");
    }

    // Validate message
    if (!message.value.trim()) {
      document.getElementById("error-message").textContent = "Message is required.";
      message.setAttribute("aria-invalid", "true");
      isValid = false;
    } else if (message.value.trim().length < 10) {
      document.getElementById("error-message").textContent = "Message must be at least 10 characters.";
      message.setAttribute("aria-invalid", "true");
      isValid = false;
    } else {
      message.setAttribute("aria-invalid", "false");
    }

    // Submit if valid
    if (isValid) {
      successMsg.textContent = "✅ Message sent successfully!";
      form.reset();
      
      // Clear aria-invalid attributes
      [name, email, subject, message].forEach(field => {
        field.removeAttribute("aria-invalid");
      });

      // Focus on success message for screen readers
      successMsg.focus();
    } else {
      // Focus on first invalid field
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });
}