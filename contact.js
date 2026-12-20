// The email address is not in the HTML, so bots that read pages without
// running them do not find it: the link carries it reversed and in
// base64, and gets its mailto: and becomes visible only here.
(() => {
  for (const link of document.querySelectorAll("a[data-mail]")) {
    const address = [...atob(link.dataset.mail)].reverse().join("");
    link.href = `mailto:${address}`;
    link.title = address;
    link.removeAttribute("data-mail");
    link.hidden = false;
  }
})();
