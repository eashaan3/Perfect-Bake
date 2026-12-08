// Prices as listed on magicpin, checked 8 Dec 2026. Confirm with the owner and edit here.
const CAKES = {
  pineapple:   { name: "Pineapple",           price: 525, sponge: "#F6D58A", cream: "#FFF6E0", top: "#F4C443", dot: "#E39B12" },
  butterscotch:{ name: "Choco Butter Scotch", price: 537, sponge: "#7A4326", cream: "#F2C879", top: "#C98A34", dot: "#5A2C16" },
  cassata:     { name: "Cassata",             price: 562, sponge: "#F3D9A0", cream: "#F4B6C2", top: "#CFE0B4", dot: "#A90F3A" },
  blackforest: { name: "German Black Forest", price: 585, sponge: "#43190F", cream: "#FFF9F4", top: "#FFF9F4", dot: "#A90F3A" },
  chocochip:   { name: "Chocochip",           price: 586, sponge: "#9A603A", cream: "#F7E7D0", top: "#6B3620", dot: "#2B0F08" }
};

function slice(c) {
  let layers = "";
  for (let i = 0; i < 3; i++) {
    const y = 84 + i * 38;
    layers += `<rect x="45" y="${y}" width="230" height="26" fill="${c.sponge}"/><rect x="45" y="${y + 26}" width="230" height="12" fill="${c.cream}"/>`;
  }
  const dots = [75, 120, 165, 210, 250].map(x => `<circle cx="${x}" cy="62" r="11" fill="${c.dot}"/>`).join("");
  return `<svg viewBox="0 0 320 220" role="img" aria-label="Drawing of a ${c.name} cake">
    <ellipse cx="160" cy="202" rx="150" ry="12" fill="#35170F" opacity=".15"/>${dots}
    ${layers}<rect x="45" y="68" width="230" height="22" rx="6" fill="${c.top}"/>
    ${[60, 98, 150, 196, 244].map((x, i) => `<rect x="${x}" y="80" width="16" height="${22 + (i % 2) * 12}" rx="8" fill="${c.top}"/>`).join("")}
    <rect x="25" y="196" width="270" height="6" rx="3" fill="#35170F"/></svg>`;
}

document.querySelectorAll("[data-cake]").forEach(el => el.innerHTML = slice(CAKES[el.dataset.cake]));

const picks = document.querySelector(".picks");
if (picks) {
  const show = key => {
    const c = CAKES[key], art = document.getElementById("art");
    art.innerHTML = slice(c);
    art.classList.remove("drop"); void art.offsetWidth; art.classList.add("drop");
    document.getElementById("cake-name").textContent = c.name + " cake";
    document.getElementById("cake-price").textContent = "₹" + c.price;
    document.getElementById("cake-order").href = "contact.html?cake=" + key + "#enquire";
    picks.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.key === key));
  };
  picks.addEventListener("click", e => e.target.dataset.key && show(e.target.dataset.key));
  show("blackforest");
}

// Shop hours: 10 am to 10 pm, India time, whatever the visitor's own time zone is.
const status = document.querySelector(".status");
if (status) {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  const open = hour >= 10 && hour < 22;
  status.textContent = open ? "Open now, until 10 pm" : "Closed now, opens at 10 am";
  status.classList.add(open ? "open" : "shut");
}

const form = document.getElementById("enquiry");
if (form) {
  const wanted = new URLSearchParams(location.search).get("cake");
  if (CAKES[wanted]) form.cake.value = CAKES[wanted].name + " cake";
  const d = new Date(), pad = n => String(n).padStart(2, "0");
  form.date.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form);
    let msg = `Hello Perfect Bake, I am ${f.get("name").trim()}. I would like to ask about a ${f.get("cake")} for ${f.get("date").split("-").reverse().join("/")}.`;
    if (f.get("message").trim()) msg += ` Message on cake / notes: ${f.get("message").trim()}`;
    document.getElementById("msg").textContent = msg;
    const box = document.getElementById("result");
    box.hidden = false;
    box.scrollIntoView({ block: "nearest" });
  });
  document.getElementById("copy").addEventListener("click", async e => {
    try { await navigator.clipboard.writeText(document.getElementById("msg").textContent); e.target.textContent = "Copied"; }
    catch { e.target.textContent = "Select the text above to copy"; }
  });
}
