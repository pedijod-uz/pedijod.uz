document.getElementById("feedbackForm").addEventListener("submit", async function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("status");
  
    if (!name || !email || !message) {
      status.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
      status.style.color = "red";
      return;
    }
  
    // 👉 Заменить на свои данные!
    const BOT_TOKEN = "8597632614:AAGTUel-JE9hWpTb-R_xNsdf72tvXFO0Dvc";
    const CHAT_ID = "7253701685";
  
    const text = 
  `📩 Yangi xabar!
  👤 Ism: ${name}
  📧 Email: ${email}
  💬 Xabar: ${message}`;
  
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text
        })
      });
  
      if (response.ok) {
        status.textContent = "Xabar yuborildi!";
        status.style.color = "green";
        document.getElementById("feedbackForm").reset();
      } else {
        status.textContent = "Xatolik yuz berdi!";
        status.style.color = "red";
      }
    } catch (error) {
      status.textContent = "Internet bilan bog'liq muammo!";
      status.style.color = "red";
    }
  });
  