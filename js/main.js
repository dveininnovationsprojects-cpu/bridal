
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNav();
  initChatbot();
  initContactForm();
});

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggle = document.createElement("button");
  toggle.className = "chatbot-toggle";
  toggle.textContent = "💬";
  root.appendChild(toggle);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>BridalGlow Assistant</span>
      <small style="font-size:0.7rem;">Looks · Packages · Mehndi</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Ask: bridal look, mehndi, packages, academy..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + type;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Hi gorgeous! I’m the BridalGlow Assistant. Ask me about bridal looks, mehndi styles, packages or academy batches on this site.",
    "bot"
  );

  toggle.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("bridal") || t.includes("wedding") || t.includes("reception")) {
    addMessage(
      "For bridal looks, check the ‘Bridal Looks’ page for sample muhurtham, reception and engagement styles. You can then use the Contact page to share your dates in a real setup.",
      "bot"
    );
  } else if (t.includes("mehndi") || t.includes("henna")) {
    addMessage(
      "For mehndi, BridalGlow offers bridal full-hand, feet designs and guest cones. Visit the ‘Mehndi Art’ page to see options and gallery.",
      "bot"
    );
  } else if (t.includes("package") || t.includes("pricing") || t.includes("budget")) {
    addMessage(
      "Start with Essential, Signature or Destination packages on the ‘Packages’ page. In a live site, you’d see exact pricing or a rate card link there.",
      "bot"
    );
  } else if (t.includes("academy") || t.includes("course") || t.includes("training")) {
    addMessage(
      "Interested in learning? The ‘Academy’ page shows Pro Bridal Artist, Hairstyling Lab and Self-Grooming courses.",
      "bot"
    );
  } else if (t.includes("book") || t.includes("date") || t.includes("available")) {
    addMessage(
      "To check availability in a real deployment, you’d fill out the Contact form with city, functions and dates. This demo just shows a confirmation alert.",
      "bot"
    );
  } else {
    addMessage(
      "This front-end demo can’t confirm live bookings, but you can browse all the pages — Bridal Looks, Mehndi, Packages, Gallery and Academy — to see how a full bridal brand site can flow.",
      "bot"
    );
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been recorded for this demo site. In production, this would reach the BridalGlow team via email or WhatsApp.");
    form.reset();
  });
}
