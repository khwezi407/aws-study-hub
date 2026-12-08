/* Original CLF-C02 learning notes, aligned to official guide, 2026-12-04. */
const MN = [
['1.1',1,'Cloud value','Elasticity|Agility|Variable expense|Economies of scale','Rent capacity when needed instead of buying hardware. Elasticity matches demand; scalability handles growth; agility speeds experimentation. Global reach reduces time to launch.','A retailer adds capacity for a sale and removes it afterwards.','Elasticity is not simply buying a larger server.','Which benefit matches capacity to changing demand?','Elasticity','Agility','Durability','Compliance'],
['1.2',1,'Well-Architected','Operational excellence|Security|Reliability|Performance efficiency|Cost optimization|Sustainability','Six pillars: operate well, protect, recover, use resources efficiently, avoid waste and reduce environmental impact. Automate, test recovery and measure outcomes.','A bank tests recovery from an AZ outage.','Reliability is recovery; performance efficiency is using resources effectively.','Which pillar focuses on recovering from failures?','Reliability','Sustainability','Cost optimization','Security'],
['1.3',1,'Migration and adoption','AWS CAF|7 Rs|Migration Hub|DMS|Application Migration Service','CAF organizes transformation into business, people, governance, platform, security and operations perspectives. Migration strategies include rehost, replatform, refactor, repurchase, relocate, retain and retire.','Move a VM unchanged with rehost; modernize later.','DMS moves databases; Application Migration Service moves servers.','Which migration strategy moves an application without redesign?','Rehost','Refactor','Retire','Repurchase'],
['1.4',1,'Cloud economics','CapEx|OpEx|Right-sizing|TCO','Compare total ownership costs including staff, facilities and maintenance. Right-size to actual utilization; managed services reduce operational work.','Replace a purchased server with metered compute.','Cloud is not automatically cheaper; idle resources still cost money.','Which action reduces waste from oversized instances?','Right-sizing','Increasing capacity','Adding regions','Disabling monitoring'],
['2.1',2,'Shared responsibility','OF the cloud|IN the cloud|EC2|RDS|Lambda','AWS protects physical infrastructure and underlying managed service platforms. Customers protect identities, data and configurations. EC2 customers patch guest OS; RDS and Lambda shift more platform maintenance to AWS.','Bank controls who can read its S3 objects; AWS protects the disks.','Managed does not mean customer has no security duties.','Who patches the guest OS on EC2?','Customer','AWS','Auditor','ISP'],
['2.2',2,'Audit and governance','CloudTrail|CloudWatch|Config|Artifact|Audit Manager','CloudTrail records API activity; CloudWatch monitors metrics and logs; Config records configuration and evaluates rules; Artifact provides compliance reports; Audit Manager gathers audit evidence. Encrypt at rest and in transit.','Find who deleted a bucket with CloudTrail.','Config answers what changed/configuration compliance; CloudTrail answers who called an API.','Which service provides AWS compliance reports?','Artifact','CloudWatch','Route 53','Inspector'],
['2.3',2,'Identity and access','IAM|MFA|Roles|Least privilege|Identity Center|SCP','Use temporary role credentials for workloads, MFA for people, least privilege policies and centralized workforce access via IAM Identity Center. Protect root; use it only for root-only tasks. Organizations SCPs limit maximum permissions, not grant them.','EC2 reads S3 using an IAM role rather than embedded keys.','A role is assumed; an SCP does not grant access.','How should EC2 obtain temporary AWS permissions?','IAM role','Root password','Hardcoded key','Public bucket'],
['2.4',2,'Security toolbox','GuardDuty|Inspector|Macie|WAF|Shield|KMS|Secrets Manager|Security Hub','GuardDuty detects threats; Inspector finds vulnerabilities; Macie discovers sensitive S3 data; WAF filters web requests; Shield protects against DDoS; KMS manages encryption keys; Secrets Manager stores and rotates secrets; Security Hub aggregates security findings. Security groups are stateful; network ACLs stateless.','Detect suspicious API behavior with GuardDuty; scan workloads with Inspector.','WAF is not a vulnerability scanner.','Which service discovers sensitive data in S3?','Macie','Shield','Inspector','CloudFront'],
['3.1',3,'Operating AWS','Console|CLI|SDK|API|CloudFormation|Hybrid','Console is graphical; CLI uses commands; SDKs embed AWS calls in code; CloudFormation provisions repeatable infrastructure from templates. Hybrid combines cloud and on-premises resources.','Deploy identical environments from a template.','CloudFormation provisions infrastructure; CloudWatch monitors it.','Which service provides repeatable template-based provisioning?','CloudFormation','CloudTrail','CloudFront','CloudWatch'],
['3.2',3,'Global infrastructure','Region|Availability Zone|Edge location|High availability','A Region is a geographic area; AZs are isolated locations within a Region; edge locations deliver content near users. Multi-AZ improves availability; multi-Region may support disaster recovery or geographic requirements.','Deploy across two AZs to survive one AZ failure.','An edge location is not an AZ.','Which design protects against a single AZ outage?','Multi-AZ deployment','Larger instance','Single subnet','One edge cache'],
['3.3',3,'Compute and containers','EC2|Lambda|ECS|EKS|Fargate|ECR|Auto Scaling|ELB','EC2 virtual servers; Lambda event-driven functions; ECS orchestrates containers; EKS managed Kubernetes; Fargate runs containers without managing servers; ECR stores images. Auto Scaling adjusts capacity; ELB distributes traffic. Elastic Beanstalk simplifies app deployment; Batch schedules batch jobs; Lightsail simplifies small servers; Outposts extends AWS on premises.','A thumbnail function runs only when an image arrives.','ELB distributes requests; Auto Scaling adds/removes capacity.','Which service runs event-driven code without managing servers?','Lambda','ECR','Route 53','EBS'],
['3.4',3,'Databases','RDS|Aurora|DynamoDB|ElastiCache|Neptune|DocumentDB','RDS manages relational databases; Aurora is AWS relational engine compatible with MySQL/PostgreSQL; DynamoDB is managed key-value/document NoSQL; ElastiCache accelerates reads; Neptune graph; DocumentDB document database. Multi-AZ supports availability; read replicas support read scaling.','Bank ledger uses relational transactions; shopping cart uses key-value access.','Redshift is analytics warehouse, not typical transactional database.','Which service is a managed key-value database?','DynamoDB','RDS','EBS','Redshift'],
['3.5',3,'Networking','VPC|Subnet|Route 53|CloudFront|Direct Connect|VPN|Transit Gateway|PrivateLink','VPC isolates networking. Public subnet routes to internet gateway; private workloads can use NAT for outbound IPv4 internet. Route 53 DNS; CloudFront CDN; Direct Connect dedicated connectivity; VPN encrypted tunnel; Transit Gateway network hub; PrivateLink private service access; Global Accelerator improves global network paths.','Branch connects to AWS via VPN; website uses CloudFront caching.','NAT does not permit unsolicited inbound connections.','Which service resolves domain names?','Route 53','CloudFront','Direct Connect','SQS'],
['3.6',3,'Storage','S3|EBS|EFS|FSx|Storage Gateway|Backup','S3 object storage; EBS block volumes for EC2; EFS shared elastic NFS files; FSx managed specialized file systems; Storage Gateway hybrid storage; AWS Backup centralizes backups. S3 classes trade access cost, retrieval time and storage cost.','Share Linux files with EFS; archive objects with S3 Glacier classes.','EBS is block storage, not an object bucket.','Which service provides shared NFS file storage?','EFS','EBS','SQS','DynamoDB'],
['3.7',3,'Analytics and AI','Athena|Glue|Redshift|Kinesis|EMR|OpenSearch|Amazon Quick|SageMaker AI|Bedrock','Athena queries S3 with SQL; Glue integrates/catalogs data; Redshift warehouse; Kinesis streaming; EMR big data processing; OpenSearch search/log analytics; Amazon Quick (formerly QuickSight branding) business analytics. SageMaker AI builds ML models; Bedrock provides foundation models; Rekognition images; Textract document text; Comprehend language; Lex chat; Polly speech; Transcribe speech to text; Translate translation.','Query archived logs with Athena without provisioning servers.','Polly speaks; Transcribe listens.','Which service queries S3 using SQL without managing servers?','Athena','Polly','EBS','IAM'],
['3.8',3,'Integration and other services','SQS|SNS|EventBridge|Step Functions|Systems Manager|Organizations','SQS queues work; SNS publishes notifications; EventBridge routes events; Step Functions coordinates workflows. Systems Manager operates fleets; Organizations manages accounts; Control Tower sets up governed landing zones; Service Catalog offers approved products. Connect contact center; SES email; WorkSpaces desktops; AppStream application streaming; Amplify web/mobile; IoT Core connects devices; API Gateway exposes APIs; CloudShell scope should be checked against guide.','Queue orders with SQS, notify subscribers with SNS.','SNS pushes to subscribers; SQS buffers for consumers.','Which service buffers work between application components?','SQS','SNS','Route 53','Artifact'],
['4.1',4,'Pricing decisions','On-Demand|Spot|Savings Plans|Reserved Instances|Dedicated Hosts','On-Demand flexible usage; Spot spare capacity with interruption risk; Savings Plans commit to hourly spend; Reserved Instances offer term-based discounts for eligible usage; Dedicated Hosts provide physical host allocation. Consider data transfer and storage charges.','Use Spot for restartable batch work; commitments for steady usage.','Spot is not suitable for workloads that cannot tolerate interruption.','Which option fits interruptible batch jobs?','Spot','Dedicated Hosts','On-Demand only','S3 Standard'],
['4.2',4,'Cost management','Budgets|Cost Explorer|Pricing Calculator|CUR|Cost allocation tags','Budgets alerts on thresholds; Cost Explorer analyzes and forecasts spend; Pricing Calculator estimates planned workloads; Cost and Usage Reports provide detailed billing data; tags allocate costs; Organizations consolidated billing combines accounts.','Estimate before deploying, analyze after deploying, alert when over budget.','Budgets alerts are not automatic universal spending caps.','Which tool estimates cost before deployment?','Pricing Calculator','CloudTrail','Inspector','Artifact'],
['4.3',4,'Support and resources','AWS Support|re:Post|Trusted Advisor|Health|Knowledge Center|APN','Use official support plan comparison for current entitlements; AWS re:Post and Knowledge Center provide guidance; Trusted Advisor recommends improvements; AWS Health reports service/account events; AWS Partner Network and Professional Services help customers.','Check AWS Health for an event affecting your resources.','Support plan names and entitlements change; verify current official comparison.','Which service provides best-practice recommendations?','Trusted Advisor','SQS','ECR','Macie']
];
const mnDomains=['','Cloud Concepts','Security and Compliance','Cloud Technology and Services','Billing, Pricing and Support'];
const mnPlan=[['','Cloud foundations','1.1','1.2','1.3','1.4'],['','Security foundations','2.1','2.3'],['','Security tools','2.2','2.4'],['','Compute and infrastructure','3.1','3.2','3.3'],['','Storage and databases','3.4','3.6'],['','Networking and integration','3.5','3.8'],['','Analytics and AI','3.7'],['','Billing and support','4.1','4.2','4.3'],['','Timed mock + repair'],['','Fresh timed mock + readiness check']];
let mnState={};try{mnState=JSON.parse(localStorage.getItem('clf_mastery_notes_v1')||'{}')}catch(e){};let mnFilter=0,mnSearch='',mnDue=false;
function mnSave(){localStorage.setItem('clf_mastery_notes_v1',JSON.stringify(mnState));}
function mnRefresh(){document.getElementById('main-content').innerHTML=renderMasteryNotes();}
function mnRate(id,ok){let s=mnState[id]||{streak:0};s.streak=ok?s.streak+1:0;s.due=Date.now()+(ok?[1,3,7,14][Math.min(s.streak-1,3)]*86400000:600000);mnState[id]=s;mnSave();mnRefresh();}
function mnCheck(id,choice,el){let n=MN.find(x=>x[0]===id);let good=choice.slice(2)===n[8];let out=el.closest('.mn-card').querySelector('.mn-feedback');out.textContent=(good?'Correct. ':'Not quite. Correct: '+n[8]+'. ')+n[5]+' '+n[6]+' Keywords to spot: '+n[3].split('|').join(', ')+' — those clue words point to '+n[8]+'.';out.style.color=good?'#8de9ba':'#ffd18b';el.closest('.mn-card').querySelectorAll('.mn-option').forEach(b=>b.disabled=true);mnState[id]={...(mnState[id]||{streak:0}),lastCorrect:good};mnSave();}
function mnEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function mnModel(n){
  const raw=n.slice(8,12); const rot=Number(n[0].replace('.',''))%4; const opts=[];
  for(let i=0;i<4;i++) opts.push(raw[(i+rot)%4]);
  return {code:n[0],di:n[1],dom:mnDomains[n[1]],title:n[2],kw:n[3].split('|'),q:n[7],a:n[8],under:n[4],pic:n[5],trap:n[6],opts:opts};
}
function mnSaveBlob(blob,name){
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function mnDownload(code){
  const one=code?MN.find(x=>x[0]===code):null;
  const notes=one?[one]:MN;
  const css='body{background:#07111f;color:#edf4ff;font-family:system-ui,sans-serif;margin:0;padding:20px;line-height:1.65}h1{color:#f4d28b}h2{color:#f4d28b}h3{color:#a9d8ff}section{border:1px solid #b9c8e54d;border-radius:14px;padding:16px 20px;margin:16px auto;max-width:860px;background:#101d2e}mark{background:#d7ad4a22;color:#ffdf94;border:1px solid #d7ad4a55;padding:4px 8px;border-radius:6px;display:inline-block;margin:2px;font-weight:700}aside{border-left:3px solid #e3ad55;padding:10px;background:#c18c2720}aside.oneline{border-left:4px solid #10c995;background:#10c99518;padding:12px}details{border:1px solid #9ac3ec40;border-radius:10px;padding:10px;margin:10px 0}summary{cursor:pointer;color:#cce5ff;font-weight:700}small{color:#a9c4de}.tag{font-size:.72rem;color:#a9c4de}table{border-collapse:collapse;width:100%;font-size:.9rem}th,td{border:1px solid #b9c8e54d;padding:8px;text-align:left;vertical-align:top}th{color:#f4d28b}';
  let lastDom=0;
  const body=notes.map(n=>{
    const m=mnModel(n);
    const head=m.di!==lastDom?'<h2 style="text-align:center;margin-top:34px">'+mnEscape(m.dom)+'</h2>':'';
    lastDom=m.di;
    return head+'<section><small>TASK '+m.code+' · '+mnEscape(m.dom)+'</small><h2>'+mnEscape(m.title)+'</h2><div><strong>Keywords to spot:</strong> '+m.kw.map(t=>'<mark>'+mnEscape(t)+'</mark>').join('')+'</div><details><summary>1 · Recall first: '+mnEscape(m.q)+'</summary><p><b>Answer:</b> '+mnEscape(m.a)+'</p></details><h3>2 · Understand</h3><p>'+mnEscape(m.under)+'</p><h3>3 · Picture it</h3><p>'+mnEscape(m.pic)+'</p><aside><strong>Exam trap:</strong> '+mnEscape(m.trap)+'</aside><h3>4 · Test yourself (answer out loud first)</h3><p>'+mnEscape(m.q)+'</p><details><summary>Show options + correct answer</summary><p>'+m.opts.map(o=>mnEscape(o)).join('<br>')+'</p><p><b>Correct:</b> '+mnEscape(m.a)+'</p></details><h3>5 · Teach it without looking</h3><p>Explain the purpose, a real example and a service you might confuse it with. Rate yourself honestly in the app when you are back online.</p><aside class="oneline"><strong>Say it in one line:</strong> '+mnEscape(m.a)+' — clue words: '+m.kw.map(mnEscape).join(', ')+'. Exam trap: '+mnEscape(m.trap)+'</aside><details><summary>Evening close-out (2 min)</summary><p>Say the keyword clues, the correct service, the trap and one real example out loud once more. Tomorrow, re-rate this task in the app: Recalled independently only if you needed no peeking.</p></details></section>';
  }).join('');
  const routine=one?'':'<section><h2>Your offline evening routine — after your data switches off at 19:00</h2><p><strong>Download this pack before 19:00.</strong> Then open it offline and work one task at a time for about 20 minutes:</p><ol><li><strong>Recall first (3 min):</strong> read the question in step 1 and answer out loud before opening the answer.</li><li><strong>Understand + picture it (5 min):</strong> read steps 2–3 and say the real-world example in your own words.</li><li><strong>Trap check (2 min):</strong> say the exam trap out loud — this is what stops you losing easy marks.</li><li><strong>Self-test (5 min):</strong> answer step 4 before opening the options/answer.</li><li><strong>Teach it (5 min):</strong> explain it without looking: purpose + example + confusing service.</li></ol><p>Do not read all 19 in one sitting. Pick today’s Roadmap tasks, close the pack, and write down what you missed. When you are back online, rate each task honestly in Study Notes so spaced review can schedule it. At the very end of this pack you will find a one-page memory sheet (task → clue keywords → correct answer → trap) for fast revision.</p></section>';
  const sheet=one?'':'<section><h2>One-page memory sheet</h2><p>Cover the right columns and recall: clue words → correct answer → trap. Use this for a fast 10-minute revision before a mock.</p><table><tr><th>Task</th><th>Clue keywords</th><th>Correct answer</th><th>Exam trap</th></tr>'+MN.map(n=>{const m=mnModel(n);return '<tr><td><strong>'+m.code+' '+mnEscape(m.title)+'</strong></td><td>'+m.kw.map(mnEscape).join(', ')+'</td><td>'+mnEscape(m.a)+'</td><td>'+mnEscape(m.trap)+'</td></tr>';}).join('')+'</table></section>';
  const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(one?('CLF-C02 Task '+one[0]+' — '+one[2]):'CLF-C02 Study Notes — Offline Pack (19 tasks)')+'</title><style>'+css+'</style></head><body><h1 style="text-align:center">'+(one?('Task '+one[0]+' · '+mnEscape(one[2])):'CLF-C02 Study Notes — Offline Pack')+'</h1><p style="text-align:center" class="tag">Generated from your AWS Academy study notes. Works fully offline — recall first, then open each answer.</p>'+routine+body+sheet+'</body></html>';
  mnSaveBlob(new Blob([html],{type:'text/html'}), one?('clf-'+one[0]+'-study-note.html'):'clf-all-19-study-notes.html');
}
function mnPdfClean(s){
  return String(s||'')
    .replace(/[\u2018\u2019]/g,"'")
    .replace(/[\u201C\u201D]/g,'"')
    .replace(/[\u2013\u2014]/g,'-')
    .replace(/\u2026/g,'...')
    .replace(/\u00B7/g,'-')
    .replace(/\u2192/g,'->')
    .replace(/\u2265/g,'>=')
    .replace(/[^\x20-\x7E]/g,'')
    .replace(/\s+/g,' ').trim();
}
function mnPdfEsc(s){return String(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function mnDownloadPdf(code){
  const one=code?MN.find(x=>x[0]===code):null;
  const notes=one?[one]:MN;
  const DW={1:'24%',2:'30%',3:'34%',4:'12%'};
  const INK='0.09 0.13 0.20', MUT='0.38 0.45 0.55', GOLD='0.60 0.42 0.10', BLUE='0.13 0.33 0.60';
  const PW=595, PH=842, M=48, USABLE=PW-2*M;
  let pages=[[]], y=PH-M;
  function widthOf(t,size,bold){return t.length*size*(bold?0.56:0.52);}
  function wrapLines(text,size,bold,maxW){
    const words=mnPdfClean(text).split(' '); const lines=[]; let cur='';
    for(const w of words){ const t=cur?cur+' '+w:w; if(widthOf(t,size,bold)<=maxW||!cur) cur=t; else {lines.push(cur); cur=w;} }
    if(cur) lines.push(cur);
    return lines;
  }
  function drawAt(text,size,bold,color,x,yy){ pages[pages.length-1].push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+color+' rg 1 0 0 1 '+x.toFixed(1)+' '+yy.toFixed(1)+' Tm ('+mnPdfEsc(text)+') Tj ET'); }
  function newPage(){ pages.push([]); y=PH-M; }
  function para(text,size,bold,color,leading,maxW){
    wrapLines(text,size,bold,maxW||USABLE).forEach(L=>{ if(y<58) newPage(); drawAt(L,size,bold,color,M,y); y-=leading; });
  }
  function head(text,size,color){ y-=6; wrapLines(text,size,true,USABLE).forEach(L=>{ if(y<58) newPage(); drawAt(L,size,true,color,M,y); y-=size+4; }); y-=2; }
  function gap(h){ y-=h; if(y<58) newPage(); }
  function shaded(text,fill){
    const ls=wrapLines(text,11,false,USABLE-16); const h=ls.length*15+16;
    if(y-h<58) newPage();
    const top=y;
    pages[pages.length-1].push(fill+' rg '+(M-8)+' '+(top-h).toFixed(1)+' '+(USABLE+16)+' '+h+' re f');
    y=top-11;
    ls.forEach(L=>{ drawAt(L,11,false,INK,M,y); y-=15; });
    y-=3;
  }
  function pdfNote(m,first){
    if(!first) newPage();
    para('TASK '+m.code+' - '+m.dom+' ('+DW[m.di]+' of exam)',9,false,MUT,12); gap(2);
    para(m.title,17,true,GOLD,21); gap(2);
    para('KEYWORDS: '+m.kw.join(' | '),11,true,BLUE,15); gap(4);
    head('1 - Recall first',12.5,BLUE);
    para(m.q,11,false,INK,15);
    para('Answer: '+m.a,11,true,INK,15); gap(2);
    head('2 - Understand',12.5,BLUE);
    para(m.under,11,false,INK,15);
    head('3 - Picture it',12.5,BLUE);
    para(m.pic,11,false,INK,15);
    shaded('Exam trap: '+m.trap,'0.99 0.93 0.82'); gap(2);
    head('4 - Test yourself (answer out loud first)',12.5,BLUE);
    para(m.q,11,false,INK,15);
    m.opts.forEach((o,i)=>para(String.fromCharCode(65+i)+'. '+o,11,false,INK,15));
    para('Correct: '+m.a,11,true,INK,15);
    head('5 - Teach it without looking',12.5,BLUE);
    para('Explain the purpose, a real example and a service you might confuse it with. Rate yourself honestly in the app when you are back online.',11,false,INK,15);
    shaded('Say it in one line: '+m.a+' | Keywords: '+m.kw.join(', ')+' | Trap: '+m.trap,'0.90 0.97 0.93');
  }
  if(!one){
    para('CLF-C02 Study Notes - Offline Pack (19 tasks)',20,true,GOLD,24); gap(2);
    para('Generated from your AWS Academy study notes. Works fully offline - recall first, then open each answer.',10.5,false,MUT,14); gap(6);
    head('Your offline evening routine - after your data switches off at 19:00',13,BLUE);
    para('Download this pack before 19:00. Then open it offline and work one task at a time for about 20 minutes:',11,false,INK,15);
    ['1. Recall first (3 min): read the question in step 1 and answer out loud before opening the answer.',
     '2. Understand + picture it (5 min): read steps 2-3 and say the real-world example in your own words.',
     '3. Trap check (2 min): say the exam trap out loud - this is what stops you losing easy marks.',
     '4. Self-test (5 min): answer step 4 before opening the options/answer.',
     '5. Teach it (5 min): explain it without looking: purpose + example + confusing service.']
      .forEach(s=>para(s,11,false,INK,15));
    gap(2);
    para('Do not read all 19 in one sitting. Pick today\'s Roadmap tasks, close the pack, and write down what you missed. When you are back online, rate each task honestly in Study Notes so spaced review can schedule it. At the very end you will find a one-page memory sheet (task -> clue keywords -> correct answer -> trap) for fast revision.',11,false,INK,15);
  }
  notes.forEach((n,i)=>pdfNote(mnModel(n), !!one || i===0 ? (one?true:false) : false));
  if(!one){
    newPage();
    para('ONE-PAGE MEMORY SHEET',16,true,GOLD,20); gap(2);
    para('Cover the right columns and recall: clue keywords -> correct answer -> trap. Use this for a fast 10-minute revision before a mock.',10,false,MUT,13); gap(6);
    MN.forEach(n=>{
      const m=mnModel(n);
      para(m.code+'  '+m.title,11,true,INK,14);
      para('Keywords: '+m.kw.join(', '),9.5,false,BLUE,12.5);
      para('Answer: '+m.a+'  |  Trap: '+m.trap,9.5,false,INK,12.5);
      gap(5);
    });
  }
  const total=pages.length;
  pages.forEach((p,i)=>{ p.push('BT /F1 8 Tf '+MUT+' rg 1 0 0 1 '+M+' 30 Tm (CLF-C02 Study Notes (offline) - page '+(i+1)+' of '+total+') Tj ET'); });
  const bodies={};
  bodies[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  bodies[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  const kids=[];
  pages.forEach((p,i)=>{
    const pid=5+i*2, cid=6+i*2; kids.push(pid+' 0 R');
    bodies[pid]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Contents '+cid+' 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>';
    const stream=p.join('\n');
    bodies[cid]='<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream';
  });
  bodies[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+pages.length+' >>';
  bodies[1]='<< /Type /Catalog /Pages 2 0 R >>';
  let out='%PDF-1.4\n'; const offsets={};
  const maxId=Math.max.apply(null,Object.keys(bodies).map(Number));
  for(let id=1;id<=maxId;id++){ offsets[id]=out.length; out+=id+' 0 obj\n'+bodies[id]+'\nendobj\n'; }
  const xref=out.length;
  out+='xref\n0 '+(maxId+1)+'\n0000000000 65535 f \n';
  for(let id=1;id<=maxId;id++) out+=String(offsets[id]).padStart(10,'0')+' 00000 n \n';
  out+='trailer\n<< /Size '+(maxId+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  mnSaveBlob(new Blob([out],{type:'application/pdf'}), one?('clf-'+one[0]+'-study-note.pdf'):'clf-all-19-study-notes.pdf');
}
function mnRoadmap(){return `<section class="mn-panel"><h2>10-day mastery sprint · anchored to your Settings exam date</h2><p>Each day: 3 × 20-minute missions, 5-minute breaks, then 20 minutes of mixed recall. Start with due reviews. Explain from memory before reading. Sleep adequately.</p><div class="mn-days">${mnPlan.map((d,i)=>`<button class="mn-day" onclick="${i<8?`mnFilter=0;mnDue=false;mnSearch='';navigate('study-notes');setTimeout(()=>document.getElementById('mn-${d[2]}')?.scrollIntoView({block:'start'}),500)`:`navigate('mock')`}"><small>DAY ${i+1}</small><strong>${d[1]}</strong><span>${d.slice(2).join(' · ')||'65 questions / 90 minutes'}</span></button>`).join('')}</div><p><strong>Readiness gate:</strong> aim for ≥90% on two fresh timed mocks, ≥85% in every domain, and explain each missed answer without notes. After Day 10: repair weak areas and repeat due reviews until exam day. These are practice targets, not predicted AWS scores.</p><p><strong>Studying after your data switches off at 19:00?</strong> Download the full offline pack before 19:00 (all 19 notes, organised by exam domain, recall-first, with a one-page memory sheet at the end). <button type="button" class="btn btn-primary" onclick="mnDownload()">Download all 19 study notes (HTML)</button> <button type="button" class="btn btn-primary" onclick="mnDownloadPdf()">Download all 19 as PDF</button></p></section>`;}
function renderMasteryNotes(){let due=MN.filter(n=>!mnState[n[0]]||mnState[n[0]].due<=Date.now()).length;let mastered=MN.filter(n=>(mnState[n[0]]?.streak||0)>=3).length;let rows=MN.filter(n=>(!mnFilter||n[1]===mnFilter)&&(!mnDue||!mnState[n[0]]||mnState[n[0]].due<=Date.now())&&n.join(' ').toLowerCase().includes(mnSearch.toLowerCase()));return `<div class="mn-wrap"><section class="mn-panel mn-hero"><small>CLF-C02 / KNOWLEDGE ATELIER</small><h1>Study Notes · Mastery Lab</h1><p>Recall → understand → distinguish → apply → revisit. Do not mistake recognition for mastery.</p><div class="mn-stats"><b>${mastered}/19 <small>mastered tasks</small></b><b>${due} <small>due reviews</small></b><b>${typeof examDateLabel==='function'?examDateLabel(true):'Exam date'} <small>readiness target</small></b></div><p style="margin-top:1rem"><button type="button" class="btn btn-primary" onclick="mnDownload()">Download all 19 study notes (HTML, offline)</button> <button type="button" class="btn btn-primary" onclick="mnDownloadPdf()">Download all 19 as PDF</button> <span>Download before 19:00, then study offline: recall first → understand → picture it → trap → self-test → teach it aloud. The pack ends with a one-page memory sheet.</span></p></section>${mnRoadmap()}<section class="mn-panel"><h2>Exam coverage navigator</h2><div class="mn-filters">${['All tasks','Cloud · 24%','Security · 30%','Technology · 34%','Billing · 12%'].map((x,i)=>`<button class="btn ${mnFilter===i?'btn-primary':''}" onclick="mnFilter=${i};mnRefresh()">${x}</button>`).join('')}<button class="btn" onclick="mnDue=!mnDue;mnRefresh()">${mnDue?'Show all':'Due only'}</button></div><form onsubmit="event.preventDefault();mnSearch=this.elements.query.value;mnRefresh()"><input name="query" aria-label="Search notes" placeholder="Search service, keyword or task" value="${mnEscape(mnSearch)}"><button class="btn">Search</button></form></section>${rows.map(n=>`<article class="mn-panel mn-card" id="mn-${n[0]}"><small> TASK ${n[0]} · ${mnDomains[n[1]]}</small><h2>${n[2]}</h2><div class="mn-tags">${n[3].split('|').map(t=>`<mark>${t}</mark>`).join('')}</div><p><button type="button" class="btn" onclick="mnDownload('${n[0]}')">Download this note (HTML)</button> <button type="button" class="btn" onclick="mnDownloadPdf('${n[0]}')">Download this note (PDF)</button> <small>Save before 19:00 — recall-first steps + keywords + one-line summary included.</small></p><details><summary>1 · Recall first: ${n[7]}</summary><p>${n[8]}</p></details><h3>2 · Understand</h3><p>${n[4]}</p><h3>3 · Picture it</h3><p>${n[5]}</p><aside><strong>Exam trap:</strong> ${n[6]}</aside><h3>4 · Test yourself</h3><p>${n[7]}</p><div class="mn-options">${n.slice(8,12).map((v,i,a)=>a[(i+Number(n[0].replace('.','')))%4]).map(v=>`<button class="btn mn-option" onclick="mnCheck('${n[0]}',this.textContent,this)">${v}</button>`).join('')}</div><p class="mn-feedback" aria-live="polite"></p><h3>5 · Teach it without looking</h3><p>Explain the purpose, a real example and a service you might confuse it with. Rate your recall honestly.</p><button class="btn" onclick="mnRate('${n[0]}',false)">Again in 10 min</button> <button class="btn btn-primary" onclick="mnRate('${n[0]}',true)">Recalled independently</button><p><small>Recall streak: ${mnState[n[0]]?.streak||0} · ${mnState[n[0]]?.due?'Next: '+new Date(mnState[n[0]].due).toLocaleString():'Not reviewed'}</small></p></article>`).join('')||'<p>No matching tasks.</p>'}<section class="mn-panel"><h2>Exam resources</h2><p>Official blueprint: AWS Exam Guide (CLF-C02) v1.3, 29 Oct 2026 - these 19 task notes follow its domains and task statements. Third-party questions are supplementary and may be outdated. The original 10-day finish-line sprint and 49 recall prompts are available in the Recall Lab. <button class="btn" onclick="navigate('academy')">Open Recall Lab</button></p><p><a href="https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/" target="_blank" rel="noopener">Official exam guide</a> · <a href="https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html" target="_blank" rel="noopener">Service scope</a> · <a href="https://aws.amazon.com/certification/certified-cloud-practitioner/" target="_blank" rel="noopener">Official practice resources</a> · <a href="https://www.itexams.com/exam/AWS-Certified-Cloud-Practitioner-CLF-C02" target="_blank" rel="noopener">ITExams (unverified)</a></p><button class="btn" onclick="navigate('flashcards')">Flashcards</button> <button class="btn" onclick="navigate('mock')">Timed mock</button><h3>Import personal curriculum notes</h3><p>Paste plain text. Saved in this browser only; not automatically verified or merged into exam questions.</p><textarea id="mn-curriculum" rows="7" placeholder="Paste your own notes here">${mnEscape(localStorage.getItem('clf_curriculum_notes')||'')}</textarea><button class="btn" onclick="localStorage.setItem('clf_curriculum_notes',document.getElementById('mn-curriculum').value);this.textContent='Saved locally'">Save notes</button></section></div>`;}
window.MASTERY_QUESTIONS=MN.map(n=>({id:'mn-'+n[0],domain:mnDomains[n[1]],type:'single',stem:n[7],options:n.slice(8,12).map((_,i,a)=>String.fromCharCode(65+i)+'. '+a[(i+Number(n[0].replace('.','')))%4]),correct:[String.fromCharCode(65+(4-Number(n[0].replace('.',''))%4)%4)],rationale:n[4]+' '+n[6],wrongRationale:{},tags:n[3].split('|'),verified:false,source:'original-mastery-2026-12'}));
