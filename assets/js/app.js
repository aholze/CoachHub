(function () {
  "use strict";

  const CONFIG = window.HRD_CONFIG || {};
  const HAS_SUPABASE = Boolean(
    CONFIG.SUPABASE_URL &&
    CONFIG.SUPABASE_ANON_KEY &&
    window.supabase &&
    typeof window.supabase.createClient === "function"
  );

  const MONTHS_DA = [
    "", "Januar", "Februar", "Marts", "April", "Maj", "Juni",
    "Juli", "August", "September", "Oktober", "November", "December"
  ];
  const WEEKDAYS_DA = ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"];

  const STORAGE_KEYS = {
    USERS: "hrd_hub_users_v1",
    SESSION: "hrd_hub_session_v1",
    TRAININGS: "hrd_hub_trainings_v1",
    DOCS: "hrd_hub_docs_v1",
    COACHES: "hrd_hub_coaches_v1"
  };

  let sb = null;
  if (HAS_SUPABASE) {
    sb = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  }

  const state = {
    mode: HAS_SUPABASE ? "supabase" : "local",
    currentUser: null,
    profiles: [],
    coaches: [],
    trainings: [],
    docs: [],
    activeTab: "dashboard",
    selectedYear: 2027,
    selectedMonth: "all",
    selectedStatus: "all",
    calendarView: "cards",
    docCategory: "Alle",
    docSearch: ""
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateDa(isoDate) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const wd = WEEKDAYS_DA[dt.getDay()];
    return `${wd} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
  }

  function computeTrainingStatus(training) {
    if (training.is_holiday) return "FERIE";
    const att = training.attendance || {};
    let coming = 0;
    state.coaches.forEach((c) => {
      if (att[c.name] === "Kommer") coming += 1;
    });
    if (coming >= 3) return "GRØN";
    if (coming === 2) return "GUL";
    return "RØD";
  }

  function countComing(training) {
    if (training.is_holiday) return 0;
    const att = training.attendance || {};
    let coming = 0;
    state.coaches.forEach((c) => {
      if (att[c.name] === "Kommer") coming += 1;
    });
    return coming;
  }

  // ==================== LOCAL / DEMO DATA LAYER ====================
  function initLocalSeedIfEmpty() {
    if (!localStorage.getItem(STORAGE_KEYS.COACHES)) {
      localStorage.setItem(STORAGE_KEYS.COACHES, JSON.stringify(window.HRD_DEFAULT_COACHES || []));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TRAININGS)) {
      localStorage.setItem(STORAGE_KEYS.TRAININGS, JSON.stringify(window.HRD_SEED_TRAININGS || []));
    }
    if (!localStorage.getItem(STORAGE_KEYS.DOCS)) {
      localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(window.HRD_DEFAULT_DOCS || []));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      const initialUsers = [
        {
          id: "admin-alexander",
          email: "alexander@holbaekreddevils.dk",
          full_name: "Alexander Holzendorff",
          coach_key: "Alexander",
          role: "admin",
          password: "admin",
          created_at: new Date().toISOString()
        }
      ];
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
    }
  }

  function loadLocalData() {
    initLocalSeedIfEmpty();
    state.coaches = JSON.parse(localStorage.getItem(STORAGE_KEYS.COACHES) || "[]");
    state.trainings = JSON.parse(localStorage.getItem(STORAGE_KEYS.TRAININGS) || "[]");
    const defaultMap = new Map((window.HRD_DEFAULT_DOCS || []).map((d) => [d.id, d]));
    const loadedDocs = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCS) || "[]");
    state.docs = loadedDocs.map((row) => {
      const fallback = defaultMap.get(row.id) || {};
      return {
        ...fallback,
        ...row,
        sections: Array.isArray(row.sections) && row.sections.length > 0
          ? row.sections
          : (fallback.sections || [])
      };
    });
    state.profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
  }

  function saveLocalTrainings() {
    localStorage.setItem(STORAGE_KEYS.TRAININGS, JSON.stringify(state.trainings));
  }

  function saveLocalDocs() {
    localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(state.docs));
  }

  function saveLocalProfiles() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.profiles));
  }

  // ==================== AUTHENTICATION ====================
  async function bootAuth() {
    if (state.mode === "local") {
      loadLocalData();
      const savedId = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (savedId) {
        const found = state.profiles.find((u) => u.id === savedId);
        if (found) {
          state.currentUser = found;
          renderAppScreen();
          return;
        }
      }
      renderAuthScreen();
      return;
    }

    state.coaches = window.HRD_DEFAULT_COACHES || [];
    const { data } = await sb.auth.getSession();
    if (data && data.session && data.session.user) {
      await loadSupabaseUserAndData(data.session.user);
    } else {
      renderAuthScreen();
    }
  }

  async function loadSupabaseUserAndData(authUser) {
    const { data: profile, error } = await sb
      .from("profiles")
      .select("*")
      .eq("id", authUser.id)
      .single();

    if (error || !profile) {
      state.currentUser = {
        id: authUser.id,
        email: authUser.email,
        full_name: authUser.user_metadata?.full_name || authUser.email,
        role: "pending"
      };
      renderAuthScreen();
      return;
    }

    state.currentUser = profile;
    if (profile.role !== "approved" && profile.role !== "admin") {
      renderAuthScreen();
      return;
    }

    const [trRes, docRes, profRes] = await Promise.all([
      sb.from("trainings").select("*").order("date", { ascending: true }),
      sb.from("documents").select("*").order("code", { ascending: true }),
      sb.from("profiles").select("*").order("created_at", { ascending: true })
    ]);

    if (trRes.data && trRes.data.length > 0) {
      state.trainings = trRes.data;
    } else if (profile.role === "admin" && window.HRD_SEED_TRAININGS) {
      await sb.from("trainings").upsert(window.HRD_SEED_TRAININGS);
      state.trainings = [...window.HRD_SEED_TRAININGS];
    }

    if (docRes.data && docRes.data.length > 0) {
      const defaultMap = new Map((window.HRD_DEFAULT_DOCS || []).map((d) => [d.id, d]));
      state.docs = docRes.data.map((row) => {
        const fallback = defaultMap.get(row.id) || {};
        return {
          ...fallback,
          ...row,
          sections: Array.isArray(row.sections) && row.sections.length > 0
            ? row.sections
            : (fallback.sections || [])
        };
      });
    } else if (profile.role === "admin" && window.HRD_DEFAULT_DOCS) {
      await sb.from("documents").upsert(window.HRD_DEFAULT_DOCS);
      state.docs = [...window.HRD_DEFAULT_DOCS];
    }

    state.profiles = profRes.data || [profile];
    renderAppScreen();
  }

  async function handleLogin(email, password) {
    if (state.mode === "local") {
      loadLocalData();
      const user = state.profiles.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!user) {
        showToast("Forkert e-mail eller adgangskode.");
        return;
      }
      state.currentUser = user;
      localStorage.setItem(STORAGE_KEYS.SESSION, user.id);
      if (user.role === "approved" || user.role === "admin") {
        renderAppScreen();
      } else {
        renderAuthScreen();
      }
      return;
    }

    const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      showToast("Login fejlede: " + error.message);
      return;
    }
    await loadSupabaseUserAndData(data.user);
  }

  async function handleSignup(fullName, email, password) {
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      showToast("Udfyld navn, e-mail og adgangskode (min. 6 tegn).");
      return;
    }

    if (state.mode === "local") {
      loadLocalData();
      if (state.profiles.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
        showToast("Der findes allerede en bruger med den e-mail.");
        return;
      }
      const matchedCoach = state.coaches.find((c) =>
        fullName.toLowerCase().includes(c.name.toLowerCase())
      );
      const newUser = {
        id: "user-" + Date.now(),
        email: email.trim(),
        full_name: fullName.trim(),
        coach_key: matchedCoach ? matchedCoach.name : "",
        role: "pending",
        password,
        created_at: new Date().toISOString()
      };
      state.profiles.push(newUser);
      saveLocalProfiles();
      state.currentUser = newUser;
      localStorage.setItem(STORAGE_KEYS.SESSION, newUser.id);
      renderAuthScreen();
      return;
    }

    const { data, error } = await sb.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim() } }
    });
    if (error) {
      showToast("Oprettelse fejlede: " + error.message);
      return;
    }
    if (data.user) {
      await loadSupabaseUserAndData(data.user);
    }
  }

  async function handleLogout() {
    if (state.mode === "local") {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    } else if (sb) {
      await sb.auth.signOut();
    }
    state.currentUser = null;
    renderAuthScreen();
  }

  // ==================== MUTATIONS ====================
  async function updateAttendance(trainingId, coachName, status) {
    const tr = state.trainings.find((t) => t.id === trainingId);
    if (!tr || tr.is_holiday) return;
    tr.attendance = { ...(tr.attendance || {}), [coachName]: status };

    if (state.mode === "local") {
      saveLocalTrainings();
    } else {
      await sb.from("trainings").update({ attendance: tr.attendance }).eq("id", trainingId);
    }
    renderCurrentView();
  }

  async function updateTrainingMeta(trainingId, updates) {
    const tr = state.trainings.find((t) => t.id === trainingId);
    if (!tr) return;
    Object.assign(tr, updates);

    if (updates.is_holiday === true) {
      const holAtt = {};
      state.coaches.forEach((c) => (holAtt[c.name] = "FERIE"));
      tr.attendance = holAtt;
    } else if (updates.is_holiday === false) {
      const regAtt = {};
      state.coaches.forEach((c) => (regAtt[c.name] = "Kommer"));
      tr.attendance = regAtt;
    }

    if (state.mode === "local") {
      saveLocalTrainings();
    } else {
      await sb.from("trainings").update(tr).eq("id", trainingId);
    }
    showToast("Træning opdateret");
    renderCurrentView();
  }

  async function createNewTraining(payload) {
    const [y, m] = payload.date.split("-").map(Number);
    const att = {};
    state.coaches.forEach((c) => (att[c.name] = "Kommer"));
    const item = {
      id: payload.date + "-" + Math.random().toString(36).slice(2, 6),
      date: payload.date,
      year: y,
      month: m,
      title: payload.title || "Ekstra træning / Kamp",
      time: payload.time || "18:30 – 20:30",
      location: payload.location || "Arenavej 1, Holbæk",
      is_holiday: false,
      responsible: payload.responsible || "Ikke tildelt",
      note: payload.note || "",
      attendance: att
    };
    state.trainings.push(item);
    state.trainings.sort((a, b) => a.date.localeCompare(b.date));

    if (state.mode === "local") {
      saveLocalTrainings();
    } else {
      await sb.from("trainings").insert(item);
    }
    showToast("Ny træningsdag oprettet");
    renderCurrentView();
  }

  async function approveOrRejectUser(userId, newRole, coachKey) {
    const prof = state.profiles.find((p) => p.id === userId);
    if (!prof) return;
    prof.role = newRole;
    if (coachKey !== undefined) prof.coach_key = coachKey;

    if (state.mode === "local") {
      saveLocalProfiles();
    } else {
      await sb
        .from("profiles")
        .update({ role: newRole, coach_key: prof.coach_key })
        .eq("id", userId);
    }
    showToast(newRole === "approved" || newRole === "admin" ? "Bruger godkendt" : "Brugerstatus opdateret");
    renderCurrentView();
  }

  function parseNotesToSections(rawNotes) {
    const lines = String(rawNotes || "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return [];
    const bullets = lines.map((l) => l.replace(/^[-*•]\s*/, ""));
    return [{ heading: "Indhold", bullets }];
  }

  async function addDocument(docPayload) {
    const doc = {
      id: "doc-" + Date.now(),
      code: docPayload.code || "DOC-NY",
      version: docPayload.version || "v1.0",
      title: docPayload.title,
      category: docPayload.category || "Organisation",
      summary: docPayload.summary || "",
      url: docPayload.url || "",
      updated: "Dec 2026",
      sections: docPayload.sections || []
    };
    state.docs.unshift(doc);
    if (state.mode === "local") {
      saveLocalDocs();
    } else {
      await sb.from("documents").insert({
        id: doc.id,
        code: doc.code,
        version: doc.version,
        title: doc.title,
        category: doc.category,
        summary: doc.summary,
        url: doc.url,
        updated: doc.updated
      });
    }
    showToast("Dokument tilføjet til arkivet");
    renderCurrentView();
  }

  // ==================== VIEWS ====================
  function renderAuthScreen() {
    document.getElementById("app-shell").classList.add("hidden");
    const authEl = document.getElementById("auth-screen");
    authEl.classList.remove("hidden");

    if (state.currentUser && (state.currentUser.role === "pending" || state.currentUser.role === "rejected")) {
      const isRejected = state.currentUser.role === "rejected";
      authEl.innerHTML = `
        <div class="auth-card">
          <div class="brand-badge">
            <div class="brand-crest">HRD</div>
            <div>
              <strong>${escapeHtml(CONFIG.CLUB_NAME || "Holbæk Red Devils")}</strong><br/>
              <span style="font-size:13px;color:var(--text-muted)">Intern Trænerhub</span>
            </div>
          </div>
          <h2 style="margin:8px 0">${isRejected ? "Adgang afvist" : "Afventer godkendelse"}</h2>
          <p style="color:var(--text-muted);font-size:14px">
            Hej <strong>${escapeHtml(state.currentUser.full_name)}</strong> (${escapeHtml(state.currentUser.email)}).
          </p>
          <div class="mode-banner" style="border-style:solid;border-color:${isRejected ? "var(--red)" : "var(--yellow)"}">
            ${
              isRejected
                ? "Din anmodning om adgang er blevet afvist af administratoren. Kontakt Head Coach ved spørgsmål."
                : "Din konto er oprettet, men er låst indtil Head Coach (Alexander) godkender din adgang. Du kan ikke se træningskalenderen eller dokumenter før godkendelse."
            }
          </div>
          <div style="margin-top:18px;display:flex;gap:10px">
            <button class="btn btn-primary btn-full" id="btn-refresh-status">Tjek godkendelse igen</button>
            <button class="btn" id="btn-auth-logout">Log ud</button>
          </div>
        </div>
      `;
      document.getElementById("btn-refresh-status").onclick = () => bootAuth();
      document.getElementById("btn-auth-logout").onclick = () => handleLogout();
      return;
    }

    authEl.innerHTML = `
      <div class="auth-card">
        <div class="brand-badge">
          <div class="brand-crest">HRD</div>
          <div>
            <strong>${escapeHtml(CONFIG.CLUB_NAME || "Holbæk Red Devils")}</strong><br/>
            <span style="font-size:13px;color:var(--text-muted)">Trænerhub & Kalender (Kun godkendte trænere)</span>
          </div>
        </div>

        <div class="auth-tabs">
          <button class="auth-tab active" id="tab-login-btn">Log ind</button>
          <button class="auth-tab" id="tab-signup-btn">Opret bruger</button>
        </div>

        <form id="login-form">
          <div class="form-group">
            <label>E-mail</label>
            <input class="input" type="email" id="login-email" required placeholder="din@email.dk" value="${state.mode === "local" ? "alexander@holbaekreddevils.dk" : ""}" />
          </div>
          <div class="form-group">
            <label>Adgangskode</label>
            <input class="input" type="password" id="login-pass" required placeholder="••••••••" value="${state.mode === "local" ? "admin" : ""}" />
          </div>
          <button type="submit" class="btn btn-primary btn-full">Log ind i Trænerhub</button>
        </form>

        <form id="signup-form" class="hidden">
          <div class="form-group">
            <label>Fulde navn</label>
            <input class="input" type="text" id="signup-name" required placeholder="F.eks. Tobias Jensen" />
          </div>
          <div class="form-group">
            <label>E-mail</label>
            <input class="input" type="email" id="signup-email" required placeholder="din@email.dk" />
          </div>
          <div class="form-group">
            <label>Vælg adgangskode (min. 6 tegn)</label>
            <input class="input" type="password" id="signup-pass" required minlength="6" placeholder="••••••••" />
          </div>
          <button type="submit" class="btn btn-primary btn-full">Anmod om adgang</button>
          <p style="font-size:12px;color:var(--text-muted);margin-top:10px">
            Nye brugere får status som <em>afventer</em> og låses først op, når Head Coach godkender kontoen.
          </p>
        </form>

        <div class="mode-banner">
          ${
            state.mode === "local"
              ? "<strong>Lokal / Demo-tilstand aktiv:</strong> Standard admin-login er forudfyldt (<code>alexander@holbaekreddevils.dk</code> / <code>admin</code>). Indsæt dine Supabase-nøgler i <code>assets/js/config.js</code> for live sky-sync."
              : "<strong>Live Supabase-forbindelse aktiv:</strong> Kun godkendte trænere har adgang til data."
          }
        </div>
      </div>
    `;

    const tabLogin = document.getElementById("tab-login-btn");
    const tabSignup = document.getElementById("tab-signup-btn");
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");

    tabLogin.onclick = () => {
      tabLogin.classList.add("active");
      tabSignup.classList.remove("active");
      loginForm.classList.remove("hidden");
      signupForm.classList.add("hidden");
    };
    tabSignup.onclick = () => {
      tabSignup.classList.add("active");
      tabLogin.classList.remove("active");
      signupForm.classList.remove("hidden");
      loginForm.classList.add("hidden");
    };

    loginForm.onsubmit = (e) => {
      e.preventDefault();
      handleLogin(
        document.getElementById("login-email").value,
        document.getElementById("login-pass").value
      );
    };

    signupForm.onsubmit = (e) => {
      e.preventDefault();
      handleSignup(
        document.getElementById("signup-name").value,
        document.getElementById("signup-email").value,
        document.getElementById("signup-pass").value
      );
    };
  }

  function renderAppScreen() {
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");

    const pendingCount = state.profiles.filter((p) => p.role === "pending").length;
    const isAdmin = state.currentUser && state.currentUser.role === "admin";

    document.getElementById("user-badge").innerHTML = `
      <div style="font-weight:700;font-size:14px">${escapeHtml(state.currentUser.full_name)}</div>
      <div style="font-size:12px;color:var(--text-muted)">${isAdmin ? "Admin / Head Coach" : "Godkendt træner"}</div>
    `;

    const adminNavBtn = document.getElementById("nav-admin");
    if (isAdmin) {
      adminNavBtn.classList.remove("hidden");
      adminNavBtn.innerHTML = `
        <span>Brugere & Adgang</span>
        ${pendingCount > 0 ? `<span class="badge-count">${pendingCount}</span>` : ""}
      `;
    } else {
      adminNavBtn.classList.add("hidden");
    }

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
      btn.onclick = () => {
        state.activeTab = btn.dataset.tab;
        renderAppScreen();
      };
    });

    document.getElementById("btn-logout").onclick = () => handleLogout();
    renderCurrentView();
  }

  function renderCurrentView() {
    const container = document.getElementById("view-container");
    if (state.activeTab === "dashboard") renderDashboard(container);
    else if (state.activeTab === "calendar") renderCalendar(container);
    else if (state.activeTab === "my-page") renderMyPage(container);
    else if (state.activeTab === "documents") renderDocuments(container);
    else if (state.activeTab === "admin") renderAdminUsers(container);
  }

  // 1. DASHBOARD (ÅRSOPDELT STATISTIK SOM STANDARD)
  function renderDashboard(container) {
    const years = [2026, 2027, 2028, 2029];
    const yearTrainings = state.trainings.filter((t) => t.year === state.selectedYear);
    const activeTrainings = yearTrainings.filter((t) => !t.is_holiday);
    const holidayCount = yearTrainings.filter((t) => t.is_holiday).length;

    let greenCount = 0, yellowCount = 0, redCount = 0;
    const criticalList = [];
    activeTrainings.forEach((t) => {
      const st = computeTrainingStatus(t);
      if (st === "GRØN") greenCount++;
      else if (st === "GUL") yellowCount++;
      else {
        redCount++;
        criticalList.push(t);
      }
    });

    const todayIso = new Date().toISOString().slice(0, 10);
    const nextTraining =
      state.trainings.find((t) => t.date >= todayIso && !t.is_holiday) ||
      activeTrainings[0] ||
      yearTrainings[0];

    let totalKommer = 0, totalMaaske = 0, totalAfbud = 0;
    const coachRows = state.coaches.map((c) => {
      let k = 0, m = 0, a = 0;
      activeTrainings.forEach((t) => {
        const val = (t.attendance || {})[c.name];
        if (val === "Kommer") k++;
        else if (val === "Måske") m++;
        else if (val === "Afbud") a++;
      });
      totalKommer += k;
      totalMaaske += m;
      totalAfbud += a;
      const denom = k + m + a;
      const pct = denom > 0 ? ((k / denom) * 100).toFixed(1).replace(".", ",") : "0,0";
      return { name: c.name, role: c.role, k, m, a, denom, pct };
    });

    const overallDenom = totalKommer + totalMaaske + totalAfbud;
    const overallPct = overallDenom > 0 ? ((totalKommer / overallDenom) * 100).toFixed(1).replace(".", ",") : "0,0";

    container.innerHTML = `
      <div class="topbar">
        <div>
          <h1>Overblik — ${state.selectedYear}</h1>
          <p>Årsopdelt trænerstatistik og bemandingsstatus for Holbæk Red Devils</p>
        </div>
        <div class="controls-row">
          <label style="font-size:13px;color:var(--text-muted);font-weight:700">Vælg år:</label>
          <select class="select" style="width:auto" id="dash-year-select">
            ${years.map((y) => `<option value="${y}" ${y === state.selectedYear ? "selected" : ""}>${y}</option>`).join("")}
          </select>
          <button class="btn btn-sm" id="btn-export-csv">Eksportér CSV (${state.selectedYear})</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="card">
          <div class="kpi-label">Træninger i ${state.selectedYear}</div>
          <div class="kpi-value">${activeTrainings.length}</div>
          <div class="kpi-sub">${holidayCount > 0 ? `+ ${holidayCount} feriedage` : "Aktive træningspas"}</div>
        </div>
        <div class="card">
          <div class="kpi-label">Bemandingsstatus (${state.selectedYear})</div>
          <div class="kpi-value" style="color:var(--green-text)">${greenCount} GRØN</div>
          <div class="kpi-sub">${yellowCount} GUL · ${redCount} RØD</div>
        </div>
        <div class="card">
          <div class="kpi-label">Kritiske træninger (RØD)</div>
          <div class="kpi-value" style="color:${redCount > 0 ? "var(--red-text)" : "var(--text)"}">${redCount}</div>
          <div class="kpi-sub">Træninger med 0 eller 1 træner</div>
        </div>
        <div class="card">
          <div class="kpi-label">Samlet fremmøde (${state.selectedYear})</div>
          <div class="kpi-value">${overallPct}%</div>
          <div class="kpi-sub">${totalKommer} kommer ud af ${overallDenom} svar</div>
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">
            <div>
              <div class="kpi-label">Næste kommende træning</div>
              <h3 style="margin:4px 0 0">${nextTraining ? formatDateDa(nextTraining.date) : "Ingen planlagt"}</h3>
              <div style="font-size:13px;color:var(--text-muted)">
                ${nextTraining ? `${escapeHtml(nextTraining.time)} · ${escapeHtml(nextTraining.location)} · Ansvarlig: <strong>${escapeHtml(nextTraining.responsible)}</strong>` : ""}
              </div>
            </div>
            ${nextTraining ? `<span class="pill pill-${computeTrainingStatus(nextTraining)}">${computeTrainingStatus(nextTraining)} (${countComing(nextTraining)}/${state.coaches.length})</span>` : ""}
          </div>
          ${
            nextTraining
              ? `<div>
                  ${state.coaches
                    .map((c) => {
                      const cur = (nextTraining.attendance || {})[c.name] || "Kommer";
                      return `
                        <div class="coach-row">
                          <div>
                            <strong>${escapeHtml(c.name)}</strong>
                            <span style="font-size:12px;color:var(--text-muted);margin-left:6px">${escapeHtml(c.role)}</span>
                          </div>
                          <div class="att-group">
                            ${["Kommer", "Måske", "Afbud"]
                              .map(
                                (opt) => `
                                <button class="att-btn ${cur === opt ? "active-" + opt : ""}"
                                  data-tr="${nextTraining.id}" data-coach="${escapeHtml(c.name)}" data-val="${opt}">
                                  ${opt}
                                </button>`
                              )
                              .join("")}
                          </div>
                        </div>`;
                    })
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="card">
          <div class="kpi-label">Advarsler & Kritiske datoer (${state.selectedYear})</div>
          <h3 style="margin:4px 0 12px">Træninger med lav bemanding</h3>
          ${
            criticalList.length === 0
              ? `<p style="color:var(--green-text);font-size:14px">Ingen RØDE træninger i ${state.selectedYear}. Alle pas har mindst 2 trænere tilmeldt.</p>`
              : criticalList
                  .slice(0, 8)
                  .map(
                    (t) => `
                    <div class="coach-row">
                      <div>
                        <strong>${formatDateDa(t.date)}</strong><br/>
                        <span style="font-size:12px;color:var(--text-muted)">Ansvarlig: ${escapeHtml(t.responsible)}</span>
                      </div>
                      <span class="pill pill-RØD">RØD (${countComing(t)} trænere)</span>
                    </div>`
                  )
                  .join("")
          }
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div>
            <h3 style="margin:0">Trænerstatistik for ${state.selectedYear}</h3>
            <p style="margin:2px 0 0;font-size:13px;color:var(--text-muted)">Tallene vises isoleret for ${state.selectedYear} (ekskl. feriedage).</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Træner</th>
                <th>Rolle</th>
                <th>Kommer</th>
                <th>Måske</th>
                <th>Afbud</th>
                <th>Træninger</th>
                <th>Fremmøde %</th>
              </tr>
            </thead>
            <tbody>
              ${coachRows
                .map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.name)}</strong></td>
                    <td style="color:var(--text-muted)">${escapeHtml(r.role)}</td>
                    <td style="color:var(--green-text);font-weight:700">${r.k}</td>
                    <td style="color:var(--yellow-text);font-weight:700">${r.m}</td>
                    <td style="color:var(--red-text);font-weight:700">${r.a}</td>
                    <td>${r.denom}</td>
                    <td><strong>${r.pct}%</strong></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("dash-year-select").onchange = (e) => {
      state.selectedYear = Number(e.target.value);
      renderCurrentView();
    };
    document.getElementById("btn-export-csv").onclick = () => exportYearCsv(state.selectedYear);
    container.querySelectorAll(".att-btn").forEach((btn) => {
      btn.onclick = () => updateAttendance(btn.dataset.tr, btn.dataset.coach, btn.dataset.val);
    });
  }

  // 2. KALENDER
  function renderCalendar(container) {
    const years = [2026, 2027, 2028, 2029];
    const isAdmin = state.currentUser && state.currentUser.role === "admin";

    const filtered = state.trainings.filter((t) => {
      if (t.year !== state.selectedYear) return false;
      if (state.selectedMonth !== "all" && t.month !== Number(state.selectedMonth)) return false;
      const st = computeTrainingStatus(t);
      if (state.selectedStatus !== "all" && st !== state.selectedStatus) return false;
      return true;
    });

    container.innerHTML = `
      <div class="topbar">
        <div>
          <h1>Trænerkalender — ${state.selectedYear}</h1>
          <p>Registrér fremmøde, tildel ansvarlig træner eller marker feriedage</p>
        </div>
        <div class="controls-row">
          <select class="select" style="width:auto" id="cal-year">
            ${years.map((y) => `<option value="${y}" ${y === state.selectedYear ? "selected" : ""}>${y}</option>`).join("")}
          </select>
          <select class="select" style="width:auto" id="cal-month">
            <option value="all">Alle måneder</option>
            ${MONTHS_DA.slice(1)
              .map((mName, idx) => `<option value="${idx + 1}" ${Number(state.selectedMonth) === idx + 1 ? "selected" : ""}>${mName}</option>`)
              .join("")}
          </select>
          <select class="select" style="width:auto" id="cal-status">
            <option value="all" ${state.selectedStatus === "all" ? "selected" : ""}>Alle statusser</option>
            <option value="GRØN" ${state.selectedStatus === "GRØN" ? "selected" : ""}>GRØN</option>
            <option value="GUL" ${state.selectedStatus === "GUL" ? "selected" : ""}>GUL</option>
            <option value="RØD" ${state.selectedStatus === "RØD" ? "selected" : ""}>RØD</option>
            <option value="FERIE" ${state.selectedStatus === "FERIE" ? "selected" : ""}>FERIE</option>
          </select>
          ${isAdmin ? `<button class="btn btn-primary btn-sm" id="btn-new-training">+ Ny træningsdag</button>` : ""}
        </div>
      </div>

      <div class="training-grid">
        ${
          filtered.length === 0
            ? `<div class="card"><p style="color:var(--text-muted)">Ingen træninger matcher det valgte filter.</p></div>`
            : filtered
                .map((t) => {
                  const st = computeTrainingStatus(t);
                  return `
                    <div class="card">
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:10px">
                        <div>
                          <div style="font-weight:800;font-size:16px">${formatDateDa(t.date)}</div>
                          <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(t.title)} · ${escapeHtml(t.time)}</div>
                        </div>
                        <span class="pill pill-${st}">${st}${t.is_holiday ? "" : ` (${countComing(t)}/${state.coaches.length})`}</span>
                      </div>

                      <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px">
                        <span style="color:var(--text-muted)">Ansvarlig:</span>
                        <select class="select resp-select" data-tr="${t.id}" style="padding:5px 8px;font-size:13px">
                          <option value="Ikke tildelt" ${t.responsible === "Ikke tildelt" ? "selected" : ""}>Ikke tildelt</option>
                          ${state.coaches
                            .map(
                              (c) =>
                                `<option value="${escapeHtml(c.name)}" ${t.responsible === c.name ? "selected" : ""}>${escapeHtml(c.name)}</option>`
                            )
                            .join("")}
                        </select>
                        ${
                          isAdmin
                            ? `<button class="btn btn-sm holiday-toggle" data-tr="${t.id}" data-hol="${t.is_holiday ? "0" : "1"}">
                                ${t.is_holiday ? "Fjern ferie" : "Ferie"}
                               </button>`
                            : ""
                        }
                      </div>

                      ${
                        t.is_holiday
                          ? `<div style="padding:12px;background:var(--blue-soft);border-radius:9px;color:var(--blue-text);font-size:13px;font-weight:600">
                              Markeret som feriedag — tæller ikke med i afbudsstatistikken.
                             </div>`
                          : `<div>
                              ${state.coaches
                                .map((c) => {
                                  const cur = (t.attendance || {})[c.name] || "Kommer";
                                  return `
                                    <div class="coach-row">
                                      <span style="font-weight:600;font-size:13px">${escapeHtml(c.name)}</span>
                                      <div class="att-group">
                                        ${["Kommer", "Måske", "Afbud"]
                                          .map(
                                            (opt) => `
                                            <button class="att-btn ${cur === opt ? "active-" + opt : ""}"
                                              data-tr="${t.id}" data-coach="${escapeHtml(c.name)}" data-val="${opt}">
                                              ${opt}
                                            </button>`
                                          )
                                          .join("")}
                                      </div>
                                    </div>`;
                                })
                                .join("")}
                            </div>`
                      }
                    </div>`;
                })
                .join("")
        }
      </div>
    `;

    document.getElementById("cal-year").onchange = (e) => {
      state.selectedYear = Number(e.target.value);
      renderCurrentView();
    };
    document.getElementById("cal-month").onchange = (e) => {
      state.selectedMonth = e.target.value;
      renderCurrentView();
    };
    document.getElementById("cal-status").onchange = (e) => {
      state.selectedStatus = e.target.value;
      renderCurrentView();
    };

    container.querySelectorAll(".att-btn").forEach((btn) => {
      btn.onclick = () => updateAttendance(btn.dataset.tr, btn.dataset.coach, btn.dataset.val);
    });
    container.querySelectorAll(".resp-select").forEach((sel) => {
      sel.onchange = () => updateTrainingMeta(sel.dataset.tr, { responsible: sel.value });
    });
    container.querySelectorAll(".holiday-toggle").forEach((btn) => {
      btn.onclick = () => updateTrainingMeta(btn.dataset.tr, { is_holiday: btn.dataset.hol === "1" });
    });

    const addBtn = document.getElementById("btn-new-training");
    if (addBtn) {
      addBtn.onclick = () => openNewTrainingModal();
    }
  }

  // 3. MIN SIDE (HURTIG REGISTRERING FOR DEN ENKELTE TRÆNER)
  function renderMyPage(container) {
    const defaultCoach =
      state.currentUser.coach_key ||
      (state.coaches.find((c) =>
        state.currentUser.full_name.toLowerCase().includes(c.name.toLowerCase())
      ) || state.coaches[0]).name;

    if (!state.myCoachName) state.myCoachName = defaultCoach;

    const yearTrainings = state.trainings.filter(
      (t) => t.year === state.selectedYear && !t.is_holiday
    );
    let k = 0, m = 0, a = 0;
    yearTrainings.forEach((t) => {
      const v = (t.attendance || {})[state.myCoachName];
      if (v === "Kommer") k++;
      else if (v === "Måske") m++;
      else if (v === "Afbud") a++;
    });

    container.innerHTML = `
      <div class="topbar">
        <div>
          <h1>Min Side — ${escapeHtml(state.myCoachName)} (${state.selectedYear})</h1>
          <p>Hurtig fremmøderegistrering og personlig årsstatistik</p>
        </div>
        <div class="controls-row">
          <select class="select" style="width:auto" id="my-coach-select">
            ${state.coaches
              .map((c) => `<option value="${escapeHtml(c.name)}" ${c.name === state.myCoachName ? "selected" : ""}>${escapeHtml(c.name)}</option>`)
              .join("")}
          </select>
          <select class="select" style="width:auto" id="my-year-select">
            ${[2026, 2027, 2028, 2029]
              .map((y) => `<option value="${y}" ${y === state.selectedYear ? "selected" : ""}>${y}</option>`)
              .join("")}
          </select>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="card">
          <div class="kpi-label">Kommer (${state.selectedYear})</div>
          <div class="kpi-value" style="color:var(--green-text)">${k}</div>
        </div>
        <div class="card">
          <div class="kpi-label">Måske (${state.selectedYear})</div>
          <div class="kpi-value" style="color:var(--yellow-text)">${m}</div>
        </div>
        <div class="card">
          <div class="kpi-label">Afbud (${state.selectedYear})</div>
          <div class="kpi-value" style="color:var(--red-text)">${a}</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0">Træninger i ${state.selectedYear} for ${escapeHtml(state.myCoachName)}</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Dato</th>
                <th>Træning</th>
                <th>Ansvarlig</th>
                <th>Holdstatus</th>
                <th>Dit svar</th>
              </tr>
            </thead>
            <tbody>
              ${yearTrainings
                .map((t) => {
                  const cur = (t.attendance || {})[state.myCoachName] || "Kommer";
                  const st = computeTrainingStatus(t);
                  return `
                    <tr>
                      <td><strong>${formatDateDa(t.date)}</strong></td>
                      <td>${escapeHtml(t.title)}</td>
                      <td>${escapeHtml(t.responsible)}</td>
                      <td><span class="pill pill-${st}">${st}</span></td>
                      <td>
                        <div class="att-group">
                          ${["Kommer", "Måske", "Afbud"]
                            .map(
                              (opt) => `
                              <button class="att-btn ${cur === opt ? "active-" + opt : ""}"
                                data-tr="${t.id}" data-coach="${escapeHtml(state.myCoachName)}" data-val="${opt}">
                                ${opt}
                              </button>`
                            )
                            .join("")}
                        </div>
                      </td>
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("my-coach-select").onchange = (e) => {
      state.myCoachName = e.target.value;
      renderCurrentView();
    };
    document.getElementById("my-year-select").onchange = (e) => {
      state.selectedYear = Number(e.target.value);
      renderCurrentView();
    };
    container.querySelectorAll(".att-btn").forEach((btn) => {
      btn.onclick = () => updateAttendance(btn.dataset.tr, btn.dataset.coach, btn.dataset.val);
    });
  }

  // 4. DOKUMENTARKIV (BAG LOGIN)
  function renderDocuments(container) {
    const isAdmin = state.currentUser && state.currentUser.role === "admin";
    const categories = ["Alle", "Organisation", "Klub", "Træning", "Taktik"];

    const filteredDocs = state.docs.filter((d) => {
      if (state.docCategory !== "Alle" && d.category !== state.docCategory) return false;
      if (
        state.docSearch &&
        !`${d.code || ""} ${d.title} ${d.summary}`.toLowerCase().includes(state.docSearch.toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    container.innerHTML = `
      <div class="topbar">
        <div>
          <h1>Trænerdokumenter & Playbooks</h1>
          <p>Internt dokumentarkiv — åbner direkte i CoachHub for godkendte trænere</p>
        </div>
        <div class="controls-row">
          <input class="input" style="width:220px" id="doc-search" placeholder="Søg i dokumenter..." value="${escapeHtml(state.docSearch)}" />
          <select class="select" style="width:auto" id="doc-cat">
            ${categories.map((cat) => `<option value="${cat}" ${cat === state.docCategory ? "selected" : ""}>${cat}</option>`).join("")}
          </select>
          ${isAdmin ? `<button class="btn btn-primary btn-sm" id="btn-add-doc">+ Tilføj dokument</button>` : ""}
        </div>
      </div>

      <div class="docs-grid">
        ${filteredDocs
          .map(
            (d) => `
            <div class="card doc-card">
              <div>
                <div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px">
                  <span class="pill pill-FERIE">${escapeHtml(d.category)}</span>
                </div>
                <h3 style="margin:0 0 6px;font-size:17px">${escapeHtml(d.title)}</h3>
                <p style="margin:0;font-size:13px;color:var(--text-muted)">${escapeHtml(d.summary)}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:12px;border-top:1px solid var(--border)">
                <span style="font-size:12px;color:var(--text-muted)">Opdateret: ${escapeHtml(d.updated)}</span>
                <div style="display:flex;gap:8px;align-items:center">
                  <button type="button" class="btn btn-sm btn-primary btn-read-doc" data-doc-id="${escapeHtml(d.id)}">
                    Læs dokument
                  </button>
                  ${
                    d.url
                      ? `<a href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Ekstern fil ↗</a>`
                      : ""
                  }
                </div>
              </div>
            </div>`
          )
          .join("")}
      </div>
    `;

    document.getElementById("doc-search").oninput = (e) => {
      state.docSearch = e.target.value;
      renderCurrentView();
    };
    document.getElementById("doc-cat").onchange = (e) => {
      state.docCategory = e.target.value;
      renderCurrentView();
    };
    container.querySelectorAll(".btn-read-doc").forEach((btn) => {
      btn.onclick = () => openDocumentModal(btn.dataset.docId);
    });
    const addDocBtn = document.getElementById("btn-add-doc");
    if (addDocBtn) {
      addDocBtn.onclick = () => openNewDocModal();
    }
  }

  // 5. ADMIN: BRUGERGODKENDELSE & ADGANGSSTYRING
  function renderAdminUsers(container) {
    if (!state.currentUser || state.currentUser.role !== "admin") {
      container.innerHTML = `<div class="card"><p>Kun administratoren har adgang til denne side.</p></div>`;
      return;
    }

    const pendingUsers = state.profiles.filter((p) => p.role === "pending");
    const activeUsers = state.profiles.filter((p) => p.role !== "pending");

    container.innerHTML = `
      <div class="topbar">
        <div>
          <h1>Brugere & Adgangsstyring</h1>
          <p>Godkend nye trænere før de får adgang til kalender og dokumenter</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px">
        <h3 style="margin-top:0">Afventer godkendelse (${pendingUsers.length})</h3>
        ${
          pendingUsers.length === 0
            ? `<p style="color:var(--text-muted);font-size:14px">Ingen nye brugeranmodninger lige nu.</p>`
            : `<div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Navn</th>
                      <th>E-mail</th>
                      <th>Kobl til trænernavn</th>
                      <th>Handling</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${pendingUsers
                      .map(
                        (u) => `
                        <tr>
                          <td><strong>${escapeHtml(u.full_name)}</strong></td>
                          <td>${escapeHtml(u.email)}</td>
                          <td>
                            <select class="select" id="coach-map-${u.id}" style="width:auto;padding:5px 8px">
                              <option value="">Vælg træner...</option>
                              ${state.coaches
                                .map(
                                  (c) =>
                                    `<option value="${escapeHtml(c.name)}" ${
                                      u.full_name.toLowerCase().includes(c.name.toLowerCase()) ? "selected" : ""
                                    }>${escapeHtml(c.name)}</option>`
                                )
                                .join("")}
                            </select>
                          </td>
                          <td>
                            <div class="controls-row">
                              <button class="btn btn-sm btn-green btn-approve" data-uid="${u.id}">Godkend adgang</button>
                              <button class="btn btn-sm btn-red btn-reject" data-uid="${u.id}">Afvis</button>
                            </div>
                          </td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>`
        }
      </div>

      <div class="card">
        <h3 style="margin-top:0">Registrerede brugere (${activeUsers.length})</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Navn</th>
                <th>E-mail</th>
                <th>Koblet træner</th>
                <th>Status / Rolle</th>
                <th>Handling</th>
              </tr>
            </thead>
            <tbody>
              ${activeUsers
                .map(
                  (u) => `
                  <tr>
                    <td><strong>${escapeHtml(u.full_name)}</strong></td>
                    <td>${escapeHtml(u.email)}</td>
                    <td>${escapeHtml(u.coach_key || "—")}</td>
                    <td>
                      <span class="pill ${u.role === "rejected" ? "pill-RØD" : "pill-GRØN"}">
                        ${u.role === "admin" ? "ADMIN" : u.role === "approved" ? "GODKENDT" : "AFVIST"}
                      </span>
                    </td>
                    <td>
                      ${
                        u.id === state.currentUser.id
                          ? `<span style="font-size:12px;color:var(--text-muted)">Dig selv</span>`
                          : u.role === "rejected"
                          ? `<button class="btn btn-sm btn-green btn-reapprove" data-uid="${u.id}">Giv adgang</button>`
                          : `<button class="btn btn-sm btn-red btn-revoke" data-uid="${u.id}">Fjern adgang</button>`
                      }
                    </td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll(".btn-approve").forEach((btn) => {
      btn.onclick = () => {
        const uid = btn.dataset.uid;
        const mapEl = document.getElementById("coach-map-" + uid);
        approveOrRejectUser(uid, "approved", mapEl ? mapEl.value : "");
      };
    });
    container.querySelectorAll(".btn-reject, .btn-revoke").forEach((btn) => {
      btn.onclick = () => approveOrRejectUser(btn.dataset.uid, "rejected");
    });
    container.querySelectorAll(".btn-reapprove").forEach((btn) => {
      btn.onclick = () => approveOrRejectUser(btn.dataset.uid, "approved");
    });
  }

  // ==================== MODALS & EXPORT ====================
  function openDocumentModal(docId) {
    const doc = state.docs.find((d) => d.id === docId);
    if (!doc) return;
    const root = document.getElementById("modal-root");

    const sections = Array.isArray(doc.sections) && doc.sections.length > 0
      ? doc.sections
      : [{ heading: "Oversigt", body: doc.summary || "Intet indhold tilføjet endnu." }];

    const sectionsHtml = sections
      .map(
        (sec) => `
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
          <h4 style="margin:0 0 8px;font-size:15px">${escapeHtml(sec.heading || "")}</h4>
          ${sec.body ? `<p style="margin:0 0 8px;font-size:14px;line-height:1.55">${escapeHtml(sec.body)}</p>` : ""}
          ${
            Array.isArray(sec.bullets) && sec.bullets.length > 0
              ? `<ul style="margin:6px 0 0;padding-left:18px;font-size:14px;line-height:1.55">
                  ${sec.bullets.map((b) => `<li style="margin-bottom:6px">${escapeHtml(b)}</li>`).join("")}
                 </ul>`
              : ""
          }
        </div>`
      )
      .join("");

    root.innerHTML = `
      <div class="modal-backdrop" id="doc-viewer-backdrop">
        <div class="modal-card" style="max-width:680px;max-height:85vh;overflow-y:auto">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
            <div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
                <span class="pill pill-FERIE">${escapeHtml(doc.category)}</span>
                <span style="font-size:12px;color:var(--text-muted)">Opdateret: ${escapeHtml(doc.updated)}</span>
              </div>
              <h3 style="margin:0;font-size:20px">${escapeHtml(doc.title)}</h3>
            </div>
            <button type="button" class="btn btn-sm" id="btn-close-doc-viewer">Luk</button>
          </div>

          ${doc.summary ? `<p style="margin:12px 0 0;font-size:14px;color:var(--text-muted)">${escapeHtml(doc.summary)}</p>` : ""}
          ${sectionsHtml}

          <div class="controls-row" style="justify-content:flex-end;margin-top:20px;padding-top:14px;border-top:1px solid var(--border)">
            ${
              doc.url
                ? `<a href="${escapeHtml(doc.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Åbn eksternt link ↗</a>`
                : ""
            }
            <button type="button" class="btn btn-primary btn-sm" id="btn-done-doc-viewer">Luk visning</button>
          </div>
        </div>
      </div>
    `;

    const closeModal = () => (root.innerHTML = "");
    document.getElementById("btn-close-doc-viewer").onclick = closeModal;
    document.getElementById("btn-done-doc-viewer").onclick = closeModal;
    document.getElementById("doc-viewer-backdrop").onclick = (e) => {
      if (e.target.id === "doc-viewer-backdrop") closeModal();
    };
  }

  function openNewTrainingModal() {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" id="modal-close-bg">
        <div class="modal-card">
          <h3 style="margin-top:0">Opret ekstra træning eller kampdag</h3>
          <form id="new-tr-form">
            <div class="form-group">
              <label>Dato</label>
              <input class="input" type="date" id="ntr-date" required value="2027-01-09" />
            </div>
            <div class="form-group">
              <label>Titel</label>
              <input class="input" type="text" id="ntr-title" required value="Ekstra træning / Scrimmage" />
            </div>
            <div class="form-group">
              <label>Tidspunkt</label>
              <input class="input" type="text" id="ntr-time" value="10:00 – 13:00" />
            </div>
            <div class="form-group">
              <label>Ansvarlig træner</label>
              <select class="select" id="ntr-resp">
                <option value="Ikke tildelt">Ikke tildelt</option>
                ${state.coaches.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("")}
              </select>
            </div>
            <div class="controls-row" style="justify-content:flex-end;margin-top:16px">
              <button type="button" class="btn" id="btn-cancel-modal">Annuller</button>
              <button type="submit" class="btn btn-primary">Gem træningsdag</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.getElementById("btn-cancel-modal").onclick = () => (root.innerHTML = "");
    document.getElementById("new-tr-form").onsubmit = (e) => {
      e.preventDefault();
      createNewTraining({
        date: document.getElementById("ntr-date").value,
        title: document.getElementById("ntr-title").value,
        time: document.getElementById("ntr-time").value,
        responsible: document.getElementById("ntr-resp").value
      });
      root.innerHTML = "";
    };
  }

  function openNewDocModal() {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <h3 style="margin-top:0">Tilføj trænerdokument</h3>
          <form id="new-doc-form">
            <div class="form-group">
              <label>Titel</label>
              <input class="input" type="text" id="ndoc-title" required placeholder="F.eks. U17 / Senior Drill Katalog" />
            </div>
            <div class="form-group">
              <label>Kategori</label>
              <select class="select" id="ndoc-cat">
                <option value="Organisation">Organisation</option>
                <option value="Klub">Klub</option>
                <option value="Træning">Træning</option>
                <option value="Taktik">Taktik</option>
              </select>
            </div>
            <div class="form-group">
              <label>Kort beskrivelse</label>
              <textarea class="textarea" id="ndoc-sum" rows="2" placeholder="Kort beskrivelse af dokumentet..."></textarea>
            </div>
            <div class="form-group">
              <label>Punkter / brødtekst til visning i appen (én linje pr. punkt)</label>
              <textarea class="textarea" id="ndoc-notes" rows="4" placeholder="Skriv hvert punkt eller afsnit på sin egen linje..."></textarea>
            </div>
            <div class="form-group">
              <label>Eksternt link (valgfrit)</label>
              <input class="input" type="url" id="ndoc-url" placeholder="https://..." />
            </div>
            <div class="controls-row" style="justify-content:flex-end;margin-top:16px">
              <button type="button" class="btn" id="btn-cancel-doc">Annuller</button>
              <button type="submit" class="btn btn-primary">Gem dokument</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.getElementById("btn-cancel-doc").onclick = () => (root.innerHTML = "");
    document.getElementById("new-doc-form").onsubmit = (e) => {
      e.preventDefault();
      addDocument({
        title: document.getElementById("ndoc-title").value,
        category: document.getElementById("ndoc-cat").value,
        summary: document.getElementById("ndoc-sum").value,
        sections: parseNotesToSections(document.getElementById("ndoc-notes").value),
        url: document.getElementById("ndoc-url").value
      });
      root.innerHTML = "";
    };
  }

  function exportYearCsv(year) {
    const rows = state.trainings.filter((t) => t.year === year);
    const header = ["Dato", "År", "Måned", "Titel", "Status", "Ansvarlig", ...state.coaches.map((c) => c.name)];
    const lines = [header.join(";")];
    rows.forEach((t) => {
      const cols = [
        t.date,
        t.year,
        MONTHS_DA[t.month],
        `"${(t.title || "").replace(/"/g, '""')}"`,
        computeTrainingStatus(t),
        `"${(t.responsible || "").replace(/"/g, '""')}"`,
        ...state.coaches.map((c) => (t.attendance || {})[c.name] || "")
      ];
      lines.push(cols.join(";"));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `HRD_Traenerkalender_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`CSV for ${year} downloadet`);
  }

  document.addEventListener("DOMContentLoaded", bootAuth);
})();
