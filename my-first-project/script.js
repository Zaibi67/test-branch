const form = document.querySelector("#login-form");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email").value;
  message.textContent = `Demo only: sign-in form submitted for ${email}.`;
});
