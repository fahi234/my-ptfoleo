const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/contact", (req, res) => {
  console.log("Message:", req.body);
  res.json({ success: true });
});

app.listen(5000, () =>
  console.log("Backend running on port 5000")
);

 const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      showStatus("All fields are required ❌", "text-red-400");
      return;
    }

    showStatus("Sending message...", "text-yellow-400");

    try {
      // 🔗 এখানে তোমার real backend API বসাবে
      const response = await fetch("https://example.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) throw new Error("Failed");

      showStatus("Message sent successfully ✅", "text-green-400");
      form.reset();
    } catch (error) {
      showStatus("Something went wrong ❌", "text-red-400");
    }
  });

  function showStatus(message, className) {
    status.textContent = message;
    status.className = `text-sm ${className}`;
    status.classList.remove("hidden");
  }