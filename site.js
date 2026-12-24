{
  // Every "message us" button on the site opens an email to this address.
  const CONTACT_EMAIL = "achc.nonprofit@gmail.com";
  for (const a of document.querySelectorAll("[data-contact]"))
    a.href = "mailto:" + CONTACT_EMAIL + "?subject=ACHC";

  for (const b of document.querySelectorAll("[data-copy]"))
    b.addEventListener("click", async () => {
      const p = b.previousElementSibling;
      try {
        await navigator.clipboard.writeText(p.textContent);
        b.textContent = "Copied";
      } catch {
        getSelection().selectAllChildren(p);
        b.textContent = "Selected";
      }
      setTimeout(() => (b.textContent = "Copy"), 2000);
    });

  if (matchMedia("(prefers-reduced-motion:reduce)").matches)
    for (const v of document.querySelectorAll("video")) { v.removeAttribute("autoplay"); v.pause(); }
}
