/* Public, sample-only projection of the v9 catalogue. */
(async function loadInvestorCatalogue() {
  const status = document.getElementById("demo-count");
  let interacted = false;
  const mark = () => { interacted = true; };
  document.addEventListener("pointerdown", mark, true);
  document.addEventListener("keydown", mark, true);
  document.addEventListener("focusin", mark, true);
  try {
    const response = await fetch("catalog-v9.gz");
    if (!response.ok) throw new Error("Catalogue unavailable");
    const bytes = await response.arrayBuffer();
    const compressed = new Uint8Array(bytes)[0] === 31;
    const body = compressed ? new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")) : bytes;
    const catalogue = await new Response(body).json();
    Object.assign(DB, catalogue);
    if (status) status.textContent = DB.parts.length.toLocaleString("en-IN") + " sample parts · " +
      Object.values(DB.carDB).flat().length + " vehicle models · simulated orders";
    // Avoid replacing a focused select, open combobox, cart or typed search mid-interaction.
    if (!interacted) render();
  } catch {
    if (status) status.textContent = "Starter sample catalogue · refresh to retry the full demo";
  } finally {
    document.removeEventListener("pointerdown", mark, true);
    document.removeEventListener("keydown", mark, true);
    document.removeEventListener("focusin", mark, true);
  }
})();

ACT["vin-decode"] = async function lookupDemoVin() {
  const vin = document.getElementById("vinIn").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const result = document.getElementById("vinRes");
  if (vin.length < 6 || vin.length > 17) {
    result.textContent = "Enter 6–17 characters from the chassis number.";
    return;
  }
  try {
    const response = await fetch("vin-v9.json");
    if (!response.ok) throw new Error("No VIN data");
    const data = await response.json();
    const pattern = data.patterns.find(row => vin.startsWith(row.wmi));
    if (!pattern) { result.textContent = "Unknown manufacturer prefix. Select your car manually."; return; }
    const year = vin.length === 17 ? data.year_codes[vin[9]] : null;
    const candidates = (DB.carDB[pattern.brand] || []).filter(m => !year || (year >= m.y[0] && year <= m.y[1]));
    result.replaceChildren();
    const heading = document.createElement("p");
    heading.textContent = pattern.brand + (year ? " · " + year : "") + " · Beta lookup. Select a possible model to explore sample fitment.";
    result.append(heading);
    for (const model of candidates) {
      const button = document.createElement("button");
      button.type = "button"; button.className = "btn btn-ghost btn-xs"; button.textContent = model.m;
      button.onclick = () => {
        S.veh = {make: pattern.brand, model: model.m, year: year || "", fuel: "", variant: "", plate: ""};
        save(); closeModal(); go("#/search?fit=1");
      };
      result.append(button);
    }
  } catch { result.textContent = "VIN lookup unavailable. Select your car manually."; }
};
const originalRoleAction = ACT["set-role"];
ACT["set-role"] = el => {
  const role = el.dataset.role;
  if (role === "admin" || role === "seller") location.href = "tour/?role=" + (role === "seller" ? "dealer" : "admin");
  else originalRoleAction(el);
};
