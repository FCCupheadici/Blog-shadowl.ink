{
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* --- Thème : Auto / Sombre / Clair --- */
  const sel = document.getElementById("theme-select");
  if (sel) {
    sel.value = store.get("theme") || "auto";
    sel.addEventListener("change", () => {
      const v = sel.value;
      store.set("theme", v);
      if (v === "auto") delete root.dataset.theme; else root.dataset.theme = v;
    });
  }

  /* --- Menu de gauche sur mobile --- */
  const side = document.getElementById("sidebar");
  const scrim = document.getElementById("scrim");
  const menuBtn = document.getElementById("menu-btn");
  const setMenu = open => {
    side.classList.toggle("open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
  };
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(!side.classList.contains("open")));
    scrim.addEventListener("click", () => setMenu(false));
  }

  /* --- Recherche (Pagefind), chargée à la première ouverture --- */
  const dlg = document.getElementById("search");
  let loaded = false;
  const openSearch = () => {
    if (!dlg.open) dlg.showModal();
    if (loaded) { const i = dlg.querySelector("input"); if (i) i.focus(); return; }
    loaded = true;
    const base = dlg.dataset.base;
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = base + "pagefind-ui.css";
    document.head.appendChild(css);
    const s = document.createElement("script");
    s.src = base + "pagefind-ui.js";
    s.onload = () => {
      new PagefindUI({ element: "#search-ui", showSubResults: true, showImages: false, autofocus: true });
    };
    s.onerror = () => { document.getElementById("search-note").hidden = false; };
    document.head.appendChild(s);
  };
  document.getElementById("search-btn").addEventListener("click", openSearch);
  document.getElementById("search-close").addEventListener("click", () => dlg.close());
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    if (e.key === "Escape" && side && side.classList.contains("open")) setMenu(false);
  });

  /* --- Sommaire : surligne la section en cours de lecture --- */
  const links = [...document.querySelectorAll(".toc a")];
  if (links.length && "IntersectionObserver" in window) {
    const byId = new Map(links.map(a => [decodeURIComponent(a.hash.slice(1)), a]));
    const heads = [...document.querySelectorAll(".prose h2[id], .prose h3[id]")].filter(h => byId.has(h.id));
    const tocObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(a => a.classList.remove("on"));
          byId.get(en.target.id).classList.add("on");
        }
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    heads.forEach(h => tocObs.observe(h));
  }
}
