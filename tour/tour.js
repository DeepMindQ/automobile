(async function () {
  const role = new URLSearchParams(location.search).get("role") === "dealer" ? "dealer" : "admin";
  document.getElementById("theme").href = role + ".css";
  const roleTitle = role === "dealer" ? "Dealer" : "Admin";
  const select = document.getElementById("screens");
  try {
    const res = await fetch(role + ".json");
    if (!res.ok) throw new Error();
    const screens = await res.json();
    for (const [key, [title]] of Object.entries(screens)) select.add(new Option(title, key));
    function show() {
      const key = Object.hasOwn(screens, location.hash.slice(1)) ? location.hash.slice(1) : "dash";
      select.value = key;
      const [title, html] = screens[key];
      document.getElementById("title").textContent = roleTitle + " · " + title;
      document.getElementById("snapshot").innerHTML = html;
    }
    select.onchange = () => { location.hash = select.value; };
    window.addEventListener("hashchange", show); show();
  } catch { document.getElementById("message").textContent = "Unable to load this walkthrough. Refresh to retry."; }
})();
