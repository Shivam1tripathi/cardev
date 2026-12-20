// Restore the saved theme before the page is painted. CSS follows the system by default.
try {
  const saved = localStorage.getItem("st-profile-theme");
  if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;
} catch { /* Storage can be unavailable for local files. */ }

document.addEventListener("DOMContentLoaded", () => {
  // Leave optional fields empty to hide the corresponding actions.
  const profile = {
    email: "shivamtripathi504@gmail.com",
    photo: "illustration", // Use a local image path, or "" for initials.
    github: "https://github.com/Shivam1tripathi",
    linkedin: "https://www.linkedin.com/in/shivam-tripathi12/",
    portfolio: "https://shivamportfolio-zeta.vercel.app/",
    resume: document.querySelector("#pdf")?.content.textContent.replace(/\s/g, "") || ""
  };

  const root = document.documentElement;
  const theme = document.querySelector(".theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
    theme.setAttribute("aria-pressed", String(dark));
    theme.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  syncTheme();
  theme.hidden = false;
  system.addEventListener("change", syncTheme);
  theme.addEventListener("click", () => {
    root.dataset.theme = theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    syncTheme();
    try {
      localStorage.setItem("st-profile-theme", root.dataset.theme);
    } catch { /* Keep the selection for this page even if saving fails. */ }
  });

  const portrait = document.querySelector("#portrait");
  if (profile.photo !== "illustration") {
    portrait.setAttribute("hidden", "");
    if (profile.photo) {
      const photo = new Image();
      photo.alt = document.querySelector("#name").textContent;
      photo.addEventListener("load", () => portrait.replaceWith(photo));
      photo.src = profile.photo;
    }
  }
  const social = document.querySelector(".social");
  for (const [id, label] of Object.entries({github:"GitHub", linkedin:"LinkedIn", portfolio:"Portfolio"})) {
    let url;
    try { url = new URL(profile[id]); } catch { continue; }
    if (url.protocol !== "https:" || url.username || url.password) continue;
    const link = document.getElementById(id);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = label + " – opens in a new tab";
    link.setAttribute("aria-label", link.title);
    link.hidden = social.hidden = false;
  }

  const actions = document.querySelector(".actions");
  const resume = document.querySelector("#resume");
  if (profile.resume.startsWith("JVBERi0")) {
    resume.href = "data:application/pdf;base64," + profile.resume;
    resume.hidden = actions.hidden = false;
  }

  const email = profile.email.trim();
  if (!/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(email)) return;
  const contact = document.querySelector("#contact");
  const copy = document.querySelector("#copy");
  const caption = copy.querySelector("span");
  const feedback = document.querySelector(".feedback");
  const manual = document.querySelector(".manual");
  const address = document.querySelector("#address");
  contact.href = "mailto:" + email;
  contact.title = email;
  address.value = email;
  contact.hidden = copy.hidden = actions.hidden = false;

  let copying = false;
  let reset;
  function closeManual() {
    manual.hidden = true;
    copy.focus();
  }
  manual.querySelector("button").addEventListener("click", closeManual);
  manual.addEventListener("keydown", event => {
    if (event.key === "Escape") closeManual();
  });
  copy.addEventListener("click", async () => {
    if (copying) return;
    copying = true;
    clearTimeout(reset);
    manual.hidden = true;
    feedback.textContent = "";
    caption.textContent = "Copy email";
    delete copy.dataset.copied;
    try {
      await navigator.clipboard.writeText(email);
      caption.textContent = "Copied!";
      copy.dataset.copied = "";
      feedback.textContent = "Email copied · " + email;
      reset = setTimeout(() => {
        feedback.textContent = "";
        caption.textContent = "Copy email";
        delete copy.dataset.copied;
      }, 2600);
    } catch {
      manual.hidden = false;
      address.focus();
      address.select();
    } finally {
      copying = false;
    }
  });
});
