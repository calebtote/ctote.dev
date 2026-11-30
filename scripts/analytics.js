"use strict";

const areaOf = node => {
  const area = node.closest("dialog") || node.closest("section, article, header, footer, dialog");
  return area?.id || area?.getAttribute("aria-label") || area?.tagName.toLowerCase() || "page";
};

document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const purpose = link.dataset.linkPurpose;
  const destination = new URL(link.href);
  destination.search = "";
  gtag("event", "link_click", {
    ...(purpose && { link_purpose: purpose }),
    link_text: purpose === "email" ? "Email Caleb" : link.textContent.replace(/\s+/g, " ").trim().slice(0, 100),
    link_url: purpose === "email" ? "mailto:" : destination.href.slice(0, 100),
    area: areaOf(link)
  });
});

document.querySelectorAll("details").forEach(details => details.addEventListener("toggle", () => {
  gtag("event", "details_toggle", {
    label: details.querySelector("summary").textContent.replace(/[+\s]+$/, "").trim(),
    open: details.open,
    area: areaOf(details)
  });
}));

const seen = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  seen.unobserve(entry.target);
  gtag("event", "section_view", { section: areaOf(entry.target) });
}), { threshold: 0.4 });
document.querySelectorAll("main > section, article.project").forEach(section => seen.observe(section));
