function sendMessage() {

  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  const chatBox = document.getElementById("chatBox");

  if (!message) return;

  // User message
  chatBox.innerHTML += `
    <div class="d-flex justify-content-end mb-3">
      <div class="bg-primary text-white rounded-4 p-3 shadow-sm" style="max-width: 75%;">
        <strong>You</strong>
        <p class="mb-0 mt-1">${message}</p>
      </div>
    </div>
  `;

  input.value = "";

  // Typing indicator
  chatBox.innerHTML += `
    <div class="d-flex mb-3" id="typingIndicator">
      <div class="bg-white shadow-sm rounded-4 p-3" style="max-width: 75%;">
        <strong class="text-primary">AI Assistant</strong>
        <p class="mb-0 mt-1">Typing...</p>
      </div>
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;

  fetch("http://localhost:5000/api/chatbot/message", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      message: message
    })

  })

  .then(res => res.json())

  .then(data => {

    const typing = document.getElementById("typingIndicator");
    if (typing) typing.remove();

    chatBox.innerHTML += `
      <div class="d-flex mb-3">
        <div class="bg-white shadow-sm rounded-4 p-3" style="max-width: 75%;">
          <strong class="text-primary">AI Assistant</strong>
          <p class="mb-0 mt-1">${data.reply || "Sorry, I couldn't understand that."}</p>
        </div>
      </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

  })

  .catch(error => {

    console.log(error);

    const typing = document.getElementById("typingIndicator");
    if (typing) typing.remove();

    chatBox.innerHTML += `
      <div class="d-flex mb-3">
        <div class="bg-white shadow-sm rounded-4 p-3" style="max-width: 75%;">
          <strong class="text-primary">AI Assistant</strong>
          <p class="mb-0 mt-1">Chatbot service is currently unavailable.</p>
        </div>
      </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

  });

}