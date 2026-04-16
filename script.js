function sendMessage() {
  let input = document.getElementById("messageInput");
  let message = input.value.trim();

  if (message === "") return;

  addMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    let reply = getBotReply(message);
    addMessage(reply, "bot");
  }, 500);
}

function addMessage(text, type) {
  let chatBox = document.getElementById("chatBox");

  let msgDiv = document.createElement("div");
  msgDiv.classList.add("message", type);
  msgDiv.innerText = text;

  chatBox.appendChild(msgDiv);

  // auto scroll
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("hello")) return "Hi there! 😊";
  if (msg.includes("hi")) return "Hello! 👋";
  if (msg.includes("how are you")) return "I'm working perfectly! 😄";
  if (msg.includes("your name")) return "I'm your chat bot 🤖";
  if (msg.includes("bye")) return "Goodbye! 👋";

  return "Sorry, I didn't understand that 😅";
}

// Enter key support
document.getElementById("messageInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});