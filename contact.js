// The email address is not in the HTML, so bots that read pages without
// running them do not find it: the page carries it reversed and in
// base64. Here it becomes visible text that copies itself on click.
(() => {
  for (const button of document.querySelectorAll("button[data-mail]")) {
    const address = [...atob(button.dataset.mail)].reverse().join("");
    const text = document.createElement("span");
    text.textContent = address;
    const status = document.createElement("span");
    status.className = "email-copy-status";
    status.setAttribute("aria-live", "polite");
    button.append(text, status);
    button.removeAttribute("data-mail");
    button.hidden = false;

    let timer;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address);
      } catch {
        // No clipboard access: select the address so Ctrl+C copies it.
        getSelection().selectAllChildren(text);
        return;
      }
      status.textContent = button.dataset.copied;
      button.dataset.state = "copied";
      clearTimeout(timer);
      timer = setTimeout(() => {
        delete button.dataset.state;
        status.textContent = "";
      }, 1600);
    });
  }
})();
