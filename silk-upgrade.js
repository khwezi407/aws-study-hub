(() => {
  'use strict';
  const root = document.getElementById('main-content'),
    icons = window.labIcons || {};
  if (!root) return;
  const names = {
    'route-53': 'Route 53',
    'cloudfront': 'CloudFront',
    'elastic-load-balancing': 'Application Load Balancer',
    'ec2': 'EC2',
    'rds': 'RDS',
    's3': 'S3',
    'cloudwatch': 'CloudWatch',
    'iam': 'IAM',
    'api-gateway': 'API Gateway',
    'lambda': 'Lambda',
    'dynamodb': 'DynamoDB',
    'sqs': 'SQS'
  };
  const name = k => names[k] || String(k || '').split('-').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(' '),
    supported = ['cloudfront', 'elastic-load-balancing', 'ec2', 'rds', 's3', 'api-gateway', 'lambda', 'dynamodb', 'sqs'];
  const capacities = {
    cloudfront: 1500,
    'elastic-load-balancing': 1000,
    ec2: 180,
    rds: 650,
    s3: 1000,
    'api-gateway': 800,
    lambda: 250,
    dynamodb: 1000,
    sqs: 1000
  };
  const defaults = () => ({
    nodes: [
      ['dns', 'route-53', 48, 10, ''],
      ['cdn', 'cloudfront', 24, 25, ''],
      ['alb', 'elastic-load-balancing', 53, 27, ''],
      ['s3', 's3', 9, 55, ''],
      ['a', 'ec2', 39, 56, 'A'],
      ['b', 'ec2', 66, 56, 'B'],
      ['db', 'rds', 53, 81, 'B'],
      ['cw', 'cloudwatch', 88, 47, ''],
      ['iam', 'iam', 88, 80, '']
    ].map(([id, type, x, y, az]) => ({
      id,
      type,
      x,
      y,
      az
    })),
    edges: [
      ['dns', 'cdn', 'dns'],
      ['cdn', 'alb', 'traffic'],
      ['cdn', 's3', 'traffic'],
      ['alb', 'a', 'traffic'],
      ['alb', 'b', 'traffic'],
      ['a', 'db', 'traffic'],
      ['b', 'db', 'traffic'],
      ['alb', 'cw', 'monitor'],
      ['iam', 'a', 'permission'],
      ['iam', 'b', 'permission']
    ],
    multi: true,
    scale: true
  });
  const missions = window.academyMissions;
  const missionCats = ['Finance & Payments', 'Commerce & Customer Experience', 'Public Good & Connectivity', 'Logistics, Energy & Industry', 'Media & Global Scale', 'Core Architecture Patterns'];
  function missionOptions() {
    return missionCats.map(cat => {
      const ms = missions.filter(m => (m.cat || 'Core Architecture Patterns') === cat);
      return ms.length ? `<optgroup label="${cat}">` + ms.map(m => `<option value="${m.id}">${m.title}</option>`).join('') + `</optgroup>` : '';
    }).join('');
  }
  const catIcons = {'Finance & Payments':'assets/aws-glass-icons/security/shield.webp','Commerce & Customer Experience':'assets/aws-glass-icons/simulator/elastic-load-balancing.webp','Public Good & Connectivity':'assets/aws-glass-icons/networking/api-gateway.webp','Logistics, Energy & Industry':'assets/aws-glass-icons/compute/lambda.webp','Media & Global Scale':'assets/aws-glass-icons/simulator/cloudfront.webp','Core Architecture Patterns':'assets/aws-glass-icons/simulator/route-53.webp'};
  function missionBriefs() {
    return missionCats.map(cat => {
      const ms = missions.filter(m => (m.cat || missionCats[5]) === cat);
      if (!ms.length) return '';
      const ci = catIcons[cat] || '';
      return `<div class="brief-cat"><h4>${ci ? `<img src="${ci}" alt="">` : ''}<span>${esc(cat)}</span></h4><div class="brief-grid">${ms.map(m => { const ic = icons[m.nodes && m.nodes[0] ? m.nodes[0][1] : 'ec2'] || icons.ec2; return `<article class="brief-card"><button data-challenge="${m.id}"><img src="${ic}" alt="">${esc(m.title)}</button><p class="brief-about">${esc(m.brief)}</p></article>`; }).join('')}</div></div>`;
    }).join('');
  }
  let mission = missions[0],
    prediction = null,
    baseline = null,
    trial = null,
    lessonLog = [];
  let graph = defaults(),
    mode = 'simulate',
    selected = null,
    link = null,
    failed = new Set(),
    running = false,
    timer, elapsed = 0,
    total = 0,
    success = 0,
    history = [],
    hint = 0,
    traffic = 240,
    zoom = 1,
    seq = 0,
    lab, canvas, learn;
  const hints = ['Use at least two Availability Zones for fault tolerance.', 'Connect CloudFront to an ALB and S3 origin. DNS is a logical relationship.', 'Place EC2 instances in separate AZs and connect both to the load balancer.', 'Enable Multi-AZ database failover and monitoring.'];
  try {
    const saved = JSON.parse(localStorage.getItem('aws_lab_graph_v2'));
    if (saved && Array.isArray(saved.nodes) && Array.isArray(saved.edges) && saved.nodes.every(n => icons[n.type] && Number.isFinite(n.x) && Number.isFinite(n.y))) {
      graph = saved; /* one-time migration: drop phantom auto-scaled nodes persisted by older builds */
      graph.nodes = graph.nodes.filter(n => !String(n.id).startsWith('scale'));
      graph.edges = graph.edges.filter(e => graph.nodes.some(n => n.id === e[0]) && graph.nodes.some(n => n.id === e[1]))
    }
  } catch {}
  /* autoScaled: ids of EC2 nodes added at runtime by the Auto Scaling simulation.
     They are transient — never persisted to localStorage. */
  const autoScaled = new Set();
  const stripScaled = () => {
    if (autoScaled.size) {
      graph.nodes = graph.nodes.filter(n => !autoScaled.has(n.id));
      graph.edges = graph.edges.filter(e => !autoScaled.has(e[0]) && !autoScaled.has(e[1]));
      autoScaled.clear()
    }
  };
  const save = () => {
    try {
      const persist = autoScaled.size ? {
        ...graph,
        nodes: graph.nodes.filter(n => !autoScaled.has(n.id)),
        edges: graph.edges.filter(e => !autoScaled.has(e[0]) && !autoScaled.has(e[1]))
      } : graph;
      localStorage.setItem('aws_lab_graph_v2', JSON.stringify(persist))
    } catch {}
  };
  const q = s => lab.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  } [c]));
  const active = n => !failed.has(n.id) && (!failed.has('AZ ' + n.az) || !n.az || (n.type === 'rds' && graph.multi && !failed.has('AZ ' + (n.az === 'A' ? 'B' : 'A'))));

  function missionGraph(m) {
    return {
      nodes: m.nodes.map(([id, type, x, y, az]) => ({
        id,
        type,
        x,
        y,
        az
      })),
      edges: m.edges.map(e => e.slice()),
      multi: !!m.multi,
      scale: !!m.scale
    }
  }

  function checkRule(rule) {
    const by = id => graph.nodes.find(n => n.id === id);
    if (rule === 'az') return ['A', 'B'].every(az => graph.nodes.some(n => n.type === 'ec2' && n.az === az));
    if (rule === 'balance') return new Set(graph.edges.filter(e => e[2] === 'traffic' && by(e[0])?.type === 'elastic-load-balancing' && by(e[1])?.type === 'ec2').map(e => e[1])).size >= 2;
    if (rule === 'multi') return graph.multi && graph.nodes.some(n => n.type === 'rds');
    if (['monitor', 'permission', 'dns'].includes(rule)) return graph.edges.some(e => e[2] === rule && by(e[0]) && by(e[1]));
    const [a, b] = rule.split(':');
    return graph.edges.some(e => e[2] === 'traffic' && by(e[0])?.type === a && by(e[1])?.type === b)
  }

  function lesson() {
    if (!lab?.isConnected) return;
    const el = q('[data-lesson]');
    if (!el) return;
    const last = history.at(-1);
    el.innerHTML = `<div class="al-gold">◈ Architect's learning cycle <small>Predict · Test · Explain</small></div><h3>${mission.title}</h3><p>${mission.brief}</p><div class="academy-question"><b>Predict before testing</b><p>${mission.question}</p>${mission.choices.map((c,i)=>`<button data-predict="${i}" class="${prediction===i?'active':''}">${c}</button>`).join('')}${prediction===null?'':`<p class="${prediction===mission.answer?'al-green':''}">${prediction===mission.answer?'Correct.':'Reconsider your prediction.'} ${mission.explain}</p>`}</div><div class="academy-actions"><button data-lesson-action="baseline" ${!last||failed.size?'disabled':''}>Capture healthy baseline</button><button data-lesson-action="challenge" ${!baseline?'disabled':''}>Inject mission failure</button><button data-lesson-action="trial" ${!last||!baseline||!failed.size?'disabled':''}>Capture failure result</button><button data-lesson-action="restore">Restore resources</button></div><div class="academy-compare"><div><small>Baseline served</small><strong>${baseline?baseline.ok+'/'+baseline.traffic:'—'}</strong></div><div><small>Failure served</small><strong>${trial?trial.ok+'/'+trial.traffic:'—'}</strong></div></div>${trial&&baseline?`<p>Delivery changed by ${((trial.ok/trial.traffic-baseline.ok/baseline.traffic)*100).toFixed(1)} percentage points. ${trial.ok<trial.traffic?'Inspect the failed path and remaining capacity.':'The remaining modeled path has sufficient capacity.'}</p>`:''}<p><b>Exam connection:</b> ${mission.concept}</p><p><b>Evidence:</b> ${mission.checks.filter(c=>checkRule(c[1])).length}/${mission.checks.length} architecture checks · ${prediction===mission.answer?'knowledge check passed':'knowledge check pending'} · ${trial?'failure experiment recorded':'experiment pending'}</p><div class="academy-log">${lessonLog.slice(-5).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`
  }

  function stop() {
    running = false;
    clearInterval(timer)
  }

  function resetMetrics() {
    stop();
    elapsed = total = success = 0;
    history = [];
    failed.clear();
    stripScaled()
  }

  function paths() {
    const by = new Map(graph.nodes.map(n => [n.id, n]));
    const out = id => graph.edges.filter(e => e[0] === id && e[2] === 'traffic').map(e => by.get(e[1])).filter(n => n && active(n) && supported.includes(n.type));
    const walk = (n, seen = []) => {
      if (seen.includes(n.id) || !active(n)) return [];
      let next = out(n.id);
      if (!next.length) return ['s3', 'rds', 'dynamodb', 'sqs', 'lambda', 'ec2'].includes(n.type) && !graph.edges.some(e => e[0] === n.id && e[2] === 'traffic') ? [
        [n]
      ] : [];
      return next.flatMap(m => walk(m, [...seen, n.id]).map(p => [n, ...p]))
    };
    return graph.nodes.filter(n => ['cloudfront', 'api-gateway', 'elastic-load-balancing'].includes(n.type) && !graph.edges.some(e => e[1] === n.id && e[2] === 'traffic')).flatMap(n => walk(n))
  }

  function tick() {
    elapsed++;
    let p = paths(),
      remaining = new Map(graph.nodes.map(n => [n.id, (capacities[n.type] || 0)])),
      ok = 0;
    for (let i = 0; i < traffic; i++) {
      let candidates = p.filter(a => a.every(n => remaining.get(n.id) > 0));
      if (!candidates.length) break;
      let a = candidates[i % candidates.length];
      a.forEach(n => remaining.set(n.id, remaining.get(n.id) - 1));
      ok++
    }
    if (graph.scale && ok < traffic && elapsed % 5 === 0 && graph.nodes.length < 30) {
      const a = graph.nodes.find(n => n.type === 'ec2' && active(n));
      if (a) {
        const id = 'scale' + Date.now();
        autoScaled.add(id);
        graph.nodes.push({
          ...a,
          id,
          x: Math.min(77, a.x + 8),
          y: Math.min(72, a.y + 9)
        });
        graph.edges.filter(e => e[0] === a.id || e[1] === a.id).slice().forEach(e => graph.edges.push(e.map((v, i) => i < 2 && v === a.id ? id : v)));
        draw()
      }
    }
    total += traffic;
    success += ok;
    history.push({
      traffic,
      ok,
      latency: ok ? Math.round(22 + Math.max(...p.map(a => a.length), 1) * 12 + 60 * ok / Math.max(1, graph.nodes.filter(n => n.type === 'ec2' && active(n)).length * 180)) : 0
    });
    if (history.length > 45) history.shift();
    metrics()
  }

  function metrics() {
    if (!lab?.isConnected) return;
    const last = history.at(-1);
    q('[data-run]').textContent = running ? 'Ⅱ Pause' : '▷ Run Simulation';
    q('[data-clock]').textContent = String(Math.floor(elapsed / 60)).padStart(2, '0') + ':' + String(elapsed % 60).padStart(2, '0');
    q('[data-state]').textContent = running ? '● Running' : '● ' + (elapsed ? 'Paused' : 'Ready');
    q('[data-state]').classList.toggle('al-green', running);
    q('[data-latency]').textContent = last?.ok ? last.latency + ' ms' : '—';
    q('[data-avail]').textContent = total ? (success / total * 100).toFixed(2) + '%' : '—';
    q('[data-errors]').textContent = total ? ((total - success) / total * 100).toFixed(2) + '%' : '—';
    q('[data-event]').textContent = failed.size ? 'Simulated failure: ' + [...failed].map(id => id.startsWith('AZ ') ? id : name(graph.nodes.find(n => n.id === id)?.type)).join(', ') : last && last.ok < last.traffic ? 'Service degraded' : 'No injected failure';
    q('[data-event-detail]').textContent = last ? `${last.ok} / ${last.traffic} requests served in last tick. ${last.ok===last.traffic?'Capacity sufficient.':'Requests dropped: unavailable route or capacity limit.'}` : 'Run the simulation to measure request delivery.';
    q('.al-alert').classList.toggle('bad', failed.size > 0 || !!last && last.ok < last.traffic);
    let max = Math.max(traffic, ...history.map(h => h.traffic), 1);
    q('.al-chart path').setAttribute('d', history.map((h, i) => `${i?'L':'M'}${12+i*276/44} ${110-h.ok/max*95}`).join(' '));
    lab.classList.toggle('al-running', running);
    lesson()
  }

  function objectives() {
    if (mission) {
      let checks = mission.checks.map(c => checkRule(c[1]));
      q('[data-objectives]').innerHTML = mission.checks.map((c, i) => `<li class="${checks[i]?'done':''}">${checks[i]?'✓':'○'} ${c[0]}</li>`).join('');
      q('[data-count]').textContent = checks.filter(Boolean).length + '/' + checks.length;
      return
    }
    let a = graph.nodes.filter(n => n.type === 'ec2'),
      has = k => graph.nodes.some(n => n.type === k),
      linked = (k, l) => graph.edges.some(e => graph.nodes.find(n => n.id === e[0])?.type === k && graph.nodes.find(n => n.id === e[1])?.type === l);
    let checks = [a.some(n => n.az === 'A') && a.some(n => n.az === 'B'), linked('elastic-load-balancing', 'ec2') && a.filter(n => graph.edges.some(e => e[1] === n.id && graph.nodes.find(m => m.id === e[0])?.type === 'elastic-load-balancing')).length >= 2, has('cloudfront') && linked('cloudfront', 's3'), has('rds') && graph.multi && linked('ec2', 'rds'), has('cloudwatch') && has('iam') && graph.edges.some(e => e[2] === 'monitor') && graph.edges.some(e => e[2] === 'permission')];
    q('[data-objectives]').innerHTML = ['Deploy compute across two AZs', 'Load balance multiple instances', 'Configure CDN and static origin', 'Connect Multi-AZ database', 'Add monitoring and IAM relationships'].map((t, i) => `<li class="${checks[i]?'done':''}">${checks[i]?'✓':'○'} ${t}</li>`).join('');
    q('[data-count]').textContent = checks.filter(Boolean).length + '/5'
  }
  let undoStack = [],
    redoStack = [],
    notice = "",
    edgeIndex = null,
    incoming = false;
  const snapshot = () => JSON.stringify(graph);

  function checkpoint() {
    stripScaled();
    resetMetrics();
    baseline = trial = null;
    undoStack.push(snapshot());
    if (undoStack.length > 60) undoStack.shift();
    redoStack = []
  }

  function restoreStack(from, to) {
    if (!from.length) return;
    to.push(snapshot());
    graph = JSON.parse(from.pop());
    selected = link = null;
    resetMetrics();
    baseline = trial = null;
    save();
    draw()
  }

  function connectNodes(a, b) {
    if (incoming) {
      [a, b] = [b, a];
      incoming = false
    }
    if (!a || !b || a === b) return;
    let kind = q("[data-kind]").value;
    if (graph.edges.some(e => e[0] === a && e[1] === b && e[2] === kind)) {
      notice = "Connection already exists";
      return
    }
    checkpoint();
    graph.edges.push([a, b, kind]);
    notice = "Connected " + name(graph.nodes.find(n => n.id === a).type) + " → " + name(graph.nodes.find(n => n.id === b).type);
    link = null;
    save()
  }

  function toolbar() {
    const t = q('.al-tools');
    if (!t) return;
    const ce = q('[data-canvas-edge]');
    const valid = ce.value !== '' && !!graph.edges[+ce.value];
    for (const b of t.querySelectorAll('[data-builder]')) {
      const k = b.dataset.builder;
      b.disabled = ['reverse', 'disconnect'].includes(k) ? !valid : ['connect', 'incoming'].includes(k) ? !selected : k === 'cancel' ? !link : false;
      b.classList.toggle('active', !!link && ((k === 'incoming' && incoming) || (k === 'connect' && !incoming)));
    }
    let status = t.querySelector('[data-tool-status]');
    if (!status) {
      status = document.createElement('div');
      status.dataset.toolStatus = '';
      status.setAttribute('role', 'status');
      t.append(status)
    }
    status.textContent = link ? (incoming ? 'Choose source → ' : 'Choose destination ← ') + name(graph.nodes.find(n => n.id === link)?.type || '') : notice || (selected ? 'Selected: ' + name(graph.nodes.find(n => n.id === selected)?.type || '') : 'Select a service or connection');
  }

  function inspector() {
    toolbar();
    const el = q("[data-inspector]");
    if (!el) return;
    let n = graph.nodes.find(n => n.id === selected);
    el.innerHTML = `<div class="al-gold">◈ Service inspector</div><p role="status">${esc(notice|| (link?"Choose destination service":"Click any service to inspect or edit it."))}</p><div class="builder-actions"><button data-builder="undo" ${undoStack.length?"":"disabled"}>↶ Undo</button><button data-builder="redo" ${redoStack.length?"":"disabled"}>↷ Redo</button></div>${n?`<h3>${esc(name(n.type))}</h3><div class="builder-actions"><button data-builder="connect">＋ Connect to…</button><button data-builder="duplicate">Duplicate</button><button data-builder="delete">Delete</button></div><label>Relationship <select data-builder-kind>${["traffic","dns","monitor","permission"].map(k=>`<option ${q("[data-kind]").value===k?"selected":""}>${k}</option>`).join("")}</select></label><label>Availability Zone <select data-builder-az><option value="">None</option>${["A","B"].map(a=>`<option ${n.az===a?"selected":""}>${a}</option>`).join("")}</select></label><label>Replace service <input data-replace-search placeholder="Search alternatives"><select data-replace>${Object.keys(icons).sort((a,b)=>name(a).localeCompare(name(b))).map(k=>`<option value="${k}" ${k===n.type?"selected":""}>${esc(name(k))}</option>`).join("")}</select></label><button data-builder="replace">Replace selected service</button><small>Replacement retains connections; verify compatibility before simulation.</small><h4>Connections</h4>${graph.edges.map((e,i)=>e.slice(0,2).includes(n.id)?`<div class="builder-edge"><span>${esc(name(graph.nodes.find(x=>x.id===e[0])?.type))} → ${esc(name(graph.nodes.find(x=>x.id===e[1])?.type))} · ${e[2]}</span><button data-remove-edge="${i}" aria-label="Remove connection">×</button></div>`:"").join("")||"<p class=builder-warning>Disconnected. Use Connect to… or drag the + handle.</p>"}${n.type==="s3"&&!graph.edges.some(e=>e[1]===n.id)&&graph.nodes.some(x=>x.type==="cloudfront")?`<button data-builder="suggest">Connect CloudFront → S3</button>`:""}`:""}`;
  }

  function draw() {
    if (!lab?.isConnected) return;
    q("[data-multi]").checked = !!graph.multi;
    q("[data-scale]").checked = !!graph.scale;
    const map = new Map(graph.nodes.map(n => [n.id, n]));
    const liveEdges = new Set(paths().flatMap(p => p.slice(1).map((n, i) => p[i].id + '|' + n.id)));
    canvas.innerHTML = `<div class="al-vpc"><b>VPC · 10.0.0.0/16</b><div class="al-az a">AZ – A · private</div><div class="al-az b">AZ – B · private</div></div><svg class="al-links" viewBox="0 0 1000 600" preserveAspectRatio="none"><defs><marker id="al-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#83d7ff"/></marker></defs>${graph.edges.map((e,i)=>{let a=map.get(e[0]),b=map.get(e[1]);if(!a||!b)return '';let x=a.x*10,y=a.y*6,X=b.x*10,Y=b.y*6,d=`M${x} ${y} C${x} ${(y+Y)/2} ${X} ${(y+Y)/2} ${X} ${Y}`;return `<path data-edge-index="${i}" marker-end="url(#al-arrow)" class="al-wire ${e[2]} ${!active(a)||!active(b)?'offline':''}" d="${d}"/><path class="al-pulse ${e[2]} ${!active(a)||!active(b)||!liveEdges.has(a.id+'|'+b.id)?'offline':''}" d="${d}"/>`}).join('')}</svg>${graph.nodes.map(n=>`<button class="al-node ${!graph.edges.some(e=>e.slice(0,2).includes(n.id))?'disconnected':''} ${selected===n.id?'selected':''} ${active(n)?'':'offline'}" data-node="${esc(n.id)}" style="left:${n.x}%;top:${n.y}%" title="${esc(name(n.type))} ${n.az?'AZ '+n.az:''}"><img draggable="false" src="${['route-53','cloudfront','elastic-load-balancing','ec2','rds','s3','cloudwatch','iam'].includes(n.type)?'assets/aws-glass-icons/simulator/'+n.type+'.webp':icons[n.type]}" alt=""><span>${esc(name(n.type))}${n.az?`<small>AZ ${n.az}${n.type==='rds'&&graph.multi?' · Multi-AZ':''}</small>`:''}</span><i class="builder-handle" data-handle="${esc(n.id)}" title="Drag to connect">+</i></button>`).join('')}`;
    canvas.style.transform = `scale(${zoom})`;
    objectives();
    q('[data-selection]').textContent = selected ? name(map.get(selected)?.type || '') : 'Select a node';
    const previousFailure = q('[data-failure]').value;
    q('[data-failure]').innerHTML = '<option value="AZ A">Availability Zone A</option><option value="AZ B">Availability Zone B</option>' + graph.nodes.map(n => `<option value="${esc(n.id)}">${esc(name(n.type))} ${n.az?'AZ '+n.az:''}</option>`).join('');
    if ([...q('[data-failure]').options].some(o => o.value === previousFailure)) q('[data-failure]').value = previousFailure;
    const ce = q("[data-canvas-edge]"),
      old = ce.value;
    ce.innerHTML = '<option value="">Choose relationship</option>' + graph.edges.map((e, i) => `<option value="${i}">${esc(name(map.get(e[0])?.type))} → ${esc(name(map.get(e[1])?.type))} (${e[2]})</option>`).join("");
    if ([...ce.options].some(o => o.value === old)) ce.value = old;
    else ce.value = "";
    if (selected && ce.value === "") {
      const ix = graph.edges.findIndex(e => e.slice(0, 2).includes(selected));
      if (ix >= 0) ce.value = String(ix)
    }
    inspector();
    metrics()
  }

  function mount() {
    if (typeof currentTab !== 'undefined' && !['universe', 'architecture lab'].includes(currentTab)) return;
    if (!root.querySelector('.service-card') || root.querySelector('.al-shell')) return;
    stop();
    learn = document.createElement('div');
    learn.className = 'al-learn';
    while (root.firstChild) learn.append(root.firstChild);
    root.append(learn);
    const learnIntro = document.createElement('div');
    learnIntro.className = 'al-panel';
    learnIntro.innerHTML = '<div class="al-gold">▤ Service job cards <small>CLF hooks now, SA decisions later</small></div><p>For every service below, ask three questions: <b>What job does it do? When would I NOT use it? What are its cost and security knobs?</b> A Solutions Architect is hired for those three answers, not for memorising names. Start with the job, then the trap, then the knob.</p>';
    learn.prepend(learnIntro);
    learn.querySelectorAll('.service-card').forEach(c => {
      let h = c.firstElementChild,
        k = h?.lastElementChild?.textContent.toLowerCase().replace(/^(amazon|aws)\s+/, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
      if (icons[k]) {
        let img = document.createElement('img');
        img.src = icons[k];
        img.alt = '';
        img.className = 'silk-service-icon';
        h.firstElementChild.replaceWith(img)
      }
    });
    lab = document.createElement('section');
    lab.className = 'al-shell';
    lab.innerHTML = `<div class="al-crumb">‹ Architecture Lab　 /　 Mission: High Availability Web Application</div><header class="al-head"><div><h1>Architecture Lab</h1><p>Start from a business problem, design the architecture, then run it, break it, and explain your trade-offs.</p></div><nav>${['design','simulate','academy','learn'].map(m=>`<button data-mode="${m}">${m==='design'?'◇':m==='simulate'?'▷':m==='academy'?'◈':'▤'} ${m[0].toUpperCase()+m.slice(1)}</button>`).join('')}</nav></header><div class="al-work"><section class="al-panel" data-challenges><div class="al-gold">◈ Enterprise Challenge Briefs <small>Business problem first · services second</small></div><h3>Think like a Solutions Architect: big picture first</h3><p><b>Frame every problem in 5 lines before touching any service:</b> 1 · Goal - what business outcome must happen? &nbsp;2 · Users + journey - who, from where, on what device/network? &nbsp;3 · Data - where it is born, how sensitive, how fresh must it be? &nbsp;4 · Constraints - budget, compliance, connectivity, deadlines &nbsp;5 · Success metric + failure plan. Then choose services whose job matches each line, and be ready to defend the cost, security and failure trade-offs. Pick a mission card below - each one loads its own architecture.</p>${missionBriefs()}<p><b>Your challenge, every brief:</b> predict what breaks, run it, inject the failure, fix the design, then explain your trade-offs in one paragraph: what you chose, what it costs, how it fails, and what you would do with 10x more budget. <b>Your path:</b> CLF-C02 finish line first (Roadmap) → these briefs for problem framing → AWS Certified Solutions Architect – Associate next year (secure, resilient, high-performing, cost-optimized - verify current weightings in the official SAA guide). Aim one mission per week.</p></section><div class="academy-mission-bar"><label>Learning mission <select data-mission>${missionOptions()}</select></label><button data-lesson-action="load">Load mission architecture</button><small>Loading replaces the current diagram instantly - your previous diagram stays one Undo step away (Service inspector).</small></div><div class="al-library"><div class="al-library-head"><div><b>Service library</b><small>Choose a service to add to your architecture</small></div><input data-search placeholder="Search AWS services…" aria-label="Search services"><select data-category aria-label="Filter category"><option value="">All categories</option>${[...new Set(Object.values(icons).map(p=>p.split('/').at(-2)))].sort().map(c=>`<option>${c}</option>`).join('')}</select></div><div class="al-library-grid" data-library></div></div><div class="al-design"><label>Add service <select data-add>${Object.keys(icons).sort().map(k=>`<option value="${k}">${name(k)}</option>`).join('')}</select></label><button data-action="add">＋ Add</button><button data-action="connect">Connect</button><select data-kind><option value="traffic">Traffic</option><option value="dns">DNS</option><option value="monitor">Monitoring</option><option value="permission">Permission</option></select><button data-action="delete">Delete node</button><button data-action="unlink">Remove links</button><select data-az><option value="">No AZ</option><option>A</option><option>B</option></select><button data-action="az">Set AZ</button><label><input type="checkbox" data-multi> Multi-AZ DB</label><label><input type="checkbox" data-scale> Auto Scaling</label><button data-action="template">Restore template</button><button data-action="blank">Blank canvas</button><span data-selection></span><small>Drag nodes to position. Select a source, press Connect, then select a destination. Unsupported services are diagram-only.</small></div><div class="al-grid"><div class="al-scene"><div class="al-tools"><button data-tools-toggle aria-expanded="false" title="Canvas tools">☰ Tools</button><button data-action="zoom-in" aria-label="Zoom in">＋</button><button data-action="zoom-out" aria-label="Zoom out">−</button><button data-action="fit">Fit</button><button data-builder="connect" title="Select source then destination">Connect →</button><button data-builder="incoming" title="Select destination then source">← Connect</button><button data-builder="reverse" title="Reverse selected relationship">Reverse</button><button data-builder="disconnect" title="Remove selected relationship">Disconnect</button><select data-canvas-edge aria-label="Select relationship"></select><select data-canvas-kind aria-label="Relationship type"><option value="traffic">Traffic</option><option value="dns">DNS</option><option value="monitor">Monitoring</option><option value="permission">Permission</option></select><button data-builder="cancel">Cancel</button></div><div class="al-viewport"><div class="al-canvas"></div></div><div class="al-legend">━ Traffic　 ··· DNS / monitoring / permissions　 <span>● Failed</span></div></div><aside><div class="al-panel"><div class="al-gold">◈ Learning Mission <small>Intermediate</small></div><h3 data-mission-title>${mission.title}</h3><p data-mission-brief>${mission.brief}</p><hr><b>Objectives (<span data-count></span>)</b><ul data-objectives></ul></div><div class="al-panel"><div class="al-gold">✧ Hints</div><p data-hint>${hints[0]}</p><button data-action="hint">Show Next Hint</button></div><div class="al-panel builder-inspector" data-inspector></div></aside></div><div class="al-controls"><button class="al-primary" data-run>▷ Run Simulation</button><button data-action="reset">⟳ Reset</button><span>Simulation: <b data-clock>00:00</b></span><span data-state>● Ready</span><label>Traffic <input type="range" min="40" max="1000" step="20" value="240" data-traffic><output>240/s</output></label><select data-failure></select><button data-action="fail">Inject / restore failure</button></div><div class="al-output al-panel"><h3>◈ Simulation Output <small>Educational model · not live AWS</small></h3><div class="al-results"><div class="al-chart"><b>Successful requests / sec</b><svg viewBox="0 0 300 120"><path d="" fill="none" stroke="#63cfff" stroke-width="2"/></svg></div>${[['Latency','latency'],['Availability','avail'],['Errors','errors']].map(([t,k])=>`<div class="al-metric"><small>${t}</small><strong data-${k}>—</strong></div>`).join('')}<div class="al-alert"><b data-event>Infrastructure available</b><p data-event-detail></p></div></div></div><section class="al-panel academy-lesson" data-lesson></section></div>`;
    root.prepend(lab);
    const academy = window.createAcademyLabs({
      getGraph: () => graph,
      getHistory: () => history,
      getMission: () => mission,
      icons,
      esc,
      onNavigate: switchMode
    });
    lab.querySelector('.al-work').prepend(academy);
    academy.hidden = true;
    canvas = q('.al-canvas');
    const viewport = canvas.closest('.al-viewport') || canvas.parentElement;

    function library() {
      let term = q('[data-search]').value.toLowerCase(),
        cat = q('[data-category]').value;
      q('[data-library]').innerHTML = Object.entries(icons).filter(([k, p]) => (name(k).toLowerCase().includes(term) || k.includes(term)) && (!cat || p.split('/').at(-2) === cat)).map(([k, p]) => `<button data-service="${k}" title="${supported.includes(k)?'Traffic model available':'Design only'}"><img src="${p}" alt=""><span>${name(k)}</span><small>${supported.includes(k)?'Simulated':'Design'}</small></button>`).join('') || '<p>No matching services.</p>'
    }
    q('[data-search]').oninput = library;
    q('[data-category]').onchange = library;
    library();
    q('[data-multi]').checked = graph.multi;
    q('[data-scale]').checked = graph.scale;

    function switchMode(m) {
      mode = m;
      stop();
      link = null;
      incoming = false;
      notice = "";
      lab.dataset.mode = m;
      learn.hidden = m !== 'learn';
      q('.al-work').hidden = m === 'learn';
      academy.hidden = m !== 'academy';
      for (const child of q('.al-work').children) {
        if (child !== academy) child.hidden = m === 'academy' && !child.classList.contains('al-grid') && !child.classList.contains('al-controls')
      }
      if (m === 'academy') academy.refresh?.();
      lab.querySelectorAll('[data-mode]').forEach(b => {
        b.classList.toggle('active', b.dataset.mode === m);
        b.setAttribute('aria-pressed', b.dataset.mode === m)
      });
      draw()
    }
    lab.addEventListener('click', e => {
      let b = e.target.closest('button');
      if (!b || b.closest('.academy-labs')) return;
      if (b.dataset.removeEdge !== undefined) {
        checkpoint();
        graph.edges.splice(+b.dataset.removeEdge, 1);
        save();
        draw();
        return
      }
      if (b.dataset.builder) {
        let n = graph.nodes.find(n => n.id === selected);
        switch (b.dataset.builder) {
          case 'undo':
            return restoreStack(undoStack, redoStack);
          case 'redo':
            return restoreStack(redoStack, undoStack);
          case 'incoming':
          case 'connect':
            if (!selected) {
              notice = "Select a service first";
              inspector();
              return
            }
            incoming = b.dataset.builder === "incoming";
            link = selected;
            notice = incoming ? 'Select the source service on the canvas' : 'Select the destination service on the canvas';
            inspector();
            return;
          case 'cancel':
            link = null;
            incoming = false;
            notice = 'Connection cancelled';
            draw();
            return;
          case 'reverse':
          case 'disconnect': {
            let i = q('[data-canvas-edge]').value;
            if (i === '' || !graph.edges[+i]) {
              notice = 'Select a relationship first';
              inspector();
              return
            }
            let edge = graph.edges[+i];
            if (b.dataset.builder === 'reverse' && graph.edges.some((e, j) => j !== +i && e[0] === edge[1] && e[1] === edge[0] && e[2] === edge[2])) {
              notice = 'Reverse relationship already exists';
              inspector();
              return
            }
            checkpoint();
            if (b.dataset.builder === 'reverse')[edge[0], edge[1]] = [edge[1], edge[0]];
            else graph.edges.splice(+i, 1);
            notice = b.dataset.builder === 'reverse' ? 'Flow reversed' : 'Relationship disconnected';
            q("[data-canvas-edge]").value = "";
            break
          }
          case 'replace':
            if (!n) return;
            checkpoint();
            n.type = q('[data-replace]').value;
            notice = 'Service replaced. Review retained relationships.';
            break;
          case 'duplicate':
            if (!n || graph.nodes.length >= 30) return;
            checkpoint();
            selected = 'n' + Date.now() + seq++;
            graph.nodes.push({
              ...n,
              id: selected,
              x: Math.min(90, n.x + 8),
              y: Math.min(90, n.y + 8)
            });
            break;
          case 'delete':
            q('[data-action=delete]').click();
            return;
          case 'suggest':
            q('[data-kind]').value = 'traffic';
            connectNodes(graph.nodes.find(x => x.type === 'cloudfront').id, selected);
            break
        }
        save();
        draw();
        return
      }
      if (b.hasAttribute('data-predict')) {
        prediction = +b.dataset.predict;
        lesson();
        return
      }
      if (b.dataset.lessonAction) {
        switch (b.dataset.lessonAction) {
          case 'load':
            checkpoint();
            mission = missions.find(m => m.id === q('[data-mission]').value) || missions[0];
            const crumbEl = lab.querySelector('.al-crumb');
            if (crumbEl) crumbEl.textContent = '‹ Architecture Lab　 /　 Mission: ' + mission.title;
            graph = missionGraph(mission);
            resetMetrics();
            prediction = baseline = trial = null;
            lessonLog = [];
            traffic = mission.traffic;
            q('[data-traffic]').value = traffic;
            q('output').textContent = traffic + '/s';
            q('[data-multi]').checked = graph.multi;
            q('[data-scale]').checked = graph.scale;
            hint = 0;
            q('[data-hint]').textContent = mission.id === 'ha' ? hints[0] : mission.concept;
            q('[data-mission-title]').textContent = mission.title;
            q('[data-mission-brief]').textContent = mission.brief;
            selected = null;
            notice = 'Loaded: ' + mission.title + ' - press Run Simulation, then Inject failure.';
            lab.querySelectorAll('[data-challenge]').forEach(b => b.classList.toggle('al-primary', b.dataset.challenge === mission.id));
            save();
            draw();
            lab.querySelector('.al-scene')?.scrollIntoView({block:'center',behavior:'auto'});
            break;
          case 'baseline':
            if (history.length && !failed.size) {
              baseline = {
                ...history.at(-1)
              };
              trial = null;
              lessonLog.push('Healthy baseline captured.')
            }
            break;
          case 'challenge':
            if (!baseline || !graph.nodes.some(n => n.id === mission.fail)) {
              lessonLog.push('Load the mission template before injecting its predefined failure.');
              break
            }
            failed.add(mission.fail);
            history = [];
            lessonLog.push('Injected failure: ' + name(graph.nodes.find(n => n.id === mission.fail).type));
            draw();
            break;
          case 'trial':
            if (history.length && failed.size && baseline) {
              trial = {
                ...history.at(-1)
              };
              lessonLog.push('Failure measurement captured.')
            }
            break;
          case 'restore':
            failed.clear();
            history = [];
            lessonLog.push('Resources restored. Run again to verify recovery.');
            draw();
            break
        }
        lesson();
        return
      }
      if (b.dataset.mode) return switchMode(b.dataset.mode);
      if (b.hasAttribute('data-tools-toggle')) {
        const tools = b.closest('.al-tools');
        const open = tools?.classList.toggle('open');
        b.setAttribute('aria-expanded', String(!!open));
        return;
      }
      if (b.dataset.challenge) {
        const sel = q('[data-mission]');
        if (sel) sel.value = b.dataset.challenge;
        q('[data-lesson-action="load"]')?.click();
        return
      }
      if (b.dataset.service) {
        q('[data-add]').value = b.dataset.service;
        q('[data-action=add]').click();
        return
      }
      if (b.dataset.node) {
        let id = b.dataset.node;
        if (link && link !== id) {
          connectNodes(link, id);
          link = null;
          incoming = false
        }
        selected = id;
        notice = link ? notice : "Selected " + name(graph.nodes.find(n => n.id === id)?.type || "");
        q("[data-canvas-edge]").value = "";
        draw();
        return
      }
      if (b.hasAttribute('data-run')) {
        running = !running;
        clearInterval(timer);
        if (running) {
          tick();
          timer = setInterval(() => {
            if (!lab.isConnected) return stop();
            tick()
          }, 1000)
        }
        return metrics()
      }
      if (['add', 'delete', 'unlink', 'az', 'blank', 'template'].includes(b.dataset.action)) checkpoint();
      switch (b.dataset.action) {
        case 'add':
          if (graph.nodes.length >= 30) {
            q('[data-selection]').textContent = '30 resource limit reached';
            return;
          }
          selected = 'n' + Date.now() + seq++;
          graph.nodes.push({
            id: selected,
            type: q('[data-add]').value,
            x: 15 + (graph.nodes.length % 5) * 16,
            y: 18 + (Math.floor(graph.nodes.length / 5) % 4) * 20,
            az: ''
          });
          break;
        case 'connect':
          if (selected) {
            incoming = false;
            link = selected;
            q('[data-selection]').textContent = 'Select destination';
          } else q('[data-selection]').textContent = 'Select a source node first';
          return;
        case 'delete':
          graph.nodes = graph.nodes.filter(n => n.id !== selected);
          graph.edges = graph.edges.filter(e => !e.slice(0, 2).includes(selected));
          selected = null;
          break;
        case 'unlink':
          graph.edges = graph.edges.filter(e => !e.slice(0, 2).includes(selected));
          break;
        case 'az': {
          let n = graph.nodes.find(n => n.id === selected);
          if (n) n.az = q('[data-az]').value;
          break
        }
        case 'blank':
          graph = {
            nodes: [],
            edges: [],
            multi: false,
            scale: false
          };
          selected = null;
          resetMetrics();
          q('[data-multi]').checked = false;
          q('[data-scale]').checked = false;
          break;
        case 'template':
          graph = defaults();
          selected = null;
          resetMetrics();
          q('[data-multi]').checked = graph.multi;
          q('[data-scale]').checked = graph.scale;
          break;
        case 'reset':
          resetMetrics();
          baseline = trial = prediction = null;
          lessonLog = [];
          lesson();
          break;
        case 'fail': {
          let id = q('[data-failure]').value;
          if (!id) break;
          failed.has(id) ? failed.delete(id) : failed.add(id);
          if (running) tick();
          break
        }
        case 'hint':
          q('[data-hint]').textContent = mission.id === 'ha' ? hints[++hint % hints.length] : [mission.concept, mission.explain, mission.brief][++hint % 3];
          return;
        case 'zoom-in':
          zoom = Math.min(1.6, zoom + .15);
          break;
        case 'zoom-out':
          zoom = Math.max(.65, zoom - .15);
          break;
        case 'fit':
          zoom = 1;
          break;
        default:
          return
      }
      save();
      draw()
    });
    q('[data-traffic]').oninput = e => {
      traffic = +e.target.value;
      q('output').textContent = traffic + '/s'
    };
    q('[data-multi]').onchange = e => {
      graph.multi = e.target.checked;
      save();
      draw()
    };
    q('[data-scale]').onchange = e => {
      graph.scale = e.target.checked;
      save();
      draw()
    };
    canvas.addEventListener('click', e => {
      const wire = e.target.closest('[data-edge-index]');
      if (!wire) return;
      q('[data-canvas-edge]').value = wire.dataset.edgeIndex;
      notice = 'Relationship selected — reverse or disconnect';
      toolbar();
    });
    canvas.addEventListener('pointerdown', e => {
      let b = e.target.closest('[data-node]');
      if (!b || !['design', 'simulate'].includes(mode) || link || e.target.closest('[data-handle]')) return;
      let n = graph.nodes.find(n => n.id === b.dataset.node),
        r = canvas.getBoundingClientRect(),
        sx = e.clientX,
        sy = e.clientY,
        ox = n.x,
        oy = n.y,
        moved = false;
      b.setPointerCapture(e.pointerId);
      b.onpointermove = ev => {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 4) moved = true;
        if (!moved) return;
        n.x = Math.max(5, Math.min(95, ox + (ev.clientX - sx) / r.width * 100));
        n.y = Math.max(7, Math.min(90, oy + (ev.clientY - sy) / r.height * 100));
        b.style.left = n.x + '%';
        b.style.top = n.y + '%'
      };
      b.onpointerup = () => {
        b.onpointermove = null;
        if (moved) {
          const nx = n.x,
            ny = n.y;
          n.x = ox;
          n.y = oy;
          checkpoint();
          n.x = nx;
          n.y = ny;
          selected = n.id;
          save();
          draw()
        }
      }
    });
    lab.addEventListener('change', e => {
      if (e.target.matches("[data-canvas-edge]")) {
        notice = "Relationship selected";
        toolbar()
      }
      if (e.target.matches("[data-canvas-kind]")) q("[data-kind]").value = e.target.value;
      if (e.target.matches('[data-builder-kind]')) q('[data-kind]').value = e.target.value;
      if (e.target.matches('[data-builder-az]')) {
        checkpoint();
        let n = graph.nodes.find(n => n.id === selected);
        if (n) n.az = e.target.value;
        save();
        draw()
      }
    });
    lab.addEventListener('input', e => {
      if (e.target.matches('[data-replace-search]')) {
        let term = e.target.value.toLowerCase();
        q('[data-replace]').innerHTML = Object.keys(icons).filter(k => name(k).toLowerCase().includes(term)).map(k => `<option value="${k}">${esc(name(k))}</option>`).join('')
      }
    });
    canvas.addEventListener('pointerdown', e => {
      let h = e.target.closest('[data-handle]');
      if (!h) return;
      e.preventDefault();
      e.stopPropagation();
      let source = h.dataset.handle;
      incoming = false;
      link = source;
      selected = source;
      notice = 'Drag to a destination or click it';
      inspector();
      const end = ev => {
        let target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-node]');
        if (target && target.dataset.node !== source) {
          connectNodes(source, target.dataset.node);
          selected = target.dataset.node;
          draw()
        }
      };
      window.addEventListener('pointerup', end, {
        once: true
      })
    }, true);
    /* ── Touch gestures: pinch-to-zoom + two-finger pan ──
       Nodes already drag via Pointer Events; these add the gestures
       phones expect for the canvas itself. Single-finger pan stays
       native (viewport overflow:auto). */
    (function touchGestures() {
      let pinch = null, pan = null;
      const mid = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
      const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      canvas.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
          pinch = { d: dist(e.touches), z: zoom };
          pan = { m: mid(e.touches), l: viewport.scrollLeft, t: viewport.scrollTop };
        }
      }, { passive: true });
      canvas.addEventListener('touchmove', e => {
        if (e.touches.length !== 2 || !pinch) return;
        e.preventDefault();
        zoom = Math.min(1.6, Math.max(.65, pinch.z * (dist(e.touches) / pinch.d)));
        if (pan) {
          const m = mid(e.touches);
          viewport.scrollLeft = pan.l - (m.x - pan.m.x);
          viewport.scrollTop = pan.t - (m.y - pan.m.y);
        }
        canvas.style.transform = `scale(${zoom})`;
      }, { passive: false });
      canvas.addEventListener('touchend', e => { if (e.touches.length < 2) { pinch = null; pan = null; } }, { passive: true });
    })();
    switchMode(mode)
  }
  new MutationObserver(() => {
    if (!root.querySelector('.al-shell')) {
      stop();
      mount()
    }
  }).observe(root, {
    childList: true
  });
  mount()
})();
