window.createAcademyLabs = function({
  getGraph,
  getHistory,
  getMission,
  icons,
  esc,
  onNavigate
}) {
  const tabs = [
    ['architecture', 'Architecture', 'elastic-load-balancing'],
    ['troubleshoot', 'Troubleshooting', 'cloudwatch'],
    ['security', 'Security', 'iam'],
    ['devops', 'DevOps', 'codepipeline'],
    ['finops', 'FinOps', 'ec2']
  ];
  let tab = 'architecture',
    idx = 0,
    stage = 0,
    broken = true,
    units = 2,
    demand = 240,
    secure = [false, false, false, false],
    feedback = '',
    review = null,
    logs = [],
    verified = false,
    config = 0;
  let completed = {};
  try {
    completed = JSON.parse(localStorage.getItem('aws_academy_labs_v1')) || {}
  } catch {};
  const done = k => {
    completed[k] = true;
    try {
      localStorage.setItem('aws_academy_labs_v1', JSON.stringify(completed))
    } catch {}
  };
  const cases = [{
    title: 'Unhealthy load balancer targets',
    nodes: [
      ['elastic-load-balancing', 'ALB'],
      ['ec2', 'Web server']
    ],
    label: 'Target group health check port',
    opts: ['80', '8080', '443'],
    correct: 1,
    fail: 'Health check timeout on port 80; application listening on 8080.',
    pass: 'HTTP 200 on port 8080. Target healthy; traffic restored.',
    why: 'Health checks must reach the listening application port.'
  }, {
    title: 'S3 access denied',
    nodes: [
      ['ec2', 'Application'],
      ['s3', 'Private bucket']
    ],
    label: 'Application IAM policy',
    opts: ['No GetObject permission', 'Scoped s3:GetObject', 'Public bucket'],
    correct: 1,
    fail: '403 AccessDenied: role lacks scoped object read.',
    pass: '200 OK: scoped object read succeeds.',
    why: 'Grant only the required object permission, not public access.'
  }, {
    title: 'Private subnet connectivity',
    nodes: [
      ['ec2', 'Private instance'],
      ['nat-gateway', 'NAT gateway']
    ],
    label: 'Private route table default route',
    opts: ['Missing', '0.0.0.0/0 → NAT gateway', '0.0.0.0/0 → IGW'],
    correct: 1,
    fail: 'Connection timeout: no valid outbound route.',
    pass: 'Outbound connection succeeds via NAT.',
    why: 'Private instances need a suitable NAT route for internet access.'
  }];
  const guide = {
    architecture: ['Design a resilient application for a retailer.', 'Open Design and add an ALB, EC2 instances in zones A and B, and RDS. Connect traffic from ALB to both instances and from each instance to RDS.', 'Return here and assess the design. Then open Simulate, run traffic and inject an AZ failure. A passing design review is not proof of uptime.'],
    troubleshoot: ['Restore a failing application using evidence.', 'Inspect logs, identify the incorrect setting, change it in Resource configuration and press Apply & retest.', 'A successful probe restores the connection. Explain why the fix works before moving to the next incident.'],
    security: ['Protect a workload without exposing sensitive data.', 'Review each red resource, enable appropriate controls and run the security assessment.', 'Aim for four passing checks; read the findings to understand each control.'],
    devops: ['Release a change safely through a modeled CI/CD pipeline.', 'Run Source, Build and Test in order. Leave the failing test enabled initially, observe the block, then clear it and retry.', 'Deploy only after tests pass. Reset release to repeat the experiment.'],
    finops: ['Meet application demand at a reasonable modeled cost.', 'Import the EC2 count or adjust instances and demand. Press Assess capacity and compare cost with served requests.', 'Meet demand, then consider spare capacity for failure recovery. Prices are illustrative.']
  };

  function assess(g) {
    const nodes = g.nodes,
      edge = (a, b) => g.edges.some(e => e[0] === a.id && e[1] === b.id && e[2] === 'traffic'),
      alb = nodes.filter(n => n.type === 'elastic-load-balancing'),
      ec = nodes.filter(n => n.type === 'ec2'),
      db = nodes.filter(n => n.type === 'rds');
    const linked = ec.filter(n => alb.some(a => edge(a, n)));
    return [
      [alb.length > 0, 'Load balancer present', 'Add an Application Load Balancer in Design.'],
      [
        ['A', 'B'].every(z => linked.some(n => n.az === z)), 'Load-balanced compute in both zones', 'Connect ALB traffic to EC2 in both A and B.'
      ],
      [db.length > 0 && linked.length > 0 && linked.every(n => db.some(d => edge(n, d))), 'Web servers connected to RDS', 'Connect each load-balanced EC2 to RDS.'],
      [db.length > 0 && !!g.multi, 'Multi-AZ database configured', 'Add RDS and enable Multi-AZ.']
    ];
  }
  /* Mission-aware assessment: grade the live diagram against the loaded
     simulator mission's own checks when one is active. */
  const missionChecks = (g, m) => {
    if (!m || !Array.isArray(m.checks)) return null;
    const by = id => g.nodes.find(n => n.id === id);
    const ruleOk = rule => {
      if (rule === 'az') return ['A', 'B'].every(az => g.nodes.some(n => n.type === 'ec2' && n.az === az));
      if (rule === 'balance') return new Set(g.edges.filter(e => e[2] === 'traffic' && by(e[0])?.type === 'elastic-load-balancing' && by(e[1])?.type === 'ec2').map(e => e[1])).size >= 2;
      if (rule === 'multi') return !!g.multi && g.nodes.some(n => n.type === 'rds');
      if (['monitor', 'permission', 'dns'].includes(rule)) return g.edges.some(e => e[2] === rule && by(e[0]) && by(e[1]));
      const [a, b] = String(rule).split(':');
      return g.edges.some(e => e[2] === 'traffic' && by(e[0])?.type === a && by(e[1])?.type === b);
    };
    return m.checks.map(([label, rule]) => [ruleOk(rule), label, 'Fix in Design: ' + label + ', then assess again.']);
  };
  const el = document.createElement('section');
  el.className = 'al-panel academy-labs';
  const node = (k, t, bad = false, status = 'Healthy') => `<div class="lab-resource ${bad?'bad':''}"><img src="${icons[k]||icons.ec2}" alt=""><b>${t}</b><small>${status}</small></div>`;
  const beam = bad => `<div class="lab-beam ${bad?'bad':''}"></div>`;
  const network = items => `<div class="lab-network">${items.join('')}</div>`;
  const action = (k, t) => `<button type="button" data-act="${k}">${t}</button>`;
  const consoleBox = () => `<div class="lab-console" role="log">${logs.length?logs.map(esc).join('\n'):'Awaiting experiment. Run a test to collect evidence.'}</div>`;

  function render() {
    let g = getGraph(),
      h = getHistory().at(-1),
      c = cases[idx],
      ok = verified && config === c.correct,
      cap = units * 180,
      served = Math.min(cap, demand),
      risk = secure.filter(Boolean).length;
    let body = '';
    if (tab === 'troubleshoot') body = `<h3>${c.title}</h3><p>Inspect evidence, change the configuration and retest the connection.</p><div class="lab-stage">${network([node(...c.nodes[0]),beam(!ok),node(...c.nodes[1],!ok,ok?'Healthy':'Unreachable')])}<div class="lab-inspector"><b>Resource configuration</b><label>${c.label}<select data-config>${c.opts.map((x,i)=>`<option value="${i}" ${config===i?'selected':''}>${x}</option>`).join('')}</select></label><div class="lab-actions">${action('inspect','Inspect logs')}${action('test','Apply & retest')}${action('next','Next incident')}</div></div></div>${consoleBox()}<div class="academy-compare"><div><small>Successful probe</small><strong>${ok?'200 OK':'Failed / untested'}</strong></div><div><small>Recovery</small><strong>${ok?'Restored':'Pending'}</strong></div></div>`;
    else if (tab === 'security') body = `<h3>Secure a private workload</h3><p>Configure controls, then run a security assessment. Each control affects a separate modeled finding.</p><div class="lab-stage">${network([node('iam','Identity',!secure[1],secure[1]?'Scoped':'Overprivileged'),beam(risk<4),node('rds','Database',!secure[0]||!secure[2],secure[0]&&secure[2]?'Protected':'Exposed / unencrypted'),beam(!secure[3]),node('cloudtrail','Audit',!secure[3],secure[3]?'Enabled':'Disabled')])}<div class="lab-inspector">${['Private database','Least privilege IAM','Encryption at rest','Audit logging'].map((t,i)=>`<label>${t}<input type="checkbox" data-sec="${i}" ${secure[i]?'checked':''}></label>`).join('')}${action('scan','Run security assessment')}</div></div><div class="lab-meter"><i style="width:${risk*25}%"></i></div>${consoleBox()}`;
    else if (tab === 'devops') body = `<h3>Release pipeline</h3><p>Execute each stage. A failing test blocks deployment until corrected.</p>${network(['Source','Build','Test','Deploy'].flatMap((t,i)=>[...(i?[beam(stage<=i-1)]:[]),node(['codepipeline','codebuild','codebuild','codedeploy'][i],t,i===2&&stage===2&&broken,stage>i?'Passed':stage===i?'Ready':'Waiting')]))}<label><input type="checkbox" data-broken ${broken?'checked':''}> Introduce failing test</label><div class="lab-actions">${stage===4?'<button disabled>Release complete</button>':action('advance','Run next stage')}${action('rollback','Reset release')}</div>${consoleBox()}`;
    else if (tab === 'finops') body = `<h3>Capacity and cost laboratory</h3><p>Illustrative EC2 model: $0.05/hour, 180 requests/s per instance; not live AWS pricing.</p><div class="lab-stage">${network([node('elastic-load-balancing','Demand',false,demand+'/s'),beam(served<demand),node('ec2',units+' instances',served<demand,served+'/s served')])}<div class="lab-inspector"><label>Demand ${demand}/s<input type="range" data-demand min="60" max="900" step="60" value="${demand}"></label><label>Instances ${units}<input type="range" data-units min="0" max="8" value="${units}"></label>${action('import','Import workspace count')}${action('cost','Assess capacity')}</div></div><div class="academy-compare"><div><small>Monthly modeled cost</small><strong>$${(units*.05*730).toFixed(2)}</strong></div><div><small>Demand served</small><strong>${(served/demand*100).toFixed(0)}%</strong></div></div><div class="lab-meter"><i style="width:${served/demand*100}%"></i></div>`;
    else {
      const a = g.nodes.filter(n => n.type === 'elastic-load-balancing'),
        e = g.nodes.filter(n => n.type === 'ec2'),
        d = g.nodes.filter(n => n.type === 'rds');
      body = `<h3>Architecture resilience review</h3><p>Current workspace inventory — these icons represent resources present, not measured health.</p>${network([node('elastic-load-balancing',a.length+' load balancer(s)',!a.length,a.length?'Present':'Missing'),beam(!a.length||!e.length),node('ec2',e.length+' EC2 instances',!e.length,e.length?'Zones: '+esc([...new Set(e.map(n=>n.az||'Unassigned'))].join(', ')):'Missing'),beam(!d.length),node('rds','Database',!d.length,d.length?(g.multi?'Multi-AZ configured':'Single-AZ configured'):'Missing')])}${action('review','Assess current architecture')}${review?`<section class="lab-review" tabindex="-1" role="status"><h3>Design assessment · ${review.filter(r=>r[0]).length}/${review.length} checks passed</h3>${review.map(([ok,title,fix])=>`<div class="lab-finding ${ok?'pass':'fail'}"><b>${ok?'✓':'!'} ${title}</b><p>${ok?'Requirement met in the current diagram.':fix}</p></div>`).join('')}<p>Next: ${review.every(r=>r[0])?'Run traffic and inject an Availability Zone failure in Simulate.':'Open Design, correct the findings and assess again.'}</p><div class="lab-actions">${action('design','Open Design')}${action('simulate','Open Simulate')}</div></section>`:''}`;
    };
    const gm = typeof getMission === 'function' ? getMission() : null;
    const mChecks = missionChecks(g, gm);
    const guideBody = tab === 'architecture' && gm ? `You are reviewing the loaded mission "${gm.title}". Check each requirement against the live diagram below this panel, fix failures in Design, then assess again - then switch to Simulate, run traffic and inject a failure.` : guide[tab][1];
    el.innerHTML = `<div class="al-gold">◈ Virtual Cloud Academy <small>${Object.values(completed).filter(Boolean).length} completed exercises</small></div><div class="academy-lab-nav">${tabs.map(([id,t,k])=>`<button type="button" data-lab="${id}" class="${tab===id?'active':''}"><img src="${icons[k]||icons.ec2}" alt=""><b>${t} Academy</b></button>`).join('')}</div><div class="academy-shared">Shared workspace · ${g.nodes.length} resources · ${g.edges.length} relationships ${gm&&mChecks?` · Mission: ${esc(gm.title)} · checks ${mChecks.filter(r=>r[0]).length}/${mChecks.length}`:''} ${h?' · '+h.ok+'/'+h.traffic+' served':''}</div><div class="academy-lab-body"><section class="lab-guide"><b>Your mission</b><p>${guide[tab][0]}</p><b>What to do</b><p>${esc(guideBody)}</p><b>Success criteria</b><p>${guide[tab][2]}</p></section><p class="lab-feedback" role="status">${esc(feedback||'Change a configuration or run an experiment to begin.')}</p>${body}</div>`
  }
  el.addEventListener('change', e => {
    let t = e.target;
    if (t.hasAttribute('data-config')) {
      config = +t.value;
      verified = false;
      feedback = 'Configuration changed. Apply & retest to verify.'
    }
    if (t.hasAttribute('data-sec')) secure[+t.dataset.sec] = t.checked;
    if (t.hasAttribute('data-broken')) broken = t.checked;
    if (t.hasAttribute('data-demand')) demand = +t.value;
    if (t.hasAttribute('data-units')) units = +t.value;
    render()
  });
  el.addEventListener('click', e => {
    let b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.lab) {
      tab = b.dataset.lab;
      logs = [];
      feedback = '';
      review = null;
      render();
      return
    }
    let c = cases[idx];
    switch (b.dataset.act) {
      case 'inspect':
        logs.push(verified && config === c.correct ? c.pass : c.fail);
        feedback = 'Inspect the failing configuration in the resource panel.';
        break;
      case 'test':
        verified = true;
        logs.push(config === c.correct ? c.pass : c.fail);
        feedback = config === c.correct ? c.why : 'Probe failed. Recheck configuration.';
        if (config === c.correct) done('incident-' + idx);
        break;
      case 'next':
        idx = (idx + 1) % cases.length;
        config = 0;
        verified = false;
        logs = [];
        feedback = 'New incident loaded.';
        break;
      case 'scan':
        logs = secure.map((v, i) => (v ? 'PASS ' : 'FAIL ') + ['Private access', 'Least privilege', 'Encryption', 'Audit logging'][i]);
        feedback = secure.every(Boolean) ? 'All four modeled controls pass.' : 'Correct the failed controls and rescan.';
        if (secure.every(Boolean)) done('security');
        break;
      case 'advance':
        if (stage === 2 && broken) {
          logs.push('TEST FAILED — deployment blocked');
          feedback = 'Correct the failing test.'
        } else if (stage < 4) {
          logs.push(['Source fetched', 'Build succeeded', 'Tests passed', 'Deployment succeeded'][stage++]);
          feedback = stage === 4 ? 'Release complete.' : 'Stage passed.';
          if (stage === 4) done('devops')
        }
        break;
      case 'rollback':
        stage = 0;
        logs = [];
        feedback = 'Pipeline reset.';
        break;
      case 'import':
        units = Math.max(0, Math.min(8, getGraph().nodes.filter(n => n.type === 'ec2').length));
        feedback = 'Imported workspace EC2 count.';
        break;
      case 'cost':
        feedback = units * 180 < demand ? 'Insufficient capacity.' : units === Math.ceil(demand / 180) ? 'Minimum modeled capacity; consider redundancy.' : 'Extra capacity costs more but may improve resilience.';
        if (units === Math.ceil(demand / 180)) done('finops');
        break;
      case 'design':
      case 'simulate':
        onNavigate?.(b.dataset.act);
        return;
      case 'review':
        review = missionChecks(getGraph(), typeof getMission === 'function' ? getMission() : null) || assess(getGraph());
        feedback = 'Assessment complete: ' + review.filter(r => r[0]).length + ' of ' + review.length + ' design checks passed.';
        if (review.every(r => r[0])) done('architecture');
        break
    }
    render();
    if (b.dataset.act === 'review') {
      const result = el.querySelector('.lab-review');
      result?.focus({
        preventScroll: true
      });
      result?.scrollIntoView({
        block: 'nearest',
        behavior: 'auto'
      })
    }
  });
  el.refresh = () => {
    review = null;
    render()
  };
  render();
  return el
};
