document.addEventListener("DOMContentLoaded", () => {
  const rulesDiv = document.getElementById("rules");
  const urlInput = document.getElementById("url");
const emojiSelector = document.getElementById("emojiSelector");
const selectedEmojiSpan = document.getElementById("selectedEmoji");
  const addBtn = document.getElementById("add");

  const bulkBtn = document.getElementById("bulk");
  const bulkEditor = document.getElementById("bulkEditor");
  const jsonArea = document.getElementById("json");
  const saveJsonBtn = document.getElementById("saveJson");
  const cancelJsonBtn = document.getElementById("cancelJson");

  const reloadBtn = document.getElementById("reloadPage");
  const copyBtn = document.getElementById("copyRules");
  const downloadBtn = document.getElementById("downloadRules");

  let rules = [];
  let selectedEmoji = "📘";
  // ----------------------------
  // Emoji Palette
  // ----------------------------
  const emojiList = [
    "✅","📘","📝","🔥","⚡","⭐","💡","🔔","📌","🛠",
    "🎯","🚀","⚙️","💾","📂","📊","🧩","🔒"
  ];

  
  emojiList.forEach(e => {
    const span = document.createElement("span");
    span.textContent = e;
    span.onclick = () => {
      selectedEmoji = e;
      selectedEmojiSpan.textContent = e;
         emojiPicker.classList.toggle("hidden");
    };
    emojiPicker.appendChild(span);
  });



  emojiSelector.onclick = () => {
    console.log("selecor click")
  emojiPicker.classList.toggle("hidden");

  const arrow = emojiSelector.querySelector(".arrow");
  arrow.style.transform = emojiPicker.classList.contains("visible")
    ? "rotate(180deg)"
    : "rotate(0deg)";
};
document.addEventListener("click", (e) => {
  if (
    !emojiPicker.contains(e.target) &&
    !emojiSelector.contains(e.target)
  ) {
    emojiPicker.classList.add("hidden");
  }
});

  // ----------------------------
  // Helper functions
  // ----------------------------
  function loadRules() {
    chrome.storage.local.get({ rules: [] }, ({ rules: stored }) => {
      rules = stored;
      rulesDiv.innerHTML = "";
      rules.forEach((rule, index) => {
        const div = document.createElement("div");
        div.className = "rule";

        div.innerHTML = `
          <span>${rule.emoji}</span>
          <small title="${rule.url}">${rule.url}</small>
          <button data-index="${index}">✖</button>
        `;

        div.querySelector("button").onclick = () => removeRule(index);
        rulesDiv.appendChild(div);
      });
    });
  }

  function addRule() {
    const url = urlInput.value.trim();
    const emoji =selectedEmoji;
    if (!url || !emoji) return;

    rules.push({ url, emoji });
    chrome.storage.local.set({ rules }, loadRules);

    urlInput.value = "";
  }

  function removeRule(index) {
    rules.splice(index, 1);
    chrome.storage.local.set({ rules }, loadRules);
  }

  // ----------------------------
  // Event handlers
  // ----------------------------
  addBtn.onclick = addRule;

  // Bulk JSON editor
  bulkBtn.onclick = () => {
    jsonArea.value = JSON.stringify(rules, null, 2);
    bulkEditor.style.display = "block";
  };

  cancelJsonBtn.onclick = () => {
    bulkEditor.style.display = "none";
  };

  saveJsonBtn.onclick = () => {
    try {
      const parsed = JSON.parse(jsonArea.value);
      if (!Array.isArray(parsed)) throw new Error("Root must be an array");
      for (const r of parsed) {
        if (typeof r.url !== "string" || typeof r.emoji !== "string") {
          throw new Error("Each rule must have url and emoji strings");
        }
      }
      rules = parsed;
      chrome.storage.local.set({ rules }, () => {
        bulkEditor.style.display = "none";
        loadRules();
      });
    } catch (e) {
      alert("Invalid JSON:\n" + e.message);
    }
  };

  // Reload page
  reloadBtn.onclick = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) chrome.tabs.reload(tabs[0].id);
    });
  };

  // Copy rules
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(JSON.stringify(rules, null, 2))
      .then(() => alert("Rules copied to clipboard!"))
      .catch(err => alert("Failed to copy: " + err));
  };

  // Download rules
  downloadBtn.onclick = () => {
    const blob = new Blob([JSON.stringify(rules, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "emoji-favicon-rules.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  loadRules();
});
