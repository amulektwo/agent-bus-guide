(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const pills = [...document.querySelectorAll('.nav-pill')];
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const progressText = document.getElementById('progressText');
  let currentSlide = 0;

  function goToSlide(idx) {
    currentSlide = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    pills.forEach((p, i) => p.classList.toggle('active', i === currentSlide));
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
    progressText.textContent = `${currentSlide + 1} / ${slides.length}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  pills.forEach((p) => p.addEventListener('click', () => goToSlide(Number(p.dataset.slide))));
  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  // Slide 2: Interactive Seats Data
  const seats = [
    {
      id: 'seat0',
      name: 'Jason (Seat 0)',
      badge: 'BOSS',
      badgeClass: 'status-boss',
      short: 'You rule. Everybody else executes.',
      lane: 'Vision, Rulings, & Final Approvals',
      tools: ['Voice Dictation (iPad)', 'Final Approval Gate', 'Doctrine & Strategy'],
      when: 'You never copy-paste or babysit syncs anymore. Give plain-English direction to Echo (cloud jobs) or Antigravity (Mac/build jobs), and approve high-stakes moves.',
      comms: 'Talk in plain words — one clear goal at a time.'
    },
    {
      id: 'echo',
      name: 'Echo',
      badge: 'LIVE',
      badgeClass: 'status-live',
      short: 'Cloud Orchestrator & Scoreboard Clerk',
      lane: 'Cloud Coordination & Server-Side Verification',
      tools: ['Google Drive API', 'TinyCommand MCP', 'GitHub', 'Hostinger'],
      when: 'Talk to Echo when you want a multi-step cloud/business job dispatched, verified server-side, and logged cleanly on the Agent_Bus scoreboard.',
      comms: 'Writes TASK files into Agent Bus, reads RESULT files directly from the cloud API, and flips TinyCommand rows only after proof lands.'
    },
    {
      id: 'orchestrator',
      name: 'The Orchestrator',
      badge: 'LIVE',
      badgeClass: 'status-live',
      short: 'Strategic Chief & Second Set of Eyes',
      lane: 'Architecture, Planning, & Cross-Seat Rulings',
      tools: ['Long-Horizon Planning', 'Bus Audits', 'Policy & Guardrail Checks'],
      when: 'Use when you want strategic architecture, second-opinion audits, or structured plans before turning the builders loose.',
      comms: 'Audits the Agent_Bus scoreboard and aligns specs with Seat 0 before execution.'
    },
    {
      id: 'antigravity',
      name: 'Antigravity / Neon',
      badge: 'LIVE',
      badgeClass: 'status-live',
      short: 'Mac-Side Builder & Desktop Hands',
      lane: 'Local Mac Execution, Builds, & UI Triggering',
      tools: ['Local Files & Terminal', 'cua-driver (Mac GUI)', 'TinyCommand MCP', 'GHL v2 MCP', '2015 Pro Vault'],
      when: 'Talk to Antigravity for Mac system ops, building code/sites, poking Gemini Desktop via cua-driver, or dispatching MausBot and Muse locally.',
      comms: 'Drives native macOS apps in the background without stealing your cursor and runs verified local commands.'
    },
    {
      id: 'gemini',
      name: 'Gemini Desktop',
      badge: 'VERIFIED',
      badgeClass: 'status-live',
      short: 'Personal Drive Native Worker',
      lane: 'Native Google Drive Read/Write & Personal Workspace',
      tools: ['Personal Google Drive', 'Google Docs Creation', 'Cloud Bus Round-Trip'],
      when: 'Use for tasks touching your personal Google Drive/Docs or heavy document synthesis inside the shared Agent Bus.',
      comms: 'Woken up automatically by Antigravity via cua-driver; reads to-gemini/ and writes RESULT files to to-antigravity/.'
    },
    {
      id: 'muse',
      name: 'Muse / Ember',
      badge: 'VERIFIED',
      badgeClass: 'status-live',
      short: 'Mac Coding Hands (CLI)',
      lane: 'Fast Headless Code Execution on M4 Air',
      tools: ['muse exec --json', '74 Local Skills', 'Read-Only Verified'],
      when: 'Antigravity dispatches Muse for clean, headless coding or file inspection tasks on your M4 Air.',
      comms: 'Verified Tier 1 CLI (exit 0, read-only bus check passed & logged on Agent_Bus).'
    },
    {
      id: 'mausbot',
      name: 'MausBot',
      badge: '202 READY',
      badgeClass: 'status-ready',
      short: 'Chief of Staff Ops Bot (Local Door)',
      lane: 'GNC Ops Intake & Background Missions',
      tools: ['Private Local Supervisor Door', 'Durable Job Reports', 'Idempotent Job Lock'],
      when: 'Send GNC operational briefs through its private Seat 0 supervisor door without polling.',
      comms: 'Dry-run door verified (HTTP 202 Accepted); ready for its first live job.'
    },
    {
      id: 'codex',
      name: 'Codex',
      badge: 'BENCHED',
      badgeClass: 'status-benched',
      short: 'OpenAI Coding Agent (Config Patched)',
      lane: 'Deep Repo Edits & Code Reviews',
      tools: ['codex exec', 'TinyCommand MCP (http_headers fixed)', 'FreeLLMAPI Profile'],
      when: 'Once you make the call on its 402 deactivated workspace (re-login or run on FreeLLMAPI), Codex rejoins Tier 1.',
      comms: 'Config patched & backed up; waiting on your Seat 0 workspace ruling.'
    }
  ];

  const seatGrid = document.getElementById('seatGrid');
  const seatDetail = document.getElementById('seatDetail');

  function renderSeatDetail(seat) {
    seatDetail.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <h3 style="font-size:20px;margin:0;">${seat.name}</h3>
        <span class="status-dot ${seat.badgeClass}">${seat.badge}</span>
      </div>
      <p style="color:var(--gold);font-size:13px;font-weight:600;margin-top:4px;">${seat.lane}</p>
      <div class="detail-section">
        <div class="detail-label">Hands &amp; Access</div>
        <div class="chip-row">${seat.tools.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
      </div>
      <div class="detail-section">
        <div class="detail-label">When to Use This Seat</div>
        <div class="detail-text">${seat.when}</div>
      </div>
      <div class="detail-section">
        <div class="detail-label">How It Connects to the Bus</div>
        <div class="detail-text">${seat.comms}</div>
      </div>
    `;
  }

  seats.forEach((seat, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'seat-btn' + (idx === 0 ? ' selected' : '');
    btn.innerHTML = `
      <div class="seat-top">
        <span class="seat-name">${seat.name}</span>
        <span class="status-dot ${seat.badgeClass}">${seat.badge}</span>
      </div>
      <div class="seat-role">${seat.short}</div>
    `;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seat-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderSeatDetail(seat);
    });
    seatGrid.appendChild(btn);
  });
  renderSeatDetail(seats[0]);

  // Slide 3: Job Flow Simulator
  const simLogs = [
    `<span class="hi">[STEP 01 · SEAT 0]</span> Jason says in plain English:
  "Draft the GNC contractor outreach brief and save it to the shared folder."
<span class="dim">→ Zero copy-paste. Zero formatting. One message to Echo.</span>`,

    `<span class="hi">[STEP 02 · ECHO DISPATCH]</span> Echo creates cloud work order:
  <span class="cy">Drive API</span> → Agent Bus/to-gemini/TASK-20261218-005.md (hop: 1, max_hops: 5)
  <span class="cy">TinyCommand</span> → Agent_Bus Row: Status = <span class="hi">Queued</span> | Owner = Gemini Desktop | Needs Approval = No`,

    `<span class="hi">[STEP 03 · ANTIGRAVITY WAKE + WORKER RUN]</span>
  <span class="cy">cua-driver</span> → Sends 1-line trigger to Gemini Desktop (background, no cursor hijack)
  <span class="ok">Gemini Desktop</span> → Reads TASK-20261218-005.md natively in Drive
  <span class="ok">Gemini Desktop</span> → Writes Agent Bus/to-antigravity/RESULT-20261218-005.md (hop: 2, status: done)`,

    `<span class="hi">[STEP 04 · ECHO SERVER-SIDE VERIFICATION]</span>
  <span class="cy">Drive API</span> → Echo pulls RESULT-20261218-005.md directly from cloud (never trusts local cache)
  <span class="ok">CHECK PASSED</span> → Deliverable matches ask, zero secrets leaked
  <span class="ok">TinyCommand</span> → Row flipped to <span class="ok">Done</span> + Output Link attached → Verdict delivered to Seat 0!`
  ];

  const flowSteps = [...document.querySelectorAll('.flow-step')];
  const simInspector = document.getElementById('simInspector');
  let simIdx = 0;
  let simTimer = null;

  function renderSim(idx) {
    simIdx = idx;
    flowSteps.forEach((el, i) => {
      el.classList.toggle('active', i === idx);
      el.classList.toggle('done', i < idx);
    });
    simInspector.innerHTML = simLogs[idx];
  }

  flowSteps.forEach((el, i) => el.addEventListener('click', () => {
    clearInterval(simTimer);
    renderSim(i);
  }));
  document.getElementById('stepSimBtn').addEventListener('click', () => {
    clearInterval(simTimer);
    renderSim((simIdx + 1) % 4);
  });
  document.getElementById('resetSimBtn').addEventListener('click', () => {
    clearInterval(simTimer);
    renderSim(0);
  });
  document.getElementById('runSimBtn').addEventListener('click', () => {
    clearInterval(simTimer);
    renderSim(0);
    let step = 0;
    simTimer = setInterval(() => {
      step++;
      if (step >= 4) { clearInterval(simTimer); return; }
      renderSim(step);
    }, 1800);
  });
  renderSim(0);

  // Slide 5: Interactive Command Router
  const scenarios = [
    {
      title: 'Run a multi-agent cloud + Drive job',
      who: 'Talk to Echo',
      badge: 'Cloud Orchestrator',
      why: 'Echo holds the Drive API + TinyCommand scoreboard, issues the TASK file, and verifies the RESULT server-side.',
      prompt: 'Echo, create a TASK in Agent Bus for Gemini to draft the Q1 contractor checklist, log it in Agent_Bus, and verify the RESULT when it lands.'
    },
    {
      title: 'Build code, fix Mac, or poke an app',
      who: 'Talk to Antigravity (Neon)',
      badge: 'Mac-Side Builder',
      why: 'Antigravity lives on your M4 Air with local files, Terminal, cua-driver (to wake Gemini Desktop), Muse CLI, and your 2015 Pro vault.',
      prompt: 'Brother, trigger Gemini Desktop via cua-driver to process the latest TASK in Agent Bus/to-gemini/ and let me know when the RESULT lands.'
    },
    {
      title: 'Send a GNC operations mission',
      who: 'Talk to Antigravity → MausBot',
      badge: 'Local Supervisor Door',
      why: 'Antigravity posts a Seat 0 brief straight to MausBot’s private local door with an idempotent job_key and reads its durable report when done.',
      prompt: 'Brother, send a Seat 0 brief to MausBot to audit our GNC plumbing lead follow-ups (no live emails) and report back when status hits done.'
    },
    {
      title: 'Fast headless coding on your Mac',
      who: 'Talk to Antigravity → Muse',
      badge: 'Verified Tier 1 CLI',
      why: 'Antigravity dispatches Muse headlessly and logs the verified output right onto TinyCommand.',
      prompt: 'Brother, dispatch Muse for a read-only code audit on our active repo and log the summary on the Agent_Bus table.'
    },
    {
      title: 'Check status of everything running',
      who: 'Ask Echo or Antigravity',
      badge: 'TinyCommand Agent_Bus',
      why: 'Both Echo and Antigravity read the exact same TinyCommand Agent_Bus table — one glance shows every Queued, In Progress, Needs Approval, and Done item.',
      prompt: 'Pull the current Agent_Bus scoreboard from TinyCommand and tell me what is Done, Blocked, or waiting on my Seat 0 approval.'
    }
  ];

  const scenarioGrid = document.getElementById('scenarioGrid');
  const routerOutput = document.getElementById('routerOutput');

  function renderScenario(sc) {
    routerOutput.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <div>
          <div class="detail-label" style="margin-bottom:4px;">Best Seat to Message</div>
          <h3 style="font-size:22px;margin:0;color:var(--gold);">${sc.who}</h3>
        </div>
        <span class="tag cyan" style="margin:0;">${sc.badge}</span>
      </div>
      <p style="font-size:14.5px;line-height:1.6;color:var(--text-muted);margin-top:12px;">${sc.why}</p>
      <div class="detail-label" style="margin-top:18px;">Sample Voice / Chat Command</div>
      <div class="prompt-box">
        <span id="promptText">${sc.prompt}</span>
        <button class="copy-btn" id="copyBtn" type="button">Copy</button>
      </div>
    `;
    document.getElementById('copyBtn').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(sc.prompt).catch(() => {});
      }
      const b = document.getElementById('copyBtn');
      b.textContent = 'Copied ✓';
      setTimeout(() => { b.textContent = 'Copy'; }, 1400);
    });
  }

  scenarios.forEach((sc, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'scenario-btn' + (i === 0 ? ' active' : '');
    btn.textContent = sc.title;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.scenario-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderScenario(sc);
    });
    scenarioGrid.appendChild(btn);
  });
  renderScenario(scenarios[0]);
  goToSlide(0);
})();
