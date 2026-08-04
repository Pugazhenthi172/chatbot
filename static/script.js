function hideWelcome() {
  const welcome = document.getElementById("welcome-screen");
  if (welcome) {
    welcome.style.display = "none";
  }
}

function createMessage(text, sender, isTyping = false) {
  const row = document.createElement("div");
  row.className = `message-row ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  if (isTyping) bubble.classList.add("typing");
  bubble.textContent = text;

  row.appendChild(bubble);
  return row;
}

function quickMessage(text) {
  document.getElementById("user-input").value = text;
  sendMessage();
}

function startNewChat() {
  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML = `
    <div class="welcome-screen" id="welcome-screen">
      <div class="welcome-icon">🤖</div>
      <h2>Hello, I’m PyBot</h2>
      <p>Your AI-style chatbot assistant built with HTML, CSS, JS, and Python Flask.</p>
      <div class="welcome-grid">
        <button onclick="quickMessage('hello')">Say Hello</button>
        <button onclick="quickMessage('what can you do')">What can you do?</button>
        <button onclick="quickMessage('tell me a joke')">Tell me a joke</button>
        <button onclick="quickMessage('what is html')">What is HTML?</button>
      </div>
    </div>
  `;
}

async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const userText = input.value.trim();

  if (!userText) return;

  hideWelcome();

  chatBox.appendChild(createMessage(userText, "user"));
  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  const typingMessage = createMessage("PyBot is typing...", "bot", true);
  typingMessage.id = "typing-message";
  chatBox.appendChild(typingMessage);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await fetch("/get", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: userText })
    });

    const data = await response.json();

    setTimeout(() => {
      const typing = document.getElementById("typing-message");
      if (typing) typing.remove();

      chatBox.appendChild(createMessage(data.reply, "bot"));
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 600);

  } catch (error) {
    const typing = document.getElementById("typing-message");
    if (typing) typing.remove();

    chatBox.appendChild(createMessage("Server error. Please try again.", "bot"));
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

document.getElementById("user-input").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});