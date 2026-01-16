// =======================
// CONFIGURATION
// =======================
// const rules = [
//   {
//     "url": "https://dev.azure.com/*/_workitems/*",
//     "emoji": "✅"
//   },
//   {
//     "url": "https://dev.azure.com/*/_sprints/*",
//     "emoji": "✅"
//   },
//   {
//     "url": "https://dev.azure.com/*/_git/*",
//     "emoji": "🌱"
//   },
//   {
//     "url": "https://dev.azure.com/*/_wiki/*",
//     "emoji": "📘"
//   }
// ];
let rules = [];

chrome.storage.local.get({ rules: [] }, result => {
  rules = result.rules;
  applyRule();
});

chrome.storage.onChanged.addListener(changes => {
  if (changes.rules) {
    rules = changes.rules.newValue || [];
    applyRule();
  }
});

// =======================
// HELPERS
// =======================
function wildcardToRegex(pattern) {
  return new RegExp(
    "^" +
      pattern
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*") +
    "$"
  );
}

function emojiToDataUrl(emoji) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;

  const ctx = canvas.getContext("2d");
  ctx.font = "48px Apple Color Emoji, Segoe UI Emoji, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(emoji, 32, 32);

  return canvas.toDataURL("image/png");
}

function setFavicon(emoji) {
  const href = emojiToDataUrl(emoji);

  // Remove ALL existing favicons (ADO adds multiple)
  document
    .querySelectorAll("link[rel*='icon']")
    .forEach(e => e.remove());

  const link = document.createElement("link");
  link.rel = "icon";
  link.href = href;

  document.head.appendChild(link);
}

// =======================
// CORE
// =======================
function applyRule() {

  const url = location.href;
  for (const rule of rules) {
    console.log(rule.url)
    console.log(url)
    if (wildcardToRegex(rule.url).test(url)) {
        console.log("set emoji!")
      setFavicon(rule.emoji);
      return;
    }
  }
}

// =======================
// SPA + FAVICON OVERRIDE DEFENSE
// =======================

// Initial apply
applyRule();
// Re-apply on URL change
let lastUrl = location.href;
setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    applyRule();
  }
}, 300);

// // Re-apply if site tries to replace favicon
// const observer = new MutationObserver(applyRule);
// observer.observe(document.head, { childList: true });