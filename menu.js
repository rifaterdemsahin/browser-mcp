// Shared menu for every page. Add new pages to this list.
(function () {
  var pages = [
    ["index.html", "🧭 Explainer"],
    ["capabilities.html", "✨ Capabilities"],
    ["waiting.html", "🔌 Connection"],
    ["usecases.html", "💡 Use cases & prompts"],
    ["inuse.html", "👁️ In use"],
    ["process.html", "📋 Real run"],
    ["deepseek.html", "🐋 DeepSeek"],
    ["https://github.com/rifaterdemsahin/browser-mcp", "🐙 GitHub"]
  ];
  var current = location.pathname.split("/").pop() || "index.html";
  var nav = document.createElement("nav");
  nav.className = "menu";
  nav.setAttribute("aria-label", "Main");
  var list = nav.appendChild(document.createElement("ul"));
  pages.forEach(function (page) {
    var link = list.appendChild(document.createElement("li")).appendChild(document.createElement("a"));
    link.href = page[0];
    link.textContent = page[1];
    if (page[0] === current) link.setAttribute("aria-current", "page");
  });
  document.currentScript.replaceWith(nav);
})();
