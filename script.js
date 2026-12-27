const form = document.getElementById("contactForm");
const statusBox = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");
document.getElementById("year").textContent = new Date().getFullYear();

// Public business contact number; WhatsApp opens with a ready-to-send message.
const WHATSAPP_NUMBER = "919799126830";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusBox.textContent = "Sending your enquiry...";
  submitBtn.disabled = true;

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    classChoice: document.getElementById("classChoice").value,
    message: document.getElementById("message").value.trim()
  };

  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to send enquiry.");

    statusBox.textContent = "Email enquiry sent! Opening WhatsApp so you can send a copy there.";
    const whatsappText = [
      "New Yoga Class Enquiry",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Class: ${data.classChoice}`,
      `Message: ${data.message || "Not provided"}`
    ].join("\\n");
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    form.reset();
  } catch (error) {
    statusBox.textContent = error.message + " You can still contact us on WhatsApp.";
    const text = `Yoga enquiry from ${data.name}, ${data.email}, ${data.classChoice}. ${data.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  } finally {
    submitBtn.disabled = false;
  }
});
