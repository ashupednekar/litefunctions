/* Litefunctions portal — shell interactions, command palette, small UI helpers. */
(function () {
  "use strict";

  const navItems = [
    { group: "Build", label: "Functions", href: "/functions/", icon: "code", keys: "g f" },
    { group: "Build", label: "Plan", href: "/agent/", icon: "sparkles" },
    { group: "Data", label: "Objects", href: "/data/", icon: "box" },
    { group: "Data", label: "Tables", href: "/data-model/", icon: "table" },
    { group: "Data", label: "Queries", href: "/queries/", icon: "braces" },
    { group: "Project", label: "Dependencies", href: "/dependencies/", icon: "package" },
    { group: "Project", label: "Configs & Secrets", href: "/configuration/", icon: "key" },
    { group: "Project", label: "Team & Access", href: "/access/", icon: "users" }
  ];

  const iconPaths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    code: '<path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    box: '<path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    table: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
  };

  window.zIcon = function (name, cls) {
    const p = iconPaths[name] || iconPaths.grid;
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  };

  // ---------- toasts ----------
  window.toast = function (msg, type) {
    type = type || "info";
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }
    const icons = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 13 4 4L19 7"/></svg>',
      error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>'
    };
    const t = document.createElement("div");
    t.className = "z-toast " + type;
    t.innerHTML = (icons[type] || icons.info) + "<span></span>";
    t.querySelector("span").textContent = msg;
    const close = () => { t.classList.add("out"); setTimeout(() => t.remove(), 200); };
    t.addEventListener("click", close);
    container.appendChild(t);
    setTimeout(close, 3800);
  };

  // ---------- sidebar / user menu ----------
  function applySidebarState(collapsed) {
    const app = document.querySelector(".z-app");
    if (app) app.classList.toggle("sidebar-collapsed", collapsed);
    const btn = document.querySelector("[data-sidebar-collapse]");
    if (btn) {
      const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
      btn.title = label;
      btn.setAttribute("aria-label", label);
    }
  }

  try {
    applySidebarState(localStorage.getItem("lws_sidebar_collapsed") === "1");
  } catch (err) { /* storage unavailable */ }

  document.addEventListener("click", function (e) {
    const toggle = e.target.closest("[data-sidebar-toggle]");
    if (toggle) {
      const sidebar = document.querySelector(".z-sidebar");
      if (sidebar) sidebar.classList.toggle("open");
    }
    const collapse = e.target.closest("[data-sidebar-collapse]");
    if (collapse) {
      const app = document.querySelector(".z-app");
      const next = !(app && app.classList.contains("sidebar-collapsed"));
      applySidebarState(next);
      try { localStorage.setItem("lws_sidebar_collapsed", next ? "1" : "0"); } catch (err) { /* ignore */ }
      return;
    }
    const userBtn = e.target.closest("[data-user-menu-btn]");
    const userMenu = document.getElementById("user-menu");
    if (userBtn && userMenu) {
      userMenu.classList.toggle("open");
      e.stopPropagation();
      return;
    }
    if (userMenu && !e.target.closest("#user-menu")) userMenu.classList.remove("open");

    const auditToggle = e.target.closest("[data-audit-toggle]");
    if (auditToggle) {
      document.getElementById("audit-popover")?.classList.toggle("open");
      return;
    }
    if (e.target.closest("[data-audit-close]")) {
      document.getElementById("audit-popover")?.classList.remove("open");
      return;
    }
    const auditPopover = document.getElementById("audit-popover");
    if (auditPopover && auditPopover.classList.contains("open") && !e.target.closest("#audit-popover")) {
      auditPopover.classList.remove("open");
    }
  });

  // Modal closes must run in the capture phase: modal content stops click
  // propagation so the bubble-phase document handler never sees these clicks.
  document.addEventListener("click", function (e) {
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const backdrop = closeBtn.closest(".z-modal-backdrop");
      if (backdrop) window.zCloseModal(backdrop.id);
      return;
    }
    if (e.target.classList && e.target.classList.contains("z-modal-backdrop")) {
      window.zCloseModal(e.target.id);
    }
  }, true);

  function modalFocusables(el) {
    return Array.from(el.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(node => node.getClientRects().length > 0);
  }

  window.zOpenModal = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.__restoreFocus = document.activeElement;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    const title = el.querySelector(".z-modal-title");
    if (title) {
      if (!title.id) title.id = id + "-title";
      el.setAttribute("aria-labelledby", title.id);
    }
    el.classList.add("open");
    const preferred = el.querySelector(".z-modal-body input:not([disabled]), .z-modal-body select:not([disabled]), .z-modal-body textarea:not([disabled])");
    setTimeout(() => (preferred || modalFocusables(el)[0] || el).focus(), 30);
  };
  window.zCloseModal = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    if (el.__restoreFocus && typeof el.__restoreFocus.focus === "function") {
      el.__restoreFocus.focus();
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    const open = document.querySelector(".z-modal-backdrop.open");
    if (!open) return;
    const nodes = modalFocusables(open);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (!open.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  window.openAuditPopover = function () {
    document.getElementById("audit-popover")?.classList.add("open");
  };
  window.closeAuditPopover = function () {
    document.getElementById("audit-popover")?.classList.remove("open");
  };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAuditPopover();
  });

  // ---------- tabs ----------
  document.addEventListener("click", function (e) {
    const tab = e.target.closest("[data-tab]");
    if (!tab) return;
    const group = tab.closest("[data-tab-group]");
    if (!group) return;
    group.querySelectorAll("[data-tab]").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.getAttribute("data-tab");
    const scope = group.parentElement || group;
    scope.querySelectorAll("[data-tab-panel]").forEach(p => {
      p.style.display = p.getAttribute("data-tab-panel") === target ? "" : "none";
    });
  });

  // toggles
  document.addEventListener("click", function (e) {
    const t = e.target.closest(".z-toggle");
    if (t) t.classList.toggle("on");
  });

  // copy data-copy
  document.addEventListener("click", function (e) {
    const c = e.target.closest("[data-copy]");
    if (!c) return;
    const text = c.getAttribute("data-copy");
    navigator.clipboard.writeText(text).then(() => toast("Copied to clipboard", "success")).catch(() => toast("Copy failed", "error"));
  });

  // ---------- project switcher ----------
  window.openProjectSwitcher = async function () {
    const modal = document.getElementById("project-switcher-modal");
    if (!modal) return;
    if (window.zOpenModal) window.zOpenModal("project-switcher-modal");
    else modal.classList.add("open");
    const list = document.getElementById("project-switcher-list");
    if (list) list.innerHTML = '<div class="z-help" style="padding:8px">Loading projects…</div>';
    try {
      const res = await fetch("/api/projects/", { headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => []);
      if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
      const projects = Array.isArray(data) ? data : (data.projects || []);
      const current = (document.cookie.match(/(?:^|;\s*)lws_project=([^;]+)/) || [])[1] || "";
      if (!list) return;
      if (!projects.length) {
        list.innerHTML = '<div class="z-help" style="padding:8px">No projects yet. Create one below.</div>';
        return;
      }
      list.innerHTML = "";
      projects.forEach(function (project) {
        const id = project.id || project.ID || "";
        const row = document.createElement("button");
        row.type = "button";
        row.className = "z-list-item";
        row.style.cssText = "width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid var(--border);color:inherit;cursor:pointer";
        const main = document.createElement("span");
        main.className = "z-list-main";
        const title = document.createElement("span");
        title.className = "z-list-title";
        title.textContent = project.name || project.Name || "project";
        const sub = document.createElement("span");
        sub.className = "z-list-sub";
        sub.textContent = (project.role || project.Role || "member") + " · " + id;
        main.appendChild(title);
        main.appendChild(sub);
        row.appendChild(main);
        if (id === current) {
          const badge = document.createElement("span");
          badge.className = "z-badge z-badge-green";
          badge.textContent = "active";
          row.appendChild(badge);
        }
        row.addEventListener("click", function () { window.selectProjectFromSwitcher(id); });
        list.appendChild(row);
      });
    } catch (err) {
      if (list) list.innerHTML = '<div class="z-help" style="padding:8px">Could not load projects: ' + escapeHTML(err.message || "error") + '</div>';
    }
  };
  window.closeProjectSwitcher = function () {
    if (window.zCloseModal) window.zCloseModal("project-switcher-modal");
    else document.getElementById("project-switcher-modal")?.classList.remove("open");
  };
  window.selectProjectFromSwitcher = function (id) {
    if (!id) return;
    document.cookie = "lws_project=" + id + "; path=/; SameSite=Lax";
    window.location.href = "/functions/";
  };
  window.createProjectFromSwitcher = async function () {
    const input = document.getElementById("project-switcher-name");
    const name = (input?.value || "").trim().toLowerCase();
    if (!name) { input?.focus(); return; }
    try {
      const res = await fetch("/api/projects/", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: name })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
      window.selectProjectFromSwitcher(data.id || data.ID || "");
    } catch (err) {
      toast(err.message || "Could not create project", "error");
    }
  };

  // ---------- agent dock ----------
  function agentDock() { return document.getElementById("agent-dock"); }
  function agentPanel() { return document.getElementById("agent-dock-panel"); }
  function agentMessages() { return document.getElementById("agent-dock-messages"); }
  function agentInput() { return document.getElementById("agent-dock-input"); }
  function agentStatus() { return document.getElementById("agent-dock-status"); }
  function agentProject() {
    const dock = agentDock();
    return (dock && dock.dataset.agentProject) || "project";
  }
  function agentSessionKey() { return "lws_agent_session:" + agentProject(); }

  function agentSessionID() {
    try { return localStorage.getItem(agentSessionKey()) || ""; } catch (err) { return ""; }
  }
  function setAgentSessionID(id) {
    try {
      if (id) localStorage.setItem(agentSessionKey(), id);
      else localStorage.removeItem(agentSessionKey());
    } catch (err) { /* storage unavailable */ }
  }

  window.openAgentDock = function () {
    if (window.closeSpotlight) window.closeSpotlight();
    const panel = agentPanel();
    if (!panel) return;
    panel.hidden = false;
    const dock = agentDock();
    if (dock) dock.classList.add("open");
    const messages = agentMessages();
    if (messages) messages.scrollTop = messages.scrollHeight;
    setTimeout(() => agentInput()?.focus(), 30);
  };

  window.closeAgentDock = function () {
    const panel = agentPanel();
    if (panel) panel.hidden = true;
    const dock = agentDock();
    if (dock) dock.classList.remove("open");
  };

  window.agentSuggest = function (text) {
    const input = agentInput();
    if (!input) return;
    input.value = text;
    input.focus();
    input.dispatchEvent(new Event("input"));
  };

  function appendAgentMessage(role, text) {
    const container = agentMessages();
    if (!container) return;
    container.querySelector(".z-agent-empty")?.remove();
    const row = document.createElement("div");
    row.className = "z-agent-msg " + role;
    const avatar = document.createElement("span");
    avatar.className = "z-agent-msg-avatar";
    avatar.textContent = role === "assistant" ? "AI" : (role === "user" ? "You" : "!");
    const body = document.createElement("div");
    body.className = "z-agent-msg-body";
    body.textContent = text;
    row.appendChild(avatar);
    row.appendChild(body);
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
    return body;
  }

  function setAgentBusy(busy) {
    const send = document.getElementById("agent-dock-send");
    if (send) send.disabled = busy;
    const status = agentStatus();
    if (status) status.textContent = busy ? "Working on it…" : "Enter to send · Shift+Enter for a new line";
  }

  function appendAgentBuildLink(fn) {
    const container = agentMessages();
    if (!container || !fn || !fn.id) return;
    const row = document.createElement("div");
    row.className = "z-agent-msg note";
    const body = document.createElement("div");
    body.className = "z-agent-msg-body";
    const link = document.createElement("a");
    link.href = "/functions/?fn=" + encodeURIComponent(fn.id) + "&fullscreen=1";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Open latest build logs · " + (fn.name || "function");
    body.appendChild(link);
    row.appendChild(body);
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
  }

  window.startAgentChat = async function (prompt, sessionID) {
    const res = await fetch("/api/agent/prompt/", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ prompt: prompt, session_id: sessionID || "" })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
    return data;
  };

  window.pollAgentChat = function (chatID, onUpdate, intervalMs) {
    const delay = intervalMs || 2000;
    return new Promise(function (resolve, reject) {
      const tick = async function () {
        try {
          const res = await fetch("/api/agent/chats/" + encodeURIComponent(chatID) + "/", {
            headers: { Accept: "application/json" }
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
          if (onUpdate) onUpdate(data);
          if (data.status === "completed" || data.status === "failed" || data.status === "canceled") {
            resolve(data);
            return;
          }
        } catch (err) {
          reject(err);
          return;
        }
        setTimeout(tick, delay);
      };
      tick();
    });
  };

  function agentToolInput(value) {
    if (value === null || value === undefined || value === "") return "";
    if (typeof value === "string") {
      try { return JSON.stringify(JSON.parse(value), null, 2); } catch (err) { return value; }
    }
    try { return JSON.stringify(value, null, 2); } catch (err) { return String(value); }
  }

  function agentToolOutput(value) {
    if (value === null || value === undefined) return "";
    const text = String(value);
    if (!text.trim()) return "";
    try { return JSON.stringify(JSON.parse(text), null, 2); } catch (err) { return text; }
  }

  function agentToolSection(label, text) {
    if (!text) return null;
    const wrap = document.createElement("div");
    wrap.className = "z-tool-section";
    const head = document.createElement("div");
    head.className = "z-tool-label";
    head.textContent = label;
    const pre = document.createElement("pre");
    pre.className = "z-tool-pre";
    pre.textContent = text;
    wrap.appendChild(head);
    wrap.appendChild(pre);
    return wrap;
  }

  function agentToolCallNode(call, openIDs) {
    const details = document.createElement("details");
    details.className = "z-tool-call";
    if (call.id) {
      details.dataset.callId = call.id;
      if (openIDs && openIDs.has(call.id)) details.open = true;
    }
    const summary = document.createElement("summary");
    const chevron = document.createElement("span");
    chevron.className = "z-tool-chevron";
    chevron.innerHTML = zIcon("chevron-right");
    const status = document.createElement("span");
    const st = String(call.status || "").toLowerCase();
    status.className = "z-tool-status " + (st === "error" || st === "failed" ? "error" : (st === "running" ? "running" : "done"));
    status.textContent = st === "running" ? "◌" : (st === "error" || st === "failed" ? "✗" : "✓");
    const tool = document.createElement("span");
    tool.className = "z-tool-name";
    tool.textContent = call.tool || "tool";
    const title = document.createElement("span");
    title.className = "z-tool-title";
    title.textContent = call.title || "";
    summary.appendChild(chevron);
    summary.appendChild(status);
    summary.appendChild(tool);
    if (call.title) summary.appendChild(title);
    details.appendChild(summary);

    const body = document.createElement("div");
    body.className = "z-tool-call-body";
    const input = agentToolInput(call.input);
    const output = agentToolOutput(call.output);
    const err = call.error ? String(call.error) : "";
    [["Input", input], ["Output", output], ["Error", err]].forEach(function (pair) {
      const section = agentToolSection(pair[0], pair[1]);
      if (section) body.appendChild(section);
    });
    if (!body.childElementCount) {
      const empty = document.createElement("div");
      empty.className = "z-tool-empty";
      empty.textContent = "No input or output captured.";
      body.appendChild(empty);
    }
    details.appendChild(body);
    return details;
  }

  window.setAgentToolCalls = function (host, calls) {
    if (!host) return;
    const list = (Array.isArray(calls) ? calls : []).filter(function (call) { return call && (call.id || call.tool); });
    const existing = host.querySelector(":scope > .z-tool-calls");
    if (!list.length) {
      if (existing) existing.remove();
      return;
    }
    const openIDs = new Set();
    if (existing) {
      existing.querySelectorAll(".z-tool-call[open]").forEach(function (node) {
        if (node.dataset.callId) openIDs.add(node.dataset.callId);
      });
    }
    // Keep the same <details> element so an open tool-call group never closes
    // or flickers when the agent poll refreshes the call list.
    const group = existing || document.createElement("details");
    const wasOpen = existing ? existing.open : false;
    group.className = "z-tool-calls";
    group.replaceChildren();
    group.open = wasOpen;
    const summary = document.createElement("summary");
    const names = [];
    list.forEach(function (call) {
      if (call.tool && names.indexOf(call.tool) === -1) names.push(call.tool);
    });
    const countLabel = list.length + " tool call" + (list.length === 1 ? "" : "s");
    summary.textContent = countLabel + (names.length ? " · " + names.slice(0, 4).join(", ") + (names.length > 4 ? " +" + (names.length - 4) : "") : "");
    group.appendChild(summary);
    const items = document.createElement("div");
    items.className = "z-tool-call-list";
    list.forEach(function (call) { items.appendChild(agentToolCallNode(call, openIDs)); });
    group.appendChild(items);
    if (!existing) host.appendChild(group);
  };

  window.agentActivityText = function (run) {
    if (!run) return "Thinking…";
    if (run.status === "failed") return run.error || "The agent run failed.";
    if (run.status === "canceled") return "The agent run was canceled.";
    if (run.status === "completed") return "Done.";
    const calls = Array.isArray(run.tool_calls) ? run.tool_calls : [];
    for (let i = calls.length - 1; i >= 0; i--) {
      const call = calls[i];
      if (call && String(call.status || "").toLowerCase() === "running") {
        return "Running " + (call.title || call.tool || "tool") + "…";
      }
    }
    if (calls.length) return "Working…";
    return "Thinking…";
  };

  window.sendAgentPrompt = async function () {
    const input = agentInput();
    if (!input) return;
    const prompt = input.value.trim();
    if (!prompt) { input.focus(); return; }

    input.value = "";
    input.style.height = "auto";
    appendAgentMessage("user", prompt);
    setAgentBusy(true);
    const pending = appendAgentMessage("assistant", "Thinking…");
    if (pending) pending.classList.add("pending");

    try {
      const started = await window.startAgentChat(prompt, agentSessionID());
      if (started.session_id) setAgentSessionID(started.session_id);
      const run = await window.pollAgentChat(started.chat_id, function (data) {
        if (pending) {
          pending.textContent = window.agentActivityText(data);
          window.setAgentToolCalls(pending.closest(".z-agent-msg"), data.tool_calls);
        }
      });
      if (pending) {
        pending.classList.remove("pending");
        window.setAgentToolCalls(pending.closest(".z-agent-msg"), run.tool_calls);
        if (run.status === "completed") {
          pending.textContent = run.reply || "(the agent returned an empty response)";
        } else {
          pending.classList.add("error");
          pending.textContent = run.error || "The agent run did not complete.";
        }
      }
      if (run.latest_function) appendAgentBuildLink(run.latest_function);
      const messages = agentMessages();
      if (messages) messages.scrollTop = messages.scrollHeight;
    } catch (err) {
      if (pending) {
        pending.classList.remove("pending");
        pending.classList.add("error");
        pending.textContent = err.message || "The agent request failed.";
      }
    } finally {
      setAgentBusy(false);
      input.focus();
    }
  };

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
      e.preventDefault();
      const panel = agentPanel();
      if (panel && !panel.hidden) window.closeAgentDock();
      else window.openAgentDock();
      return;
    }
    if (e.key === "Escape") {
      const panel = agentPanel();
      if (panel && !panel.hidden) {
        window.closeAgentDock();
      }
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.target !== agentInput()) return;
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      window.sendAgentPrompt();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target !== agentInput()) return;
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 180) + "px";
  });

  // ---------- command palette ----------
  let spotIndex = -1;
  let spotResults = [];

  function spotModal() { return document.getElementById("spotlight-modal"); }

  window.openSpotlight = function () {
    if (window.closeAgentDock) window.closeAgentDock();
    const modal = spotModal();
    if (!modal) return;
    modal.classList.add("open");
    const input = document.getElementById("spotlight-input");
    if (input) {
      input.value = "";
      input.focus();
    }
    spotIndex = -1;
    renderSpotlightResults(navItems.map(n => ({ type: "nav", item: n })));
  };

  window.closeSpotlight = function () {
    const modal = spotModal();
    if (modal) modal.classList.remove("open");
  };

  function spotItemHTML(r) {
    if (r.type === "nav") {
      return '<button class="z-spotlight-result" data-href="' + r.item.href + '">' +
        zIcon(r.item.icon) + '<span>' + escapeHTML(r.item.label) + "</span>" +
        (r.item.keys ? '<span class="z-kbd">' + r.item.keys + "</span>" : "") +
        "</button>";
    }
    if (r.type === "function") {
      return '<a class="z-spotlight-result" href="/functions/?edit=' + encodeURIComponent(r.item.id) + '">' +
        zIcon("code") + '<span>' + escapeHTML(r.item.name) + '</span>' +
        '<span class="z-badge" style="margin-left:auto">' + escapeHTML(r.item.language || "") + "</span></a>";
    }
    if (r.type === "endpoint") {
      return '<button class="z-spotlight-result" data-endpoint="' + encodeURIComponent(r.item.id) + '">' +
        zIcon("route") + '<span>' + escapeHTML(r.item.name) + '</span>' +
        '<span class="z-badge" style="margin-left:auto">' + escapeHTML(r.item.method || "") + "</span></button>";
    }
    return "";
  }

  function renderSpotlightResults(results) {
    const container = document.getElementById("spotlight-results");
    if (!container) return;
    spotResults = results;
    spotIndex = -1;
    if (!results.length) {
      container.innerHTML = '<div class="z-empty" style="padding:30px 18px"><div class="z-empty-title">No results</div><div class="z-empty-sub">Try a page name, function, or endpoint.</div></div>';
      return;
    }
    let html = "";
    let lastGroup = "";
    results.forEach((r, i) => {
      const group = r.type === "nav" ? (r.item.group || "Navigate") : (r.type === "function" ? "Functions" : "Endpoints");
      if (group !== lastGroup) {
        html += '<div class="z-spotlight-group">' + group + "</div>";
        lastGroup = group;
      }
      html += '<div data-spot-index="' + i + '">' + spotItemHTML(r) + "</div>";
    });
    container.innerHTML = html;
    container.querySelectorAll(".z-spotlight-result").forEach(el => {
      el.addEventListener("click", () => {
        const href = el.getAttribute("data-href");
        const ep = el.getAttribute("data-endpoint");
        closeSpotlight();
        if (href) location.href = href;
        else if (ep) selectEndpointFromSpotlight(ep);
      });
    });
  }

  function escapeHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function updateSpotlightSelection() {
    const results = document.querySelectorAll(".z-spotlight-result");
    results.forEach((r, i) => r.classList.toggle("active", i === spotIndex));
    const active = results[spotIndex];
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  window.selectEndpointFromSpotlight = function (epId) {
    closeSpotlight();
    const target = document.querySelector('[data-fn-endpoint-id="' + CSS.escape(epId) + '"]');
    if (target && typeof window.toggleFnTraffic === "function") {
      window.toggleFnTraffic(target.getAttribute("data-fn-id"));
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.location.href = "/functions/?expand=" + encodeURIComponent(epId);
    }
  };

  let spotTimeout = null;
  window.handleSpotlightInput = function (val) {
    clearTimeout(spotTimeout);
    const needle = (val || "").trim().toLowerCase();
    if (!needle) {
      renderSpotlightResults(navItems.map(n => ({ type: "nav", item: n })));
      return;
    }
    const nav = navItems.filter(n => (n.label + " " + (n.keys || "")).toLowerCase().includes(needle));
    spotTimeout = setTimeout(async () => {
      let fns = [], eps = [];
      try {
        const [fRes, eRes] = await Promise.all([
          fetch("/api/functions/?search=" + encodeURIComponent(val) + "&limit=5"),
          fetch("/api/endpoints/?search=" + encodeURIComponent(val) + "&limit=5")
        ]);
        if (fRes.ok) {
          const data = await fRes.json();
          const arr = Array.isArray(data) ? data : Object.values(data || {});
          fns = arr.map(f => ({ type: "function", item: { id: f.id || f.ID, name: f.name || f.Name, language: f.language || f.Language } }));
        }
        if (eRes.ok) {
          const data = await eRes.json();
          const arr = Array.isArray(data) ? data : Object.values(data || {});
          eps = arr.map(e2 => ({ type: "endpoint", item: { id: e2.id || e2.ID, name: e2.name || e2.Name, method: e2.method || e2.Method } }));
        }
      } catch (err) { /* dummy/offline search is fine */ }
      renderSpotlightResults(nav.concat(fns, eps));
    }, 120);
  };

  document.addEventListener("keydown", function (e) {
    const inField = e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable || e.target.closest(".ace_editor");
    const modal = spotModal();
    const open = modal && modal.classList.contains("open");

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open ? closeSpotlight() : openSpotlight();
      return;
    }
    if (e.key === "Escape") {
      if (open) { e.preventDefault(); closeSpotlight(); return; }
      document.querySelectorAll(".z-modal-backdrop.open").forEach(m => window.zCloseModal(m.id));
    }
    if (open && !inField) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        spotIndex = Math.min(spotIndex + 1, spotResults.length - 1);
        updateSpotlightSelection();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        spotIndex = Math.max(spotIndex - 1, 0);
        updateSpotlightSelection();
      } else if (e.key === "Enter" && spotIndex >= 0) {
        e.preventDefault();
        const items = document.querySelectorAll(".z-spotlight-result");
        if (items[spotIndex]) items[spotIndex].click();
      }
    }
  });

  // ---------- dummy API helper ----------
  // UI placeholders intentionally call endpoints that may not exist yet; failures are non-fatal.
  window.zDummyFetch = async function (path, fallback) {
    try {
      const res = await fetch(path, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } catch (err) {
      return fallback;
    }
  };

  // init
  document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("spotlight-input");
    if (input) input.addEventListener("input", e => handleSpotlightInput(e.target.value));
  });
})();
