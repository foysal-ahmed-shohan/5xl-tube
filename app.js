(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const VIDEOS = window.VIDEOS || [];
  const CHANNELS = window.CHANNELS || {};
  const CATEGORIES = window.CATEGORIES || ["All"];
  const COMMENTS = window.COMMENTS || [];

  const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const chOf = (v) => CHANNELS[v.channelId] || { name: v.channelId, subs: "", grad: ["#555", "#222"] };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const grad = (g) => `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
  const avatar = (name, g, cls = "") =>
    `<span class="avatar ${cls}" style="background:${grad(g)}">${esc((name || "?")[0].toUpperCase())}</span>`;

  let activeCat = "All";

  // ---------- Sidebar ----------
  function renderSidebar() {
    const main = [["🏠", "Home", "#/"], ["▶️", "Shorts", "#/"], ["📺", "Subscriptions", "#/"]];
    const you = [["🕒", "History", "#/"], ["🎬", "Your videos", "#/"], ["⏰", "Watch later", "#/"], ["👍", "Liked videos", "#/"]];
    const subs = Object.entries(CHANNELS).slice(0, 7).map(([id, c]) =>
      `<a class="side__item" href="#/channel/${id}">${avatar(c.name, c.grad)}<span>${esc(c.name)}</span></a>`).join("");
    $("#sideNav").innerHTML = `
      <div class="side__sec">${main.map((i) => item(i)).join("")}</div>
      <div class="side__sec"><div class="side__title">You ›</div>${you.map((i) => item(i)).join("")}</div>
      <div class="side__sec"><div class="side__title">Subscriptions</div>${subs}</div>
      <div class="side__sec"><div class="side__title" style="font-size:.78rem">© 2026 5xL Tube · Demo</div></div>`;
    function item([ic, label, href]) {
      return `<a class="side__item" href="${href}"><span class="ic">${ic}</span><span>${esc(label)}</span></a>`;
    }
  }

  // ---------- Cards ----------
  function videoCard(v) {
    const c = chOf(v);
    return `<div class="vcard" onclick="location.hash='#/watch/${v.id}'">
      <div class="vthumb"><img loading="lazy" src="${thumb(v.id)}" alt="" onerror="this.style.display='none'"><span class="dur">${v.dur}</span></div>
      <div class="vmeta">
        <a href="#/channel/${v.channelId}" onclick="event.stopPropagation()">${avatar(c.name, c.grad)}</a>
        <div>
          <div class="vtitle">${esc(v.title)}</div>
          <div class="vsub"><a class="ch" href="#/channel/${v.channelId}" onclick="event.stopPropagation()">${esc(c.name)}</a></div>
          <div class="vsub">${v.views} views • ${v.age}</div>
        </div>
      </div>
    </div>`;
  }

  // ---------- Home ----------
  function renderHome(filterCat) {
    activeCat = filterCat || activeCat || "All";
    const list = activeCat === "All" ? VIDEOS : VIDEOS.filter((v) => v.cats.includes(activeCat));
    $("#view").innerHTML = `
      <div class="chips">${CATEGORIES.map((c) => `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="grid">${list.map(videoCard).join("") || emptyHTML("No videos in this category.")}</div>`;
    document.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => renderHome(b.dataset.cat)));
  }

  // ---------- Search ----------
  function renderSearch(q) {
    const query = decodeURIComponent(q || "").toLowerCase();
    const list = VIDEOS.filter((v) => v.title.toLowerCase().includes(query) || chOf(v).name.toLowerCase().includes(query));
    $("#view").innerHTML = `
      <h2 style="margin-bottom:16px;font-size:1.1rem">Results for “${esc(decodeURIComponent(q || ""))}”</h2>
      <div class="grid">${list.map(videoCard).join("") || emptyHTML("No results found.")}</div>`;
  }

  // ---------- Watch ----------
  function renderWatch(id) {
    const v = VIDEOS.find((x) => x.id === id);
    if (!v) return renderNotFound();
    const c = chOf(v);
    const subbed = false;
    const upnext = VIDEOS.filter((x) => x.id !== id);
    $("#view").innerHTML = `
      <div class="watch">
        <div class="watch__main">
          <div class="player">
            <iframe src="https://www.youtube.com/embed/${v.id}?rel=0" title="${esc(v.title)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <h1 class="wtitle">${esc(v.title)}</h1>
          <div class="wbar">
            <div class="chrow">
              <a href="#/channel/${v.channelId}">${avatar(c.name, c.grad)}</a>
              <div>
                <a href="#/channel/${v.channelId}"><div class="chname">${esc(c.name)}</div></a>
                <div class="chsubs">${c.subs} subscribers</div>
              </div>
              <button class="subbtn" id="subBtn">Subscribe</button>
            </div>
            <div class="actions">
              <span class="pill split"><span id="likeBtn">👍 ${v.likes}</span><span id="dislikeBtn">👎</span></span>
              <button class="pill">↗ Share</button>
              <button class="pill">⤓ Download</button>
              <button class="pill">⋯</button>
            </div>
          </div>
          <div class="desc">
            <div class="stat">${v.views} views • ${v.age}</div>
            <div>${esc(v.desc)}</div>
          </div>
          <div class="cmts">
            <div class="cmts__h">${COMMENTS.length} Comments</div>
            <div class="addcmt">${avatar("You", ["#f43f5e", "#7c3aed"])}<input id="cmtInput" placeholder="Add a comment…"></div>
            <div id="cmtList">${COMMENTS.map(commentHTML).join("")}</div>
          </div>
        </div>
        <div class="watch__side">
          <div class="upnext">${upnext.map(upHTML).join("")}</div>
        </div>
      </div>`;
    try { window.scrollTo(0, 0); } catch (_) {}

    const subBtn = $("#subBtn");
    subBtn.addEventListener("click", () => {
      const on = subBtn.classList.toggle("on");
      subBtn.textContent = on ? "Subscribed ✓" : "Subscribe";
    });
    const input = $("#cmtInput");
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        const html = commentHTML({ user: "You", age: "just now", text: input.value.trim(), likes: "0", grad: ["#f43f5e", "#7c3aed"] });
        $("#cmtList").insertAdjacentHTML("afterbegin", html);
        input.value = "";
      }
    });
  }
  function commentHTML(cm) {
    return `<div class="cmt">${avatar(cm.user, cm.grad)}<div>
      <div class="cmt__head">${esc(cm.user)}<span>${esc(cm.age)}</span></div>
      <div class="cmt__text">${esc(cm.text)}</div>
      <div class="cmt__likes">👍 ${cm.likes}　👎　Reply</div>
    </div></div>`;
  }
  function upHTML(v) {
    const c = chOf(v);
    return `<div class="up" onclick="location.hash='#/watch/${v.id}'">
      <div class="up__thumb"><img loading="lazy" src="${thumb(v.id)}" alt="" onerror="this.style.display='none'"><span class="dur">${v.dur}</span></div>
      <div><div class="up__title">${esc(v.title)}</div>
        <div class="up__sub">${esc(c.name)}</div>
        <div class="up__sub">${v.views} views • ${v.age}</div></div>
    </div>`;
  }

  // ---------- Channel ----------
  function renderChannel(chId) {
    const c = CHANNELS[chId];
    if (!c) return renderNotFound();
    const list = VIDEOS.filter((v) => v.channelId === chId);
    $("#view").innerHTML = `
      <div class="chan__banner" style="background:${grad(c.banner || c.grad)}"></div>
      <div class="chan__head">
        ${avatar(c.name, c.grad)}
        <div>
          <div class="chan__name">${esc(c.name)}</div>
          <div class="chan__meta">@${esc(chId)} • ${c.subs} subscribers • ${list.length} videos</div>
          <div class="chan__meta">Welcome to the official ${esc(c.name)} channel on 5xL Tube.</div>
        </div>
        <button class="subbtn" id="subBtn2" style="margin-left:auto">Subscribe</button>
      </div>
      <div class="chan__tabs"><span class="active">Videos</span><span>Shorts</span><span>Playlists</span><span>About</span></div>
      <div class="grid">${list.map(videoCard).join("") || emptyHTML("No videos yet.")}</div>`;
    try { window.scrollTo(0, 0); } catch (_) {}
    const b = $("#subBtn2");
    b.addEventListener("click", () => { const on = b.classList.toggle("on"); b.textContent = on ? "Subscribed ✓" : "Subscribe"; });
  }

  function emptyHTML(msg) { return `<div class="empty" style="grid-column:1/-1"><div class="big">📭</div>${esc(msg)}</div>`; }
  function renderNotFound() {
    $("#view").innerHTML = `<div class="empty"><div class="big">🔍</div><p>This page isn't available.</p>
      <a class="back" href="#/">← Back to home</a></div>`;
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.replace(/^#/, "") || "/";
    const parts = h.split("/").filter(Boolean); // e.g. ["watch","ID"]
    setActiveSide(h);
    if (parts[0] === "watch" && parts[1]) return renderWatch(parts[1]);
    if (parts[0] === "channel" && parts[1]) return renderChannel(parts[1]);
    if (parts[0] === "search" && parts[1]) return renderSearch(parts[1]);
    return renderHome(activeCat);
  }
  function setActiveSide(h) {
    document.querySelectorAll(".side__item").forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + h || (h === "/" && a.getAttribute("href") === "#/")));
  }

  // ---------- Chrome (header/sidebar) ----------
  function wireChrome() {
    $("#menuBtn").addEventListener("click", () => {
      document.body.classList.toggle(window.innerWidth > 1100 ? "rail-hidden" : "drawer-open");
    });
    $("#scrim").addEventListener("click", () => document.body.classList.remove("drawer-open"));
    $("#sideNav").addEventListener("click", (e) => { if (e.target.closest("a")) document.body.classList.remove("drawer-open"); });
    $("#searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#searchInput").value.trim();
      location.hash = q ? `#/search/${encodeURIComponent(q)}` : "#/";
    });
  }

  function init() {
    renderSidebar();
    wireChrome();
    window.addEventListener("hashchange", route);
    route();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
