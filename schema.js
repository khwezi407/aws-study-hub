/* ═══════════════════════════════════════════════════════════════
   schema.js — schema-first learning layer for AWS Study Hub
   One canonical profile per service, rendered everywhere:
   What · When · Not for · Hook · Keywords · Mastery
   Adds: Schema Library, Focus Mode, Compare, Today loop,
         per-schema spaced repetition and question integration.
   Loads AFTER index.html's main script (uses gymProfile & friends).
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const MASTERY_KEY = 'clf_schema_mastery';
  const LEVELS = ['New', 'Seen', 'Recognised', 'Discriminated', 'Mastered'];
  const LEVEL_DAYS = [0.25, 0.5, 1, 3, 7];
  const REVIEW_AFTER_DAYS = 3;

  /* ────────────────────────────────────────────────────────────
     CONTENT: hand-written profiles for the most-tested services
     that did not already have a rich profile. The rest fall back
     to the cram-sheet definition + generated triggers.
  ──────────────────────────────────────────────────────────── */
  const ENRICH = {
    'AWS IAM': {
      tagline: 'Who can do what — users, groups, roles, policies',
      what: 'Identity and access management for AWS. Controls who is authenticated and what they are allowed to do through users, groups, roles and JSON policies. Grant least privilege and require MFA.',
      when: ['Give a team least-privilege access to specific AWS resources', 'Federate staff identities or grant cross-account access with roles', 'Attach a policy to a user, group or role', 'Require MFA for privileged actions'],
      notFor: ['Network firewalls or subnet rules (Security Groups / NACLs)', 'Encryption keys (KMS)', 'Customer sign-up and sign-in for your app (Cognito)', 'Workforce single sign-on across many apps (IAM Identity Center)'],
      trick: 'IAM = the keycard system for the AWS building. People, groups and temporary badges all follow one policy rulebook.'
    },
    'Amazon EBS': {
      tagline: 'Block disk for one EC2 instance in one AZ',
      what: 'Network-attached block storage volumes for EC2. A volume lives in one Availability Zone and normally attaches to one instance at a time. Snapshots back up the volume to S3.',
      when: ['Give an EC2 instance an OS or database volume', 'Need low-latency block I/O (not object or file storage)', 'Take point-in-time snapshots for backup and restore', 'Resize a disk without replacing the instance'],
      notFor: ['Sharing the same files across many instances (EFS)', 'Storing objects accessed over HTTP (S3)', 'Data that must survive an instance-store stop/terminate (EBS persists; instance store does not)', 'Multi-region access by itself (snapshots must be copied)'],
      trick: 'EBS = an external hard drive plugged into one server in one data centre. One desk, one drive.'
    },
    'Amazon EFS': {
      tagline: 'Shared NFS file system for many EC2 instances',
      what: 'Managed elastic NFS file system. Many Linux EC2 instances can mount it at the same time across Availability Zones, and it scales storage automatically as files are added.',
      when: ['Multiple instances need to read and write the same files', 'Lift-and-shift a shared file server', 'Content management, home directories or shared application data', 'Need a POSIX file system that grows automatically'],
      notFor: ['Windows SMB shares (FSx for Windows File Server)', 'A boot volume for one EC2 instance (EBS)', 'Object storage over HTTP (S3)', 'Extreme low-latency block I/O for one host (EBS)'],
      trick: 'EFS = a shared network drive. EBS = one desk’s hard drive. S3 = the filing cabinet in the cloud.'
    },
    'Amazon S3 Glacier': {
      tagline: 'Cold archive storage — cheap, slow retrieval',
      what: 'Archive storage tiers for rarely accessed data. S3 Glacier Instant Retrieval is milliseconds; Flexible Retrieval takes minutes to hours; Deep Archive takes hours and is the cheapest.',
      when: ['Keep 7-year compliance archives', 'Replace tape backups', 'Store data you almost never restore', 'Minimise storage cost for cold datasets'],
      notFor: ['Frequently accessed data (S3 Standard or Intelligent-Tiering)', 'Data that must be available in milliseconds at the lowest cost (Instant Retrieval only)', 'Block storage for an EC2 operating system (EBS)'],
      trick: 'Glacier = a freezer. Cheap to keep, slow to thaw. Choose the thaw speed the business can tolerate.'
    },
    'Amazon VPC': {
      tagline: 'Your private network inside AWS',
      what: 'A logically isolated virtual network. You define the IP range, subnets, route tables, internet/NAT gateways, security groups and network ACLs; resources launch inside it.',
      when: ['Isolate workloads in public and private subnets', 'Control inbound and outbound network paths', 'Connect to on-premises with VPN or Direct Connect', 'Design a multi-tier application network'],
      notFor: ['Connecting many VPCs at scale (Transit Gateway)', 'DNS resolution (Route 53)', 'Content caching (CloudFront)', 'Identity and access control (IAM)'],
      trick: 'VPC = your own private city: streets (subnets), gates (IGW/NAT), guards (security groups/NACLs).'
    },
    'Elastic Load Balancing': {
      tagline: 'Distributes traffic across healthy targets',
      what: 'Managed load balancer. Application Load Balancer handles HTTP/HTTPS at Layer 7; Network Load Balancer handles TCP/UDP at Layer 4. It spreads traffic across targets in multiple AZs and performs health checks.',
      when: ['Spread web traffic across EC2 instances or containers', 'Achieve high availability across Availability Zones', 'Terminate TLS and route by host or path (ALB)', 'Preserve client IP and handle extreme throughput (NLB)'],
      notFor: ['DNS resolution (Route 53)', 'CDN caching at the edge (CloudFront)', 'Web application firewall rules (use WAF with the load balancer)', 'Auto Scaling itself (ELB distributes; Auto Scaling adds capacity)'],
      trick: 'ELB = traffic cop. ALB reads the URL; NLB just moves packets very fast.'
    },
    'AWS Auto Scaling': {
      tagline: 'Adds and removes capacity to match demand',
      what: 'Automatically adjusts EC2 or ECS capacity using scaling policies and health checks. Maintains a desired count, replaces unhealthy instances and can scale across AZs.',
      when: ['Traffic varies and you want to match capacity to demand', 'Keep a minimum healthy fleet and replace failed instances', 'Reduce cost during quiet periods', 'Scale a web tier behind a load balancer'],
      notFor: ['Serverless concurrency (Lambda scales automatically)', 'Database capacity (Aurora / DynamoDB have their own scaling)', 'Load balancing (ELB distributes traffic)', 'Deploying application code (Beanstalk / CodeDeploy)'],
      trick: 'Auto Scaling = an elastic waistband. More load, more instances; less load, fewer.'
    },
    'Amazon Aurora': {
      tagline: 'Cloud-native MySQL/PostgreSQL, up to 5× faster',
      what: 'Managed relational database compatible with MySQL and PostgreSQL. Storage is replicated six ways across three AZs, self-heals, and supports up to 15 read replicas with fast failover.',
      when: ['Need high-performance relational SQL', 'Lift MySQL or PostgreSQL with better availability', 'Want fast failover and read scaling', 'Run production workloads that need more than standard RDS'],
      notFor: ['A cheap, simple dev database (RDS is enough)', 'NoSQL key-value at single-digit milliseconds (DynamoDB)', 'Petabyte analytics and OLAP (Redshift)', 'Schema-free document storage (DocumentDB)'],
      trick: 'Aurora = RDS’s premium sports car: faster, highly available, but still a SQL relational engine.'
    },
    'Amazon Redshift': {
      tagline: 'Petabyte data warehouse for analytical SQL',
      what: 'Columnar, massively parallel data warehouse for analytical SQL and BI over petabytes of data. It is built for OLAP, not transaction processing.',
      when: ['Build a data warehouse for BI dashboards', 'Analyse huge datasets with SQL joins and aggregations', 'Combine structured warehouse data with S3 data lakes', 'Run complex analytical queries over history'],
      notFor: ['Transactional application databases (RDS / Aurora)', 'Key-value access at single-digit milliseconds (DynamoDB)', 'Occasional ad-hoc queries directly on S3 without loading (Athena)', 'A small development database'],
      trick: 'Redshift = the analyst’s warehouse. RDS = the shop counter where transactions happen.'
    },
    'Amazon Athena': {
      tagline: 'Serverless SQL directly on S3',
      what: 'Query data in S3 with standard SQL. Serverless, no cluster to manage, and you pay per query scanned. Works well with a data lake and AWS Glue catalog.',
      when: ['Run ad-hoc queries over S3 logs or a data lake', 'Analyse data without loading it into a warehouse', 'Keep costs low for occasional queries', 'Explore raw files with standard SQL'],
      notFor: ['Repeated heavy dashboards (Redshift may be cheaper and faster)', 'Transactional application workloads', 'Real-time streaming ingestion (Kinesis)', 'A managed relational app database (RDS / Aurora)'],
      trick: 'Athena = a magnifying glass over S3. Point at the files, query, pay for what you scan.'
    },
    'AWS Fargate': {
      tagline: 'Serverless containers — no EC2 to manage',
      what: 'Run ECS or EKS containers without provisioning or managing servers. You specify CPU and memory; AWS runs the containers and you pay for the resources used.',
      when: ['Run containers without managing a cluster of EC2 hosts', 'Batch jobs and microservices with variable load', 'Keep the operational overhead low', 'Give each task isolated compute'],
      notFor: ['Need full host control, GPUs or custom daemons (EC2)', 'Simple code upload with automatic infrastructure (Elastic Beanstalk)', 'A managed Kubernetes control plane alone (EKS; Fargate can run the pods)'],
      trick: 'Fargate = containers without the server babysitting. You bring the image; AWS brings the compute.'
    },
    'AWS CloudFormation': {
      tagline: 'Infrastructure as code — repeatable stacks',
      what: 'Declarative templates define AWS resources. CloudFormation creates, updates and deletes them as a stack, with rollback when a change fails. The same template produces the same environment.',
      when: ['Version-control infrastructure and deploy repeatably', 'Create identical dev, test and production environments', 'Automate multi-region or multi-account deployments', 'Roll back a failed infrastructure change'],
      notFor: ['One-off manual changes in the console', 'Application code deployment only (Beanstalk / CodeDeploy)', 'Continuous configuration compliance auditing (Config)', 'Financial estimates (Pricing Calculator)'],
      trick: 'CloudFormation = blueprint plus robot builder. Same template, same stack, every time.'
    },
    'AWS Organizations': {
      tagline: 'Multi-account management and consolidated billing',
      what: 'Centrally manage many AWS accounts, apply Service Control Policies as guardrails, share resources and consolidate billing for volume discounts.',
      when: ['Manage multiple accounts or teams from one place', 'Apply deny guardrails across accounts with SCPs', 'Consolidate billing and share volume discounts', 'Create accounts through a landing zone (Control Tower)'],
      notFor: ['Single-account user permissions (IAM)', 'Downloading compliance reports (Artifact)', 'Visualising one account’s spend (Cost Explorer)', 'Threat detection (GuardDuty)'],
      trick: 'Organizations = the parent company. SCPs = house rules that even the admin cannot ignore.'
    },
    'AWS Trusted Advisor': {
      tagline: 'Best-practice checks and recommendations',
      what: 'Scans an AWS account for cost, security, fault tolerance, performance and service-quota issues, then recommends fixes. Full checks require Business or Enterprise Support.',
      when: ['Get a quick account health check', 'Find idle resources and cost savings', 'Spot security gaps such as open ports', 'See service-limit warnings before they bite'],
      notFor: ['Downloading compliance reports (Artifact)', 'Continuous configuration rules (Config)', 'Threat detection from logs (GuardDuty)', 'Estimating a new workload (Pricing Calculator)'],
      trick: 'Trusted Advisor = a wise consultant with a checklist. It advises; it does not enforce.'
    },
    'AWS Budgets': {
      tagline: 'Alerts and limits on spend and usage',
      what: 'Set custom budgets for cost, usage, Reserved Instance or Savings Plan coverage. Get alerts by email or SNS when actual or forecast thresholds are breached.',
      when: ['Prevent overspend with a monthly budget', 'Alert at 80% of planned spend', 'Track usage or coverage targets', 'Notify the team before the bill surprises them'],
      notFor: ['Visualising historical spend (Cost Explorer)', 'Estimating cost before deployment (Pricing Calculator)', 'Line-item billing reports (Cost and Usage Report)', 'Reserved Instance marketplace purchases'],
      trick: 'Budgets = a smoke alarm for your bill. It warns you; it does not put out the fire.'
    },
    'AWS Pricing Calculator': {
      tagline: 'Estimate cost before you build',
      what: 'Build an estimate for AWS services and configurations before deployment. Save and share the estimate with stakeholders.',
      when: ['Plan the cost of a new workload', 'Compare architecture options', 'Get budget approval before building', 'Estimate monthly spend by service'],
      notFor: ['Analysing past spend (Cost Explorer)', 'Alerting on thresholds (Budgets)', 'The official invoice or line-item billing (CUR)', 'Purchasing commitments (Savings Plans / RIs)'],
      trick: 'Pricing Calculator = the shopping-cart estimate before checkout. Cost Explorer = the statement afterwards.'
    },
    'Savings Plans': {
      tagline: 'Commit $/hour for 1–3 years, save up to 72%',
      what: 'Commit to a consistent amount of compute spend per hour for one or three years. Applies across EC2, Lambda and Fargate, and is more flexible than Reserved Instances.',
      when: ['Predictable compute spend across services', 'Mixed instance families or serverless plus EC2', 'Want discounts with less lock-in than RIs', 'Steady production workloads'],
      notFor: ['Spiky or unpredictable workloads (On-Demand)', 'Interruptible batch jobs (Spot)', 'Storage-only discounts', 'Workloads you may turn off completely'],
      trick: 'Savings Plan = a gym membership for compute spend, not for one specific machine.'
    },
    'AWS Snowball': {
      tagline: 'Physical device for offline data transfer',
      what: 'A rugged storage device shipped to you. Copy data locally, ship it back, and AWS uploads it. Avoids slow or expensive internet links; each device moves roughly 50–80 TB.',
      when: ['Migrate terabytes or petabytes with limited bandwidth', 'Move data offline from a data centre or edge site', 'Seed a data lake without saturating the network', 'Collect data where connectivity is poor'],
      notFor: ['Continuous ongoing synchronisation (DataSync)', 'More than 100 PB in one move (Snowmobile)', 'A few gigabytes (direct upload or CLI)', 'Real-time replication (DMS / DataSync)'],
      trick: 'Snowball = FedEx for data. Ship the disk, not the packets.'
    },
    'AWS Direct Connect': {
      tagline: 'Dedicated private fibre to AWS',
      what: 'A private dedicated network connection from on-premises to AWS that bypasses the public internet. Offers consistent bandwidth and lower, more predictable latency.',
      when: ['Build a hybrid connection with steady high bandwidth', 'Move large datasets without internet variability', 'Meet security or compliance requirements', 'Need predictable latency for production traffic'],
      notFor: ['A quick temporary connection (Site-to-Site VPN)', 'Connecting many VPCs at scale (Transit Gateway)', 'End-user remote access (Client VPN)', 'A CDN for global users (CloudFront)'],
      trick: 'Direct Connect = a private highway. VPN = a secure tunnel over the public roads.'
    },
    'Amazon Cognito': {
      tagline: 'Customer identity for apps — sign-up and sign-in',
      what: 'User pools handle sign-up, sign-in, MFA and tokens for application users. Identity pools grant temporary AWS credentials so users can access AWS resources directly.',
      when: ['Add sign-up and sign-in to a mobile or web app', 'Support social identity providers', 'Give guest users scoped access to AWS resources', 'Manage customer identities at scale'],
      notFor: ['AWS employee or account access (IAM)', 'Workforce single sign-on across business apps (IAM Identity Center)', 'Encryption keys (KMS)', 'Network access control (Security Groups)'],
      trick: 'Cognito = the bouncer for your app’s customers. IAM = the keycards for AWS staff.'
    },
    'AWS Artifact': {
      tagline: 'On-demand compliance reports',
      what: 'Provides AWS compliance reports and agreements such as SOC, ISO, PCI and HIPAA documentation, plus online agreements in the AWS console.',
      when: ['An auditor asks for SOC or ISO evidence', 'Download a PCI DSS attestation', 'Review AWS compliance documentation', 'Accept an AWS agreement'],
      notFor: ['Scanning your own resources for vulnerabilities (Inspector)', 'Best-practice recommendations (Trusted Advisor)', 'Threat detection (GuardDuty)', 'Configuration history (Config)'],
      trick: 'Artifact = the compliance filing cabinet. AWS’s certificates live here, not in your account.'
    },
    'AWS CloudHSM': {
      tagline: 'Dedicated single-tenant hardware security module',
      what: 'Dedicated hardware security modules in your VPC for key storage and cryptographic operations. You control the keys; AWS manages the hardware, but not your keys.',
      when: ['Compliance requires dedicated single-tenant HSMs', 'Need custom key stores or PKCS#11 / JCE', 'Import and control your own keys', 'Offload cryptographic operations'],
      notFor: ['General managed encryption keys (KMS)', 'Storing passwords and API keys (Secrets Manager)', 'TLS certificates (ACM)', 'A low-cost shared key service'],
      trick: 'CloudHSM = your own private safe. KMS = a shared bank vault with managed keys.'
    },
    'Amazon EventBridge': {
      tagline: 'Serverless event bus for routing events',
      what: 'A serverless event bus that routes events from AWS services, your apps and SaaS partners to targets such as Lambda, SQS and Step Functions using rules and patterns.',
      when: ['React to AWS events such as an EC2 state change', 'Build an event-driven architecture', 'Route SaaS partner events into AWS', 'Decouple producers and consumers with rules'],
      notFor: ['One-to-one message queuing (SQS)', 'Fan-out notifications to many subscribers (SNS)', 'Long-running workflow orchestration (Step Functions)', 'A request/response API (API Gateway)'],
      trick: 'EventBridge = the event post office. It reads the address (event pattern) and routes it to the right box.'
    },
    'AWS Step Functions': {
      tagline: 'Coordinate workflows with a state machine',
      what: 'A serverless orchestrator that coordinates multiple steps, Lambda functions and services as a state machine, with retries, branching, waits and error handling.',
      when: ['Coordinate a multi-step business workflow', 'Add retries and error handling around Lambda calls', 'Run long-running processes with human approval', 'Visualise and audit each step'],
      notFor: ['Simple one-to-one queuing (SQS)', 'High-volume pub/sub fan-out (SNS)', 'A single short function (Lambda)', 'Streaming data ingestion (Kinesis)'],
      trick: 'Step Functions = the conductor. It tells each musician when to play and what to do if one misses a note.'
    },
    'AWS Control Tower': {
      tagline: 'Landing zone and guardrails for multi-account AWS',
      what: 'Sets up and governs a multi-account AWS environment with a landing zone, account factory, guardrails and a dashboard. Built on Organizations and other services.',
      when: ['Create a well-governed multi-account landing zone', 'Automate new account creation with baselines', 'Apply preventive and detective guardrails', 'Get a central view of account compliance'],
      notFor: ['Single-account user permissions (IAM)', 'Downloading compliance certificates (Artifact)', 'A single VPC network design (VPC)', 'Cost visualisation (Cost Explorer)'],
      trick: 'Control Tower = the airport control tower for your AWS accounts. It sets the rules and watches the runway.'
    }
  };


  // Schema-learning overlay (connect-the-dots): families, joins, traps.
  // Keeps existing profiles and adds relationship fields for exam discrimination.
  const SCHEMA_LINKS = {
    'AWS CloudTrail': {
      tagline:'CCTV for your AWS account — who did what, from where, when',
      what:'Records every API call in the account: who made it, from which IP, when, and what parameters were used. The audit trail for governance and investigations.',
      when:['Investigate "who deleted/changed this resource?"','Compliance or security audit trail','Detect unusual API activity (pair with GuardDuty)'],
      notFor:['Performance/CPU metrics (CloudWatch)','Resource configuration history/compliance state (AWS Config)','Real-time threat blocking (WAF/Shield)'],
      connectsWith:['S3 (store logs)', 'CloudWatch Logs', 'Athena (query logs)', 'GuardDuty', 'Organizations'],
      dontConfuse:['CloudWatch = app health/metrics/alarms', 'AWS Config = configuration history & compliance', 'GuardDuty = threat detection from logs'],
      trick:'CloudTrail = WHO DID WHAT. CloudWatch = IS IT SICK? Config = WAS IT CONFIGURED RIGHT?'
    },
    'Amazon CloudWatch': {
      tagline:'ICU monitor for AWS — metrics, logs, alarms',
      what:'Collects metrics, logs, and events; triggers alarms and dashboards. Answers "is the workload healthy right now?"',
      when:['Alarm when CPU > 80% or errors spike','Centralise Lambda/EC2 logs','Trigger actions via SNS/EventBridge on thresholds'],
      notFor:['API audit trail of who did what (CloudTrail)','Resource configuration compliance history (AWS Config)','Distributed request tracing (X-Ray)'],
      connectsWith:['EC2/Lambda/RDS metrics', 'SNS alarms', 'CloudWatch Logs', 'Dashboards', 'EventBridge'],
      dontConfuse:['CloudTrail = WHO did what (audit)', 'AWS Config = resource config history', 'X-Ray = request tracing across microservices'],
      trick:'CloudWatch = ICU MONITOR (is it sick?). CloudTrail = CCTV (who did it?).'
    },
    'AWS Config': {
      tagline:'Configuration diary — what did this resource look like over time?',
      what:'Continuously records AWS resource configurations and evaluates them against compliance rules. Shows configuration history and drift.',
      when:['"Was this S3 bucket public yesterday?"','Check compliance (e.g. encryption/MFA rules)','Track configuration drift and auto-remediate'],
      notFor:['Who made the API call (CloudTrail)','Performance metrics/alarms (CloudWatch)','Vulnerability scanning (Inspector)'],
      connectsWith:['AWS Organizations', 'S3 (history)', 'Lambda (auto-remediation)', 'Security Hub'],
      dontConfuse:['CloudTrail = API activity log', 'CloudWatch = metrics/alarms', 'Inspector = software vulnerabilities'],
      trick:'Config = DIARY OF CHANGES. It remembers the resource state, not who pressed the button.'
    },
    'AWS Trusted Advisor': { connectsWith:['Support plans (full checks need Business/Enterprise)', 'Cost optimization', 'Service quotas'], dontConfuse:['CloudWatch = live metrics', 'GuardDuty = threat detection', 'Inspector = vulnerability scanning'], trick:'Trusted Advisor = WISE CONSULTANT with a checklist. It advises; it does not enforce.' },
    'AWS Health Dashboard': { tagline:'AWS service status and your account-specific events', what:'Shows AWS service health events and personalized account impact (maintenance, outages, scheduled changes).', when:['"Is AWS down or is it me?"','See account-specific maintenance/impact notifications','Trigger automation from AWS health events'], notFor:['Best-practice recommendations (Trusted Advisor)','Resource performance metrics (CloudWatch)'], connectsWith:['AWS Organizations', 'EventBridge (automation)', 'SNS notifications'], dontConfuse:['Trusted Advisor = best-practice advice', 'CloudWatch = your workload metrics'], trick:'Health Dashboard = HOSPITAL BOARD for AWS services + your account\'s own incidents.' },
    'AWS X-Ray': { tagline:'GPS for a slow request through microservices', what:'Distributed tracing that shows how a request travels across services, where latency/errors happen, and which component is slow.', when:['Debug slow microservice/API requests','Trace a request across Lambda/API Gateway/ECS','Find bottlenecks and errors in distributed apps'], notFor:['Account API audit (CloudTrail)','General metrics/alarms (CloudWatch)'], connectsWith:['Lambda', 'API Gateway', 'ECS/EKS', 'EC2', 'CloudWatch'], dontConfuse:['CloudWatch = metrics/logs/alarms', 'CloudTrail = who made API calls'], trick:'X-Ray = GPS TRACE for one request. CloudWatch = vital signs for the whole app.' },
    'AWS IAM': { connectsWith:['All AWS services', 'IAM roles/policies', 'MFA', 'Organizations (SCPs)'], dontConfuse:['Cognito = sign-up/sign-in for YOUR APP customers', 'IAM Identity Center = workforce SSO across accounts/apps'], trick:'IAM = KEYCARD SYSTEM inside the AWS building. Cognito = bouncer for your app\'s customers.' },
    'Amazon Cognito': { connectsWith:['API Gateway', 'ALB', 'Web/mobile apps', 'Social/enterprise identity providers'], dontConfuse:['IAM = AWS users/roles/policies for AWS resources', 'IAM Identity Center = workforce SSO'], trick:'Cognito = BOUNCER for app customers (sign-up/sign-in). IAM = staff keycards for AWS.' },
    'AWS Shield': { connectsWith:['CloudFront', 'Route 53', 'ALB/Global Accelerator', 'AWS WAF'], dontConfuse:['WAF = filters web exploits (SQLi/XSS, Layer 7)', 'Security Group/NACL = network rules, not DDoS scrubbing'], trick:'Shield = BODYGUARD against DDoS floods. WAF = BOUNCER checking request content.' },
    'AWS WAF': { connectsWith:['CloudFront', 'Application Load Balancer', 'API Gateway', 'AppSync'], dontConfuse:['Shield = DDoS protection', 'Security Group = instance-level allow rules (stateful)', 'NACL = subnet-level stateless rules'], trick:'WAF = WEB BOUNCER (blocks SQLi/XSS at Layer 7). Shield = DDoS bodyguard.' },
    'Amazon GuardDuty': { connectsWith:['CloudTrail logs', 'VPC Flow Logs', 'DNS logs', 'S3/EKS audit sources', 'Detective/Security Hub'], dontConfuse:['Inspector = vulnerability/CVE scanner for EC2/Lambda/ECR', 'Macie = finds PII/sensitive data in S3', 'CloudTrail = raw audit log'], trick:'GuardDuty = BURGLAR ALARM (threat detection). Inspector = BUILDING INSPECTOR (weak spots). Macie = PII metal detector.' },
    'Amazon Inspector': { connectsWith:['EC2', 'Lambda functions', 'ECR container images', 'Security Hub'], dontConfuse:['GuardDuty = threat/activity detection', 'Macie = sensitive data discovery in S3'], trick:'Inspector = finds VULNERABILITIES before the burglar arrives. GuardDuty catches active threats.' },
    'Amazon Macie': { connectsWith:['Amazon S3', 'Security Hub', 'EventBridge'], dontConfuse:['GuardDuty = account threat detection', 'Inspector = software vulnerabilities', 'CloudTrail = API audit'], trick:'Macie = METAL DETECTOR for PII in S3. It finds sensitive data, not attackers.' },
    'AWS Artifact': { connectsWith:['Audit/compliance teams', 'SOC/ISO/PCI/HIPAA reports', 'AWS agreements'], dontConfuse:['Inspector = scans your workloads', 'Config = checks your resource compliance', 'CloudTrail = your audit logs'], trick:'Artifact = AWS COMPLIANCE FILING CABINET. Download AWS reports; it does not scan your app.' },
    'AWS KMS': { connectsWith:['S3', 'EBS', 'RDS', 'DynamoDB', 'Lambda', 'CloudTrail'], dontConfuse:['Secrets Manager = stores/rotates passwords & API keys', 'CloudHSM = dedicated single-tenant HSM'], trick:'KMS = KEY VAULT (encryption keys). Secrets Manager = PASSWORD SAFE (secrets/rotation).' },
    'AWS Secrets Manager': { connectsWith:['RDS/Aurora credentials', 'Lambda', 'Applications', 'IAM'], dontConfuse:['KMS = encryption keys', 'Parameter Store = simpler config/secrets without full rotation workflows'], trick:'Secrets Manager = PASSWORD MANAGER with auto-rotation. KMS manages keys, not passwords.' },
    'Security Group': { tagline:'Stateful firewall at the instance/ENI level — allow rules only', what:'Acts as a virtual firewall for EC2/ENI resources. Stateful: return traffic is automatically allowed. Rules allow traffic (no explicit deny).', when:['Control inbound/outbound traffic to an EC2 instance or ENI','Allow port 443 web traffic to an instance','Reference another security group as a source'], notFor:['Subnet-wide firewall rules (NACL)','DDoS protection (Shield)','Web exploit filtering (WAF)'], connectsWith:['EC2', 'ENI', 'ALB/NLB', 'RDS', 'VPC subnets'], dontConfuse:['NACL = stateless subnet firewall with ALLOW and DENY', 'WAF = Layer 7 web filtering'], trick:'Security Group = DOOR LOCK on one server (stateful). NACL = SUBNET GATE (stateless, allow+deny).' },
    'Network ACL': { tagline:'Stateless firewall at the subnet boundary — allow and deny rules', what:'A network access control list evaluates traffic entering/leaving a subnet. Stateless: return traffic must be explicitly allowed. Supports ALLOW and DENY rules.', when:['Block a specific IP range at subnet level','Add an explicit deny rule (SG cannot deny)','Coarse subnet boundary control'], notFor:['Instance-level fine-grained firewall (Security Group)','Application-layer filtering (WAF)'], connectsWith:['VPC subnets', 'Route tables', 'Security Groups (work together)'], dontConfuse:['Security Group = stateful, instance/ENI level, allow-only', 'WAF = web app Layer 7 rules'], trick:'NACL = SUBNET SECURITY GATE (stateless, allow+deny). SG = DOOR LOCK on one instance (stateful).' },
    'Amazon S3': { connectsWith:['CloudFront (CDN)', 'S3 Glacier lifecycle', 'Lambda triggers', 'Athena/Macie/Backup'], dontConfuse:['EBS = block disk for one EC2/AZ', 'EFS = shared file system for many EC2', 'Glacier = archive tier (retrieval slower/cheaper)'], trick:'S3 = OBJECT STORAGE filing cabinet. Use with CloudFront for global static sites; lifecycle to Glacier for archives.' },
    'Amazon EBS': { connectsWith:['EC2 (attached volume)', 'Snapshots to S3', 'KMS encryption'], dontConfuse:['S3 = object storage over HTTP', 'EFS = shared file system across instances/AZs', 'Instance Store = ephemeral local disk'], trick:'EBS = HARD DRIVE for ONE EC2 in ONE AZ. Snapshots back it up; Multi-AZ sharing is not the default.' },
    'Amazon EFS': { connectsWith:['Multiple EC2 instances', 'ECS/EKS', 'Lambda', 'Across AZs in a VPC'], dontConfuse:['EBS = one instance block disk in one AZ', 'S3 = object storage, not a mounted POSIX file system', 'FSx = specialized file systems (Windows/Lustre/NetApp)'], trick:'EFS = SHARED NETWORK DRIVE (Linux/NFS). Many EC2 can mount it at once.' },
    'Amazon S3 Glacier': { connectsWith:['S3 lifecycle policies', 'S3 vaults/archives', 'Compliance archives'], dontConfuse:['S3 Standard/Intelligent-Tiering = frequent access', 'EBS = live block disk'], trick:'Glacier = FREEZER. Cheap to keep, slow to thaw. Pick retrieval speed by business need.' },
    'Amazon RDS': { connectsWith:['EC2 apps', 'Multi-AZ standby', 'Read Replicas', 'Security Groups', 'KMS'], dontConfuse:['DynamoDB = NoSQL key-value', 'Redshift = analytics/data warehouse (OLAP)', 'Aurora = AWS cloud-native relational engine in RDS family'], trick:'RDS = MANAGED SQL for transactions. Multi-AZ = HA/DR; Read Replica = read scaling.' },
    'Amazon Aurora': { connectsWith:['RDS compatible engines', 'Read replicas', 'Multi-AZ cluster storage', 'Applications needing high SQL performance'], dontConfuse:['DynamoDB = NoSQL', 'Redshift = OLAP warehouse', 'RDS standard engines = simpler/cheaper for basic needs'], trick:'Aurora = RDS PERFORMANCE TIER (MySQL/PostgreSQL compatible), still relational SQL.' },
    'Amazon DynamoDB': { connectsWith:['Lambda', 'API Gateway', 'DAX/ElastiCache patterns', 'Global Tables', 'Streams'], dontConfuse:['RDS/Aurora = relational SQL joins/transactions', 'Redshift = analytics warehouse', 'ElastiCache = in-memory cache, not primary durable DB'], trick:'DynamoDB = NO-SQL SPEED DEMON (key-value). Massive scale, low latency, no SQL joins.' },
    'Amazon Redshift': { connectsWith:['S3 data lake', 'BI tools/QuickSight', 'Glue/ETL', 'Large historical datasets'], dontConfuse:['RDS = transactional OLTP app DB', 'DynamoDB = NoSQL app lookups', 'ElastiCache = cache'], trick:'Redshift = DATA WAREHOUSE for BI/OLAP. Not for normal app transactions.' },
    'Amazon ElastiCache': { connectsWith:['RDS', 'DynamoDB', 'EC2/Lambda apps', 'Redis/Memcached'], dontConfuse:['RDS/DynamoDB = primary databases', 'S3 = object storage'], trick:'ElastiCache = SPEED BOOST CACHE in front of a database. Not the source of truth.' },
    'Amazon EC2': { connectsWith:['EBS', 'VPC/Security Groups', 'ELB', 'Auto Scaling', 'IAM Role'], dontConfuse:['Lambda = serverless event-driven functions', 'Fargate = serverless containers', 'Elastic Beanstalk = PaaS (AWS manages platform)'], trick:'EC2 = RENT A VIRTUAL SERVER (IaaS). You manage OS/runtime; most control, most responsibility.' },
    'AWS Lambda': { connectsWith:['API Gateway', 'S3 events', 'DynamoDB Streams', 'SQS/SNS', 'EventBridge'], dontConfuse:['EC2 = long-running servers you manage', 'ECS/Fargate = containers', 'Step Functions = orchestrates multiple steps'], trick:'Lambda = SERVERLESS FUNCTION on an event. Great for short tasks; 15-min max, no server management.' },
    'Amazon ECS': { connectsWith:['ECR images', 'Fargate or EC2 launch type', 'ALB', 'IAM roles'], dontConfuse:['EKS = Kubernetes-managed control plane', 'Lambda = single functions, not container orchestration', 'EC2 alone = no container orchestrator'], trick:'ECS = AWS-native container orchestrator. Pick Fargate to avoid managing EC2 hosts.' },
    'Amazon EKS': { connectsWith:['Kubernetes workloads', 'ECR', 'Fargate/EC2 nodes', 'ALB'], dontConfuse:['ECS = AWS-native (not Kubernetes)', 'Lambda = serverless functions'], trick:'EKS = MANAGED KUBERNETES when you need K8s ecosystem/API.' },
    'AWS Fargate': { connectsWith:['ECS', 'EKS', 'ECR', 'VPC networking'], dontConfuse:['EC2 = manage servers yourself', 'Lambda = function runtime, not container platform', 'ECS/EKS = orchestrators; Fargate is the serverless compute option'], trick:'Fargate = CONTAINERS WITHOUT SERVER BABYSITTING. You bring the image; AWS runs compute.' },
    'AWS Elastic Beanstalk': { connectsWith:['EC2', 'ALB', 'Auto Scaling', 'RDS', 'CloudWatch'], dontConfuse:['CloudFormation = IaC templates you define', 'EC2 = manual infrastructure control', 'Lambda = function-only serverless'], trick:'Beanstalk = PaaS. Upload code; AWS handles provisioning/scaling/load balancing.' },
    'Amazon SQS': { connectsWith:['Lambda', 'EC2 workers', 'SNS fan-out (SNS->SQS)', 'Auto Scaling'], dontConfuse:['SNS = push pub/sub to many subscribers', 'EventBridge = event bus/rules for event routing', 'Kinesis = streaming data'], trick:'SQS = QUEUE/BUFFER (pull). Decouples producers and consumers; messages processed one by one.' },
    'Amazon SNS': { connectsWith:['SQS subscriptions', 'Lambda', 'Email/SMS/HTTP endpoints', 'CloudWatch alarms'], dontConfuse:['SQS = queue where consumers pull', 'EventBridge = event bus with pattern routing/SaaS integrations'], trick:'SNS = MEGAPHONE (push pub/sub fan-out). One message to many subscribers.' },
    'Amazon EventBridge': { connectsWith:['AWS service events', 'SaaS events', 'Lambda/SQS/SNS/Step Functions targets', 'Scheduled rules/cron'], dontConfuse:['SNS = simple pub/sub notifications', 'SQS = queue buffer', 'CloudWatch alarms = metric thresholds'], trick:'EventBridge = EVENT ROUTER/POST OFFICE. Rules match events and route to targets.' },
    'AWS Step Functions': { connectsWith:['Lambda', 'ECS', 'SNS/SQS', 'DynamoDB', 'Human approval workflows'], dontConfuse:['SQS = simple queue', 'EventBridge = event routing', 'Single Lambda = one function, no workflow state machine'], trick:'Step Functions = WORKFLOW CONDUCTOR. Orchestrates steps with retries/branching/state.' },
    'Amazon API Gateway': { connectsWith:['Lambda', 'Cognito authorizers', 'WAF', 'CloudWatch', 'VPC endpoints'], dontConfuse:['ELB = load balances traffic to targets', 'CloudFront = CDN cache', 'Route 53 = DNS'], trick:'API Gateway = FRONT DOOR for APIs (auth, throttling, routing) to Lambda/backends.' },
    'Amazon VPC': { connectsWith:['Subnets', 'Route tables', 'Internet Gateway', 'NAT Gateway', 'Security Groups', 'NACLs'], dontConfuse:['VPN/Direct Connect = connectivity options', 'IAM = identity permissions, not network isolation'], trick:'VPC = YOUR PRIVATE NETWORK in AWS (your own fenced neighborhood).' },
    'Amazon Route 53': { connectsWith:['CloudFront', 'ALB', 'S3 static sites', 'Health checks', 'Domain registration'], dontConfuse:['CloudFront = CDN caching content', 'Global Accelerator = network performance routing', 'ELB = load balancer'], trick:'Route 53 = DNS PHONE BOOK. It resolves names; CloudFront delivers cached content.' },
    'Amazon CloudFront': { connectsWith:['S3 origin', 'ALB/EC2 origin', 'Route 53', 'WAF', 'Shield', 'Edge locations'], dontConfuse:['Route 53 = DNS only', 'Global Accelerator = accelerates TCP/UDP via AWS backbone (not caching)', 'S3 Cross-Region Replication = data copy, not edge cache'], trick:'CloudFront = CDN CACHE at edge locations near users. Fast global delivery.' },
    'AWS Direct Connect': { connectsWith:['On-prem data center', 'VPC/Transit Gateway/Virtual Interfaces', 'Hybrid workloads'], dontConfuse:['Site-to-Site VPN = encrypted tunnel over public internet (quick setup)', 'Internet Gateway = public internet path'], trick:'Direct Connect = PRIVATE DEDICATED HIGHWAY to AWS. VPN = secure tunnel over public roads.' },
    'AWS Global Accelerator': { connectsWith:['ALB', 'NLB', 'EC2', 'Elastic IPs', 'AWS global edge network'], dontConfuse:['CloudFront = caches content (HTTP/CDN)', 'Route 53 = DNS resolution/routing policies'], trick:'Global Accelerator = FAST LANE on AWS backbone for app traffic (static anycast IPs), not a cache.' },
    'AWS Transit Gateway': { connectsWith:['Many VPCs', 'On-prem VPN/Direct Connect', 'Route tables'], dontConfuse:['VPC Peering = one-to-one VPC connection', 'Internet Gateway = internet access'], trick:'Transit Gateway = HUB ROUTER connecting many VPCs/networks at scale.' },
    'AWS PrivateLink': { connectsWith:['Interface VPC Endpoints', 'NLB-backed services', 'Private service access'], dontConfuse:['VPC Peering = full network peering', 'Gateway Endpoint = S3/DynamoDB only', 'NAT/IGW = internet path'], trick:'PrivateLink = PRIVATE SERVICE DOOR. Access services privately without traversing public internet.' },
    'NAT Gateway': { connectsWith:['Private subnet instances', 'Internet Gateway', 'Elastic IP', 'Route tables'], dontConfuse:['Internet Gateway = public two-way internet for public subnets', 'NACL/SG = firewalls, not routing'], trick:'NAT Gateway = OUTBOUND-ONLY EXIT for private subnet instances to reach internet safely.' },
    'Internet Gateway': { connectsWith:['VPC', 'Public subnets', 'Route tables', 'Public IP/Elastic IP resources'], dontConfuse:['NAT Gateway = outbound-only for private subnets', 'Transit Gateway = VPC hub'], trick:'Internet Gateway = FRONT DOOR between VPC public subnet and the internet.' },
    'Amazon Athena': { connectsWith:['S3 data lake', 'AWS Glue Data Catalog', 'QuickSight'], dontConfuse:['Redshift = provisioned warehouse for heavy/repeated analytics', 'RDS = transactional DB'], trick:'Athena = SERVERLESS SQL directly on S3. Pay per scanned data; no cluster to manage.' },
    'AWS VPN': { connectsWith:['VPC', 'On-prem network', 'Transit Gateway'], dontConfuse:['Direct Connect = dedicated private physical link (not over internet)', 'PrivateLink = private service endpoint'], trick:'VPN = ENCRYPTED TUNNEL over the public internet. Fast to set up; internet-dependent.' },
    'Elastic Load Balancing': { connectsWith:['EC2', 'Auto Scaling', 'Target Groups', 'VPC', 'CloudWatch'], dontConfuse:['Route 53 = DNS routing', 'CloudFront = CDN cache', 'Global Accelerator = global edge routing'], trick:'ELB = TRAFFIC COP distributing load across healthy targets in multiple AZs.' }
  };
  Object.keys(SCHEMA_LINKS).forEach(name => {
    ENRICH[name] = Object.assign({}, ENRICH[name] || {}, SCHEMA_LINKS[name]);
  });
  const ENRICH_INDEX = {};
  Object.keys(ENRICH).forEach(k => { ENRICH_INDEX[compact(k)] = ENRICH[k]; });

  /* ── Discrimination pairs: the exam’s favourite lookalikes ── */
  const COMPARE_PAIRS = [
    { a: 'S3', b: 'EBS', line: 'S3 stores objects over HTTP for many clients; EBS is a block disk attached to one EC2 instance in one Availability Zone.' },
    { a: 'S3', b: 'EFS', line: 'S3 is object storage over HTTP; EFS is a shared NFS file system that many EC2 instances mount at once.' },
    { a: 'EBS', b: 'EFS', line: 'EBS is block storage for one instance in one AZ; EFS is a shared file system for many instances across AZs.' },
    { a: 'CloudTrail', b: 'CloudWatch', line: 'CloudTrail records WHO made each API call; CloudWatch measures HOW the workload is performing (metrics, logs, alarms).' },
    { a: 'CloudTrail', b: 'Config', line: 'CloudTrail is the API activity log; Config records what each resource’s configuration looked like over time and checks rules.' },
    { a: 'CloudWatch', b: 'Config', line: 'CloudWatch watches performance and logs; Config watches resource configuration and compliance state.' },
    { a: 'GuardDuty', b: 'Inspector', line: 'GuardDuty detects threats in logs; Inspector scans EC2 and container images for software vulnerabilities (CVEs).' },
    { a: 'GuardDuty', b: 'Macie', line: 'GuardDuty finds suspicious activity across accounts; Macie finds sensitive data such as PII inside S3.' },
    { a: 'Shield', b: 'WAF', line: 'Shield absorbs DDoS floods at Layers 3/4; WAF inspects HTTP requests and blocks Layer 7 exploits such as SQL injection and XSS.' },
    { a: 'KMS', b: 'Secrets Manager', line: 'KMS manages encryption keys; Secrets Manager stores and rotates passwords, API keys and other secrets.' },
    { a: 'KMS', b: 'CloudHSM', line: 'KMS is multi-tenant managed key management; CloudHSM is a dedicated single-tenant hardware security module you control.' },
    { a: 'SQS', b: 'SNS', line: 'SQS is a queue with one consumer per message; SNS is pub/sub fan-out where every subscriber receives the message.' },
    { a: 'SQS', b: 'EventBridge', line: 'SQS holds messages for a consumer; EventBridge routes events by pattern to many targets.' },
    { a: 'SNS', b: 'EventBridge', line: 'SNS is pub/sub fan-out to subscribers; EventBridge is an event bus that matches event patterns/rules and routes to targets (including SaaS/scheduled events).' },
    { a: 'Security Group', b: 'Network ACL', line: 'Security Group is a stateful firewall at the instance/ENI level (allow rules only). NACL is a stateless firewall at the subnet level (allow and deny rules).' },
    { a: 'RDS', b: 'ElastiCache', line: 'RDS is a managed relational database for durable data; ElastiCache is an in-memory cache (Redis/Memcached) used in front of a database for speed.' },
    { a: 'DynamoDB', b: 'ElastiCache', line: 'DynamoDB is a durable NoSQL database; ElastiCache is an in-memory cache for microsecond/millisecond acceleration, not a primary source of truth.' },
    { a: 'Redshift', b: 'ElastiCache', line: 'Redshift is a data warehouse for analytics (OLAP); ElastiCache is an in-memory cache for fast app reads.' },
    { a: 'RDS', b: 'Aurora', line: 'RDS is the managed relational family; Aurora is the cloud-native MySQL/PostgreSQL engine with six-way replicated storage and faster failover.' },
    { a: 'RDS', b: 'DynamoDB', line: 'RDS is managed relational SQL; DynamoDB is serverless key-value/document NoSQL with single-digit millisecond latency.' },
    { a: 'RDS', b: 'Redshift', line: 'RDS runs transactional SQL; Redshift is a columnar data warehouse for analytical OLAP queries at petabyte scale.' },
    { a: 'DynamoDB', b: 'Redshift', line: 'DynamoDB serves high-speed key-value lookups; Redshift runs large analytical scans and BI queries.' },
    { a: 'Athena', b: 'Redshift', line: 'Athena queries S3 directly and serverlessly, paying per scan; Redshift is a provisioned warehouse for repeated heavy analytics.' },
    { a: 'EC2', b: 'Lambda', line: 'EC2 gives you a virtual server you patch and manage; Lambda runs event-driven code with no servers and a 15-minute limit.' },
    { a: 'EC2', b: 'Fargate', line: 'EC2 is a server you manage; Fargate runs containers without any EC2 hosts to patch or scale.' },
    { a: 'ECS', b: 'EKS', line: 'ECS is AWS’s native container orchestrator; EKS is managed Kubernetes for teams that need the Kubernetes API and ecosystem.' },
    { a: 'CloudFront', b: 'Route 53', line: 'CloudFront caches content at edge locations; Route 53 is managed DNS that resolves names and routes traffic.' },
    { a: 'Direct Connect', b: 'VPN', line: 'Direct Connect is a dedicated private fibre link; VPN is an encrypted tunnel over the public internet.' },
    { a: 'Snowball', b: 'DataSync', line: 'Snowball moves data offline on a shipped device; DataSync transfers data online over the network on a schedule.' },
    { a: 'Cost Explorer', b: 'Budgets', line: 'Cost Explorer visualises past and forecast spend; Budgets alerts you when spend or usage crosses a threshold.' },
    { a: 'Cost Explorer', b: 'Pricing Calculator', line: 'Cost Explorer looks backwards at actual spend; Pricing Calculator estimates a future workload before you build it.' },
    { a: 'Budgets', b: 'Pricing Calculator', line: 'Budgets watches actual or forecast spend and alerts; Pricing Calculator estimates a configuration before deployment.' },
    { a: 'Reserved Instances', b: 'Spot Instances', line: 'Reserved Instances commit for 1–3 years for steady workloads; Spot uses spare capacity at up to 90% off but can be interrupted with a 2-minute warning.' },
    { a: 'Reserved Instances', b: 'Savings Plans', line: 'RIs commit to an instance family in a region; Savings Plans commit to $/hour of compute and apply more flexibly across EC2, Lambda and Fargate.' },
    { a: 'Spot Instances', b: 'Savings Plans', line: 'Spot is interruptible spare capacity; Savings Plans are a steady 1–3 year spend commitment for predictable workloads.' },
    { a: 'On-Demand Instances', b: 'Reserved Instances', line: 'On-Demand is pay-as-you-go with no commitment; Reserved Instances trade a 1–3 year commitment for a large discount.' },
    { a: 'IAM', b: 'Cognito', line: 'IAM controls access to AWS accounts and resources; Cognito manages customer sign-up and sign-in for your application.' },
    { a: 'IAM', b: 'IAM Identity Center', line: 'IAM is account-level identity and permissions; IAM Identity Center provides workforce single sign-on across AWS accounts and business apps.' },
    { a: 'Organizations', b: 'Control Tower', line: 'Organizations manages accounts, SCPs and consolidated billing; Control Tower builds a governed landing zone with guardrails on top.' },
    { a: 'Trusted Advisor', b: 'Artifact', line: 'Trusted Advisor recommends best-practice fixes; Artifact provides AWS compliance reports and agreements.' },
    { a: 'Config', b: 'Trusted Advisor', line: 'Config continuously records resource configuration and evaluates rules; Trusted Advisor gives a point-in-time best-practice checklist.' }
  ];

  /* ── Small utilities ───────────────────────────────────────── */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function compact(v) {
    if (typeof gymCompact === 'function') return gymCompact(v);
    return String(v == null ? '' : v).toLowerCase().replace(/^(aws|amazon)\s+/i, '').replace(/[^a-z0-9]/g, '');
  }
  function bare(v) {
    if (typeof gymBare === 'function') return gymBare(v);
    return String(v == null ? '' : v).toLowerCase().replace(/^(aws|amazon)\s+/i, '').replace(/\s+/g, ' ').trim();
  }
  function store(key, def) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function persist(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { }
  }
  function toastSafe(msg, type) {
    try { if (typeof toast === 'function') toast(msg, type || ''); } catch (e) { }
  }
  function confettiSafe() {
    try { if (typeof confettiBurst === 'function') confettiBurst(window.innerWidth / 2, 180); } catch (e) { }
  }

  /* ── Canonical schema map ──────────────────────────────────── */
  let _raw = null;

  function enrichFor(name) {
    return ENRICH_INDEX[compact(name)] || null;
  }

  function normalize(p) {
    const extra = enrichFor(p.name);
    const merged = Object.assign({}, p);
    if (extra) {
      ['tagline', 'what', 'when', 'notFor', 'trick', 'keywords', 'domain', 'color', 'connectsWith', 'dontConfuse'].forEach(k => {
        if (extra[k] != null) merged[k] = extra[k];
      });
    }
    merged.keywords = Array.isArray(merged.keywords) ? merged.keywords.slice() : [];
    merged.when = Array.isArray(merged.when) && merged.when.length ? merged.when.slice() : ['The scenario names one of its trigger keywords.'];
    merged.notFor = Array.isArray(merged.notFor) && merged.notFor.length ? merged.notFor.slice() : ['Not when a different service owns the clue.'];
    merged.connectsWith = Array.isArray(merged.connectsWith) && merged.connectsWith.length ? merged.connectsWith.slice() : [];
    merged.dontConfuse = Array.isArray(merged.dontConfuse) && merged.dontConfuse.length ? merged.dontConfuse.slice() : [];
    merged.trick = merged.trick || `${merged.name} — match the definition to the scenario.`;
    merged.what = merged.what || 'No plain-English definition stored yet.';
    merged.tagline = merged.tagline || `Look for: ${merged.keywords.slice(0, 2).join(' · ') || merged.name}`;
    merged.domain = merged.domain || 'Cloud Technology and Services';
    merged.color = merged.color || '#E9A92F';
    merged.icon = merged.icon || merged.groupIcon || 'assets/atelier-icons/cloud.svg';
    merged.level = masteryFor(merged.name);
    merged.masteryLabel = LEVELS[merged.level] || LEVELS[0];
    const aliasText = (typeof GYM_SERVICE_ALIAS_TEXT !== 'undefined' && GYM_SERVICE_ALIAS_TEXT[merged.name]) || [];
    merged.searchText = [
      merged.name, merged.groupTitle || '', merged.domain || '', merged.tagline || '',
      merged.what || '', ...(merged.keywords || []), ...aliasText
    ].join(' ').toLowerCase();
    return merged;
  }

  function rawList() {
    if (_raw) return _raw;
    const out = [];
    const seen = new Set();
    try {
      (typeof GYM_CRAM_GROUPS !== 'undefined' ? GYM_CRAM_GROUPS : []).forEach(g => {
        (g.services || []).forEach(s => {
          const p = (typeof gymProfile === 'function') ? gymProfile(s.n) : null;
          if (!p) return;
          const n = normalize(p);
          n.groupId = g.id;
          n.groupTitle = g.title;
          n.inCram = true;
          if (!seen.has(compact(n.name))) {
            seen.add(compact(n.name));
            out.push(n);
          }
        });
      });
    } catch (e) { console.error('schema build failed', e); }
    _raw = out;
    return out;
  }

  function list() {
    return rawList().map(s => Object.assign({}, s, {
      level: masteryFor(s.name),
      masteryLabel: LEVELS[masteryFor(s.name)] || LEVELS[0]
    }));
  }

  function get(name) {
    const target = String(name == null ? '' : name).trim();
    if (!target) return null;
    let canonical = target;
    try {
      if (typeof gymFindService === 'function') {
        const hit = gymFindService(target);
        if (hit && hit.name) canonical = hit.name;
      }
    } catch (e) { }
    const found = rawList().find(s => compact(s.name) === compact(canonical));
    if (found) return Object.assign({}, found, { level: masteryFor(found.name), masteryLabel: LEVELS[masteryFor(found.name)] || LEVELS[0] });
    try {
      if (typeof gymProfile === 'function') {
        const p = gymProfile(canonical);
        if (p) {
          const n = normalize(p);
          n.inCram = !!p.inCram;
          return n;
        }
      }
    } catch (e) { }
    return null;
  }

  function search(q) {
    const needle = String(q || '').toLowerCase().trim();
    if (!needle) return list().slice(0, 12);
    const words = needle.split(/\s+/).filter(Boolean);
    return list()
      .map(s => {
        let score = 0;
        if (s.name.toLowerCase() === needle) score += 100;
        if (s.name.toLowerCase().startsWith(needle)) score += 40;
        if (s.name.toLowerCase().includes(needle)) score += 25;
        if (s.keywords.some(k => String(k).toLowerCase().includes(needle))) score += 12;
        if (s.searchText.includes(needle)) score += 8;
        words.forEach(w => { if (s.searchText.includes(w)) score += 2; });
        return { s, score };
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(x => x.s)
      .slice(0, 30);
  }

  /* ── Mastery ───────────────────────────────────────────────── */
  function masteryStore() { return store(MASTERY_KEY, {}); }
  function saveMastery(m) { persist(MASTERY_KEY, m); }
  function masteryFor(name) {
    const m = masteryStore()[name];
    if (!m) return 0;
    const lvl = Number(m.level);
    return isNaN(lvl) ? 0 : Math.max(0, Math.min(4, lvl));
  }
  function rate(name, level) {
    const s = get(name);
    if (!s) return;
    const m = masteryStore();
    const e = m[s.name] || { seen: 0, got: 0, streak: 0, level: 0, last: 0 };
    e.seen = (e.seen || 0) + 1;
    e.level = Math.max(0, Math.min(4, Number(level) || 0));
    e.last = Date.now();
    e.got = (e.got || 0) + (e.level >= 2 ? 1 : 0);
    if (e.level >= 3) e.streak = (e.streak || 0) + 1; else if (e.level <= 1) e.streak = 0;
    const days = LEVEL_DAYS[e.level] || 1;
    e.nextDue = Date.now() + days * 86400000;
    m[s.name] = e;
    saveMastery(m);
  }
  function dueList() {
    const now = Date.now();
    return list().filter(s => {
      const m = masteryStore()[s.name];
      return !!m && masteryFor(s.name) >= 1 && masteryFor(s.name) < 4 && (m.nextDue || 0) <= now;
    });
  }
  function newList() { return list().filter(s => masteryFor(s.name) === 0); }
  function staleList() {
    const cutoff = Date.now() - REVIEW_AFTER_DAYS * 86400000;
    return list().filter(s => {
      const m = masteryStore()[s.name];
      return masteryFor(s.name) > 0 && masteryFor(s.name) < 4 && (!m || (m.last || 0) < cutoff);
    });
  }
  function stats() {
    const all = list();
    const counts = [0, 0, 0, 0, 0];
    all.forEach(s => { counts[masteryFor(s.name)]++; });
    return {
      total: all.length,
      counts,
      mastered: counts[4],
      learning: counts[1] + counts[2] + counts[3],
      fresh: counts[0],
      due: dueList().length
    };
  }

  /* ── Card renderer (used everywhere) ───────────────────────── */
  function cardHTML(input, opts) {
    const s = typeof input === 'string' ? get(input) : input;
    if (!s) return `<div class="schema-empty">No schema found for <b>${esc(input)}</b>.</div>`;
    const o = opts || {};
    const level = masteryFor(s.name);
    const col = s.color || '#E9A92F';
    const when = (s.when || []).slice(0, o.compact ? 2 : 4);
    const notFor = (s.notFor || []).slice(0, o.compact ? 2 : 4);
    const connects = (s.connectsWith || []).slice(0, o.compact ? 3 : 5);
    const confuse = (s.dontConfuse || []).slice(0, o.compact ? 2 : 4);
    const kws = (s.keywords || []).slice(0, o.compact ? 4 : 6);
    const actions = o.actions !== false;
    return `<article class="schema-card${o.compact ? ' is-compact' : ''}" data-svc="${esc(s.name)}" style="--sc:${esc(col)};--sc-soft:${esc(col)}14;--sc-line:${esc(col)}55">
      <div class="schema-card-head">
        <img class="schema-card-icon" src="${esc(s.icon)}" alt="" loading="lazy" onerror="this.style.display='none'">
        <div class="schema-card-title-wrap">
          <div class="schema-card-domain">${esc(s.domain)}${s.groupTitle ? ' · ' + esc(s.groupTitle) : ''}</div>
          <div class="schema-card-title gym-svc-title">${esc(s.name)}</div>
          <div class="schema-card-tagline">${esc(s.tagline)}</div>
        </div>
        <span class="schema-mastery m${level}">${esc(LEVELS[level] || 'New')}</span>
      </div>
      ${kws.length ? `<div class="schema-kw">${kws.map(k => `<span class="schema-kw-chip gym-kw-chip">${esc(k)}</span>`).join('')}</div>` : ''}
      <div class="schema-grid">
        <div class="schema-box">
          <div class="schema-box-title">📌 What it does</div>
          <p>${esc(s.what)}</p>
        </div>
        <div class="schema-box schema-box-use">
          <div class="schema-box-title">✅ Use it when</div>
          <ul>${when.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
        </div>
        <div class="schema-box schema-box-not">
          <div class="schema-box-title">⛔ Not for</div>
          <ul>${notFor.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>
        ${connects.length ? `<div class="schema-box schema-box-join">
          <div class="schema-box-title">🔗 Connects with</div>
          <ul>${connects.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>` : ''}
        ${confuse.length ? `<div class="schema-box schema-box-trap">
          <div class="schema-box-title">⚠️ Do not confuse with</div>
          <ul>${confuse.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>` : ''}
      </div>
      <div class="schema-hook">
        <span class="schema-hook-icon">🧠</span>
        <div><b>Memory hook</b><p>${esc(s.trick)}</p></div>
      </div>
      ${actions ? `<div class="schema-card-actions">
        <button class="btn btn-primary btn-sm" data-svc="${esc(s.name)}" onclick="SCHEMA.focus([this.dataset.svc])">🧠 Study</button>
        <button class="btn btn-secondary btn-sm" data-svc="${esc(s.name)}" onclick="SCHEMA.openCompare(this.dataset.svc)">⇄ Compare</button>
      </div>` : ''}
    </article>`;
  }

  function miniHTML(s) {
    const level = masteryFor(s.name);
    return `<button type="button" class="schema-mini m${level}${level === 4 ? ' is-mastered' : ''}" data-svc="${esc(s.name)}" data-domain="${esc(s.domain)}" data-search="${esc(s.searchText)}" onclick="if(typeof openTerminologyService==='function'){openTerminologyService(this.dataset.svc)}else{SCHEMA.focus([this.dataset.svc])}">
      <span class="schema-mini-top">
        <img class="schema-mini-icon" src="${esc(s.icon)}" alt="" loading="lazy" onerror="this.style.display='none'">
        <span class="schema-mini-name">${esc(s.name)}</span>
      </span>
      <span class="schema-mini-tag">${esc(s.tagline)}</span>
      <span class="schema-mini-kws">${(s.keywords || []).slice(0, 3).map(k => `<span class="schema-mini-kw">${esc(k)}</span>`).join('')}</span>
      <span class="schema-mini-foot">
        <span class="schema-mini-mastery m${level}">${esc(LEVELS[level] || 'New')}</span>
        <span class="schema-mini-hint">Open profile →</span>
      </span>
    </button>`;
  }

  /* ── Schema Library ────────────────────────────────────────── */
  const state = { q: '', domain: 'All', focus: null };

  function domainChips() {
    const present = [];
    list().forEach(s => { if (s.domain && !present.includes(s.domain)) present.push(s.domain); });
    const domains = ['All'].concat(present);
    return domains.map(d => `<button type="button" class="schema-chip${state.domain === d ? ' active' : ''}" data-domain="${esc(d)}" onclick="SCHEMA.setDomain('${esc(d)}')">${esc(d === 'All' ? 'All ' + list().length : d)}</button>`).join('');
  }

  function renderSchemaLibrary() {
    const all = list();
    const st = stats();
    const groups = GYM_CRAM_GROUPS.map((g, gi) => {
      const cards = all.filter(s => s.groupId === g.id);
      if (!cards.length) return '';
      return `<section class="schema-group${gi === 0 ? ' open' : ''}" data-group-id="${esc(g.id)}">
        <button type="button" class="schema-group-head" onclick="SCHEMA.toggleGroup('${esc(g.id)}')" aria-expanded="${gi === 0 ? 'true' : 'false'}">
          <img class="schema-group-ico" src="${esc(g.icon)}" alt="" loading="lazy" onerror="this.style.display='none'">
          <span>
            <span class="schema-group-title">${esc(g.title)}</span>
            <span class="schema-group-blurb">${esc(g.blurb)}</span>
          </span>
          <span class="schema-group-count">${cards.length} cards</span>
          <span class="schema-group-chev">▾</span>
        </button>
        <div class="schema-group-body"><div class="schema-cards-grid">${cards.map(miniHTML).join('')}</div></div>
      </section>`;
    }).join('');
    return `<div class="schema-lib" id="schema-library">
      <section class="schema-lib-hero">
        <div class="schema-lib-eyebrow">CLF-C02 v1.3 · ${all.length} in-scope services</div>
        <h1 class="schema-lib-title">The Schema <em>Library</em></h1>
        <p class="schema-lib-sub">Every service in one mental slot: what it does, when to use it, what it is <b>not</b> for, what it connects with, and the hook that makes it stick. Learn by relationships (family → joins → trap), then use Focus Mode to retrieve it from clues — not the name.</p>
        <div class="schema-lib-tools">
          <div class="schema-search-wrap">
            <span class="schema-search-ico" aria-hidden="true">⌕</span>
            <input class="schema-lib-search" id="schema-lib-search" type="search" placeholder="Search service, keyword or clue…" autocomplete="off" oninput="SCHEMA.filterLibrary(this.value)" aria-label="Search schemas">
          </div>
          <button class="btn btn-primary btn-sm" onclick="SCHEMA.focusDue()">🧠 Study due</button>
          <button class="btn btn-secondary btn-sm" onclick="SCHEMA.openCompare()">⇄ Compare</button>
        </div>
        <div class="schema-chips" id="schema-domain-chips">${domainChips()}</div>
        <div class="schema-lib-meta">
          <span><b>${st.mastered}</b> mastered</span>
          <span>·</span>
          <span><b>${st.learning}</b> learning</span>
          <span>·</span>
          <span><b>${st.fresh}</b> new</span>
          <span>·</span>
          <span><b>${st.due}</b> due for review</span>
          <div class="schema-lib-actions">
            <button class="btn btn-secondary btn-sm" onclick="SCHEMA.expandAll(true)">Expand all</button>
            <button class="btn btn-secondary btn-sm" onclick="SCHEMA.expandAll(false)">Collapse all</button>
          </div>
        </div>
      </section>
      <div id="schema-lib-groups">
      <section class="schema-group open" data-group-id="exam-traps">
        <button type="button" class="schema-group-head" onclick="SCHEMA.toggleGroup('exam-traps')" aria-expanded="true">
          <span class="schema-group-ico" aria-hidden="true" style="font-size:1rem">⚠️</span>
          <span>
            <span class="schema-group-title">Exam trap rules (connect the dots)</span>
            <span class="schema-group-blurb">Learn families + joins + “do NOT confuse” pairs. This is the schema method.</span>
          </span>
          <span class="schema-group-count">7 rules</span>
          <span class="schema-group-chev">▾</span>
        </button>
        <div class="schema-group-body"><div class="schema-cards-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:.75rem;padding:.25rem 0 .5rem">
          <div class="schema-box schema-box-trap"><div class="schema-box-title">1) Monitoring family (NOT same job)</div><ul><li><b>CloudTrail</b> = WHO did what (API audit/CCTV)</li><li><b>CloudWatch</b> = IS IT HEALTHY? (metrics/logs/alarms)</li><li><b>AWS Config</b> = WHAT WAS CONFIGURED? (history/compliance)</li><li><b>X-Ray</b> = WHERE is request slow? (tracing)</li></ul></div>
          <div class="schema-box schema-box-trap"><div class="schema-box-title">2) Security detection (different jobs)</div><ul><li><b>GuardDuty</b> = threat detection (burglar alarm)</li><li><b>Inspector</b> = vulnerability/CVE scan (weak locks)</li><li><b>Macie</b> = PII/sensitive data in S3 (metal detector)</li><li><b>Security Hub</b> = central security findings view</li></ul></div>
          <div class="schema-box schema-box-trap"><div class="schema-box-title">3) Network protection</div><ul><li><b>Shield</b> = DDoS protection</li><li><b>WAF</b> = SQLi/XSS/Layer 7 web filtering</li><li><b>Security Group</b> = stateful instance/ENI firewall (allow only)</li><li><b>NACL</b> = stateless subnet firewall (allow + deny)</li></ul></div>
          <div class="schema-box schema-box-trap"><div class="schema-box-title">4) Messaging / integration</div><ul><li><b>SQS</b> = queue/buffer (pull, decouple)</li><li><b>SNS</b> = pub/sub fan-out (push)</li><li><b>EventBridge</b> = event bus/rules/schedules</li><li><b>Step Functions</b> = workflow/state machine orchestration</li></ul></div>
          <div class="schema-box schema-box-trap"><div class="schema-box-title">5) Storage choices</div><ul><li><b>S3</b> = object storage (HTTP, unlimited)</li><li><b>EBS</b> = block disk for ONE EC2 in ONE AZ</li><li><b>EFS</b> = shared Linux file system across AZs/instances</li><li><b>Glacier</b> = archive (cheap, slower retrieval)</li></ul></div>
          <div class="schema-box schema-box-trap"><div class="schema-box-title">6) Database choices</div><ul><li><b>RDS/Aurora</b> = relational SQL (OLTP)</li><li><b>DynamoDB</b> = NoSQL key-value, serverless, ms latency</li><li><b>Redshift</b> = OLAP analytics/data warehouse</li><li><b>ElastiCache</b> = in-memory cache (not primary DB)</li></ul></div>
          <div class="schema-box schema-box-join"><div class="schema-box-title">7) High-value joins (know cold)</div><ul><li><b>S3 + CloudFront + Route 53 + WAF/Shield</b> = secure global static site</li><li><b>EC2 + EBS + ALB + Auto Scaling + Multi-AZ</b> = HA web tier</li><li><b>API Gateway + Lambda + DynamoDB + Cognito</b> = serverless app</li><li><b>SNS + SQS + Lambda</b> = fan-out decoupling</li><li><b>CloudTrail + GuardDuty + Detective</b> = detect/investigate incident</li></ul></div>
        </div></div>
      </section>
      ${groups}</div>
      <div class="schema-empty" id="schema-lib-empty" style="display:none">No schema matches that clue. Try <b>PII</b>, <b>queue</b>, <b>DNS</b> or <b>11 nines</b>.</div>
    </div>`;
  }

  function filterLibrary(q) {
    state.q = String(q || '').toLowerCase().trim();
    applyFilter();
  }

  function setDomain(domain) {
    state.domain = domain || 'All';
    document.querySelectorAll('#schema-domain-chips .schema-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.domain === state.domain);
    });
    applyFilter();
  }

  function applyFilter() {
    const q = state.q;
    let any = false;
    document.querySelectorAll('#schema-lib-groups .schema-group').forEach(group => {
      const minis = group.querySelectorAll('.schema-mini');
      // Static/info groups (e.g. exam trap rules) have no schema-mini cards.
      if (!minis.length) {
        const text = (group.textContent || '').toLowerCase();
        const show = (!q || text.includes(q)) && (state.domain === 'All');
        group.style.display = show ? '' : 'none';
        if (show) any = true;
        return;
      }
      let visible = 0;
      minis.forEach(card => {
        const domainOK = state.domain === 'All' || card.dataset.domain === state.domain;
        const hit = domainOK && (!q || (card.dataset.search || '').includes(q));
        card.style.display = hit ? '' : 'none';
        if (hit) visible++;
      });
      group.style.display = visible ? '' : 'none';
      const count = group.querySelector('.schema-group-count');
      if (count) count.textContent = visible + (visible === 1 ? ' card' : ' cards');
      if ((q || state.domain !== 'All') && visible) {
        group.classList.add('open');
        const head = group.querySelector('.schema-group-head');
        if (head) head.setAttribute('aria-expanded', 'true');
      }
      if (visible) any = true;
    });
    const empty = document.getElementById('schema-lib-empty');
    if (empty) empty.style.display = any ? 'none' : '';
  }

  function toggleGroup(id) {
    const group = document.querySelector('#schema-lib-groups .schema-group[data-group-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    if (!group) return;
    const open = group.classList.toggle('open');
    const head = group.querySelector('.schema-group-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function expandAll(open) {
    document.querySelectorAll('#schema-lib-groups .schema-group').forEach(group => {
      group.classList.toggle('open', !!open);
      const head = group.querySelector('.schema-group-head');
      if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function openLibrary(domain) {
    state.domain = domain || 'All';
    state.q = '';
    try {
      if (typeof navigate === 'function') navigate('schemas');
    } catch (e) { }
    setTimeout(() => {
      const input = document.getElementById('schema-lib-search');
      if (input) input.value = '';
      document.querySelectorAll('#schema-domain-chips .schema-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.domain === state.domain);
      });
      applyFilter();
    }, 80);
  }

  /* ── Compare ───────────────────────────────────────────────── */
  function matches(name, schema) {
    const a = compact(name), b = compact(schema && schema.name);
    return !!a && !!b && (a === b || a.includes(b) || b.includes(a));
  }

  function compareLine(aInput, bInput) {
    const a = typeof aInput === 'string' ? get(aInput) : aInput;
    const b = typeof bInput === 'string' ? get(bInput) : bInput;
    if (!a || !b) return 'Choose two services to compare.';
    const pair = COMPARE_PAIRS.find(p => (matches(p.a, a) && matches(p.b, b)) || (matches(p.a, b) && matches(p.b, a)));
    if (pair) return pair.line;
    const bWords = [b.name, bare(b.name)].map(x => x.toLowerCase()).filter(x => x.length > 2);
    const notForHit = (a.notFor || []).find(n => bWords.some(w => n.toLowerCase().includes(w)));
    if (notForHit) return `${a.name}: ${notForHit.replace(/\.$/, '')}. ${b.name}: ${(b.tagline || '').replace(/\.$/, '')}.`;
    return `${a.name} is ${(a.tagline || '').replace(/\.$/, '').toLowerCase()}. ${b.name} is ${(b.tagline || '').replace(/\.$/, '').toLowerCase()}.`;
  }

  function compareHTML(aName, bName) {
    const a = get(aName), b = get(bName);
    if (!a || !b) return `<div class="schema-empty">Pick two services to compare.</div>`;
    if (a.name === b.name) return `<div class="schema-empty">Pick two different services.</div>`;
    return `<div class="schema-compare-grid">
      <div class="schema-compare-col">${cardHTML(a, { compact: true, actions: false })}</div>
      <div class="schema-compare-col">${cardHTML(b, { compact: true, actions: false })}</div>
    </div>
    <div class="schema-compare-line"><b>The one-line difference:</b> ${esc(compareLine(a, b))}</div>
    <div class="schema-answer-actions" style="justify-content:center;margin-top:.7rem">
      <button class="btn btn-primary btn-sm" data-svc="${esc(a.name)}" onclick="SCHEMA.focus([this.dataset.svc])">🧠 Study ${esc(a.name)}</button>
      <button class="btn btn-secondary btn-sm" data-svc="${esc(b.name)}" onclick="SCHEMA.focus([this.dataset.svc])">🧠 Study ${esc(b.name)}</button>
    </div>`;
  }

  function ensureCompareOverlay() {
    let ov = document.getElementById('schema-compare-overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'schema-compare-overlay';
    ov.className = 'schema-compare-overlay';
    ov.innerHTML = `<div class="schema-compare-shell">
      <div class="schema-compare-top">
        <b>⇄ Compare schemas — learn the difference</b>
        <button type="button" class="schema-focus-close" onclick="SCHEMA.closeCompare()" aria-label="Close compare">✕</button>
      </div>
      <div class="schema-compare-selects">
        <select id="schema-cmp-a" aria-label="First service" onchange="SCHEMA.renderCompare()"></select>
        <span class="schema-compare-vs">vs</span>
        <select id="schema-cmp-b" aria-label="Second service" onchange="SCHEMA.renderCompare()"></select>
        <button type="button" class="btn btn-primary btn-sm" onclick="SCHEMA.renderCompare()">Compare</button>
      </div>
      <div class="schema-compare-body" id="schema-compare-body"></div>
    </div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target === ov) closeCompare(); });
    return ov;
  }

  function fillCompareSelects(aName) {
    const selA = document.getElementById('schema-cmp-a');
    const selB = document.getElementById('schema-cmp-b');
    if (!selA || !selB) return;
    const all = list().slice().sort((x, y) => x.name.localeCompare(y.name));
    const opts = all.map(s => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    const a = aName && get(aName);
    if (a) {
      selA.value = a.name;
      const pair = COMPARE_PAIRS.find(p => matches(p.a, a) || matches(p.b, a));
      let partner = null;
      if (pair) partner = matches(pair.a, a) ? pair.b : pair.a;
      let b = partner ? get(partner) : null;
      if (!b) {
        const sameGroup = all.filter(s => s.groupId === a.groupId && s.name !== a.name);
        b = sameGroup[0] || all.find(s => s.name !== a.name);
      }
      if (b) selB.value = b.name;
    } else {
      selA.value = all[0] ? all[0].name : '';
      selB.value = all[1] ? all[1].name : selA.value;
    }
  }

  function openCompare(aName) {
    const ov = ensureCompareOverlay();
    fillCompareSelects(aName);
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCompare();
  }

  function closeCompare() {
    const ov = document.getElementById('schema-compare-overlay');
    if (ov) ov.classList.remove('open');
    if (!document.getElementById('schema-focus-overlay')?.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  function renderCompare() {
    const a = document.getElementById('schema-cmp-a');
    const b = document.getElementById('schema-cmp-b');
    const body = document.getElementById('schema-compare-body');
    if (!a || !b || !body) return;
    if (a.value === b.value) {
      const all = list();
      const alt = all.find(s => s.name !== a.value);
      if (alt) b.value = alt.name;
    }
    body.innerHTML = compareHTML(a.value, b.value);
  }

  /* ── Focus Mode ────────────────────────────────────────────── */
  function ensureFocusOverlay() {
    let ov = document.getElementById('schema-focus-overlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'schema-focus-overlay';
    ov.className = 'schema-focus-overlay';
    ov.innerHTML = `<div class="schema-focus-shell">
      <div class="schema-focus-top">
        <div class="schema-focus-brand">🧠 Schema Focus</div>
        <div class="schema-focus-progress">
          <span class="schema-focus-count" id="schema-focus-count">1 / 1</span>
          <div class="schema-focus-bar"><i id="schema-focus-bar"></i></div>
        </div>
        <button type="button" class="schema-focus-close" onclick="SCHEMA.closeFocus()" aria-label="Close focus mode">✕</button>
      </div>
      <div class="schema-focus-body" id="schema-focus-body"></div>
      <div class="schema-focus-foot">
        <button type="button" class="schema-focus-nav" id="schema-focus-prev" onclick="SCHEMA.prevFocus()">← Prev</button>
        <span class="schema-focus-hint">Space reveal · 1 Again · 2 Got it · 3 Mastered · Esc close</span>
        <button type="button" class="schema-focus-nav" id="schema-focus-next" onclick="SCHEMA.nextFocus()">Next →</button>
      </div>
    </div>`;
    document.body.appendChild(ov);
    return ov;
  }

  function focus(names, startIndex) {
    let arr = Array.isArray(names) ? names : (names ? [names] : []);
    let deck = arr.map(n => (typeof n === 'string' ? get(n) : n)).filter(Boolean);
    if (!deck.length) deck = dueList().length ? dueList().slice(0, 10) : newList().slice(0, 10);
    if (!deck.length) deck = list().slice(0, 10);
    if (!deck.length) return;
    const ov = ensureFocusOverlay();
    state.focus = {
      deck,
      idx: Math.max(0, Math.min(deck.length - 1, Number(startIndex) || 0)),
      revealed: false,
      rated: 0,
      done: false,
      prevOverflow: document.body.style.overflow
    };
    document.body.style.overflow = 'hidden';
    ov.classList.add('open');
    renderFocus();
    setTimeout(() => { const close = ov.querySelector('.schema-focus-close'); if (close) close.focus(); }, 60);
  }

  function renderFocus() {
    const f = state.focus;
    if (!f) return;
    const body = document.getElementById('schema-focus-body');
    const count = document.getElementById('schema-focus-count');
    const bar = document.getElementById('schema-focus-bar');
    const prev = document.getElementById('schema-focus-prev');
    const next = document.getElementById('schema-focus-next');
    if (!body || !count || !bar) return;
    if (f.done) {
      count.textContent = 'Complete';
      bar.style.width = '100%';
      if (prev) prev.disabled = true;
      if (next) next.textContent = 'Done';
      return;
    }
    const s = f.deck[f.idx];
    count.textContent = `${f.idx + 1} / ${f.deck.length}`;
    bar.style.width = `${Math.round(((f.idx) / f.deck.length) * 100)}%`;
    if (prev) prev.disabled = f.idx <= 0;
    if (next) next.textContent = f.idx >= f.deck.length - 1 ? 'Finish' : 'Next →';
    if (!f.revealed) {
      const clues = (s.keywords || []).slice(0, 7);
      body.innerHTML = `<div class="schema-focus-prompt">
        <div class="schema-focus-domain">${esc(s.domain)}${s.groupTitle ? ' · ' + esc(s.groupTitle) : ''}</div>
        <div class="schema-focus-ask">Which service matches these clues?</div>
        <div class="schema-focus-clues">${clues.length ? clues.map(k => `<span class="schema-focus-clue">${esc(k)}</span>`).join('') : `<span class="schema-focus-clue">${esc(s.tagline)}</span>`}</div>
        <div class="schema-focus-prompt-hint">Say the service name out loud, then reveal the card. Retrieval first, recognition second.</div>
        <button type="button" class="btn btn-primary" onclick="SCHEMA.reveal()">Reveal schema</button>
      </div>`;
    } else {
      body.innerHTML = `<div class="schema-focus-reveal">
        ${cardHTML(s, { actions: false })}
        <div class="schema-focus-actions">
          <button type="button" class="btn btn-secondary" onclick="SCHEMA.speakCurrent()">🔊 Listen</button>
        <button type="button" class="btn btn-secondary" onclick="SCHEMA.compareCurrent()">⇄ Compare trap</button>
          <button type="button" class="btn schema-rate again" onclick="SCHEMA.rateFocus(1)">1 · Again</button>
          <button type="button" class="btn schema-rate got" onclick="SCHEMA.rateFocus(2)">2 · Got it</button>
          <button type="button" class="btn schema-rate mastered" onclick="SCHEMA.rateFocus(4)">3 · Mastered</button>
        </div>
      </div>`;
    }
  }

  function reveal() {
    if (!state.focus || state.focus.done) return;
    state.focus.revealed = true;
    renderFocus();
  }

  function rateFocus(level) {
    const f = state.focus;
    if (!f || f.done) return;
    const s = f.deck[f.idx];
    rate(s.name, level);
    f.rated++;
    if (level === 4) confettiSafe();
    toastSafe(`${s.name} · ${LEVELS[level] || 'Updated'}`, level >= 2 ? 'ok' : '');
    setTimeout(() => {
      if (!state.focus || state.focus.done) return;
      if (f.idx < f.deck.length - 1) {
        f.idx++;
        f.revealed = false;
        renderFocus();
      } else {
        finishFocus();
      }
    }, 260);
  }

  function nextFocus() {
    const f = state.focus;
    if (!f) return;
    if (f.done) { closeFocus(); return; }
    if (f.idx < f.deck.length - 1) {
      f.idx++;
      f.revealed = false;
      renderFocus();
    } else {
      finishFocus();
    }
  }

  function prevFocus() {
    const f = state.focus;
    if (!f || f.done || f.idx <= 0) return;
    f.idx--;
    f.revealed = false;
    renderFocus();
  }

  function finishFocus() {
    const f = state.focus;
    if (!f) return;
    f.done = true;
    const body = document.getElementById('schema-focus-body');
    const count = document.getElementById('schema-focus-count');
    const bar = document.getElementById('schema-focus-bar');
    const next = document.getElementById('schema-focus-next');
    if (count) count.textContent = 'Complete';
    if (bar) bar.style.width = '100%';
    if (next) next.textContent = 'Done';
    if (!body) return;
    const mastered = f.deck.filter(s => masteryFor(s.name) === 4).length;
    body.innerHTML = `<div class="schema-focus-done">
      <div class="big">🧠</div>
      <h3>Loop complete</h3>
      <p>You retrieved ${f.rated || f.deck.length} schema${(f.rated || f.deck.length) === 1 ? '' : 's'} from their clues. The next review is already scheduled.</p>
      <div class="schema-focus-done-stats">
        <div class="schema-focus-done-stat"><b>${f.rated || f.deck.length}</b><span>Reviewed</span></div>
        <div class="schema-focus-done-stat"><b>${mastered}</b><span>Mastered</span></div>
        <div class="schema-focus-done-stat"><b>${f.deck.length}</b><span>In loop</span></div>
      </div>
      <div class="schema-focus-actions">
        <button type="button" class="btn btn-primary" onclick="SCHEMA.focusDue()">▶ Another loop</button>
        <button type="button" class="btn btn-secondary" onclick="SCHEMA.closeFocus();navigate('schemas')">📚 Browse library</button>
        <button type="button" class="btn btn-secondary" onclick="SCHEMA.closeFocus();startPractice('mixed',null,10)">🎯 Apply 10 questions</button>
      </div>
    </div>`;
  }

  function closeFocus() {
    const ov = document.getElementById('schema-focus-overlay');
    if (ov) ov.classList.remove('open');
    const f = state.focus;
    if (!document.getElementById('schema-compare-overlay')?.classList.contains('open')) {
      document.body.style.overflow = f && f.prevOverflow != null ? f.prevOverflow : '';
    }
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { }
    state.focus = null;
  }

  function compareCurrent() {
    const f = state.focus;
    if (!f || f.done) return;
    const s = f.deck[f.idx];
    if (s) openCompare(s.name);
  }

  function speakCurrent() {
    const f = state.focus;
    if (!f || f.done) return;
    const s = f.deck[f.idx];
    if (!('speechSynthesis' in window)) {
      toastSafe('Audio is not available in this browser.', 'err');
      return;
    }
    try {
      speechSynthesis.cancel();
      const text = `${s.name}. ${s.what} Use it when: ${(s.when || []).join('. ')}. Not for: ${(s.notFor || []).join('. ')}. Memory hook: ${s.trick}`;
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      u.pitch = 1;
      u.onend = () => {
        setTimeout(() => {
          try {
            const p = new SpeechSynthesisUtterance('Now say it back in your own words.');
            p.rate = 0.95;
            speechSynthesis.speak(p);
          } catch (e) { }
        }, 2600);
      };
      speechSynthesis.speak(u);
    } catch (e) {
      toastSafe('Audio could not start.', 'err');
    }
  }

  function focusDue() {
    const due = dueList();
    const fresh = newList();
    let deck = due.length ? due : fresh;
    if (!deck.length) deck = list().filter(s => masteryFor(s.name) < 4);
    if (!deck.length) deck = list();
    focus(deck.slice(0, 10).map(s => s.name));
  }

  /* ── Today card ────────────────────────────────────────────── */
  function todayDeck() {
    const due = dueList();
    if (due.length) return due.slice(0, 5);
    const fresh = newList();
    if (fresh.length) return fresh.slice(0, 5);
    return list().slice(0, 5);
  }

  function todayHTML() {
    const all = list();
    if (!all.length) return '';
    const st = stats();
    const due = dueList();
    const fresh = newList();
    const deck = todayDeck();
    window.__schemaTodayDeck = deck.map(s => s.name);
    const title = st.mastered === 0
      ? 'Build your first <em>5 schemas</em>'
      : (due.length ? `${due.length} schema${due.length === 1 ? '' : 's'} ready for <em>review</em>` : `Add <em>5 new schemas</em> to your map`);
    const sub = due.length
      ? 'Retrieve each service from its clues, reveal the card, then rate yourself. Two minutes now beats an hour of rereading.'
      : 'Each card follows the same loop: clues → service → what / when / not-for → rate yourself. That is how the pattern becomes automatic.';
    const activeStep = due.length ? 1 : 0;
    const steps = ['Learn', 'Recall', 'Discriminate', 'Apply', 'Review'];
    return `<section class="schema-today" id="schema-today">
      <div class="schema-today-head">
        <div>
          <div class="schema-today-eyebrow">Your next loop · 5 minutes</div>
          <div class="schema-today-title">${title}</div>
          <div class="schema-today-sub">${sub}</div>
        </div>
        <div class="schema-today-stats">
          <div class="schema-today-stat"><b>${st.mastered}</b><span>Mastered</span></div>
          <div class="schema-today-stat is-blue"><b>${st.due}</b><span>Due</span></div>
          <div class="schema-today-stat is-green"><b>${st.fresh}</b><span>New</span></div>
        </div>
      </div>
      <div class="schema-loop">
        ${steps.map((s, i) => `${i ? '<span class="schema-loop-arrow">→</span>' : ''}<span class="schema-loop-step${i === activeStep ? ' is-active' : ''}">${i + 1} ${s}</span>`).join('')}
      </div>
      <div class="schema-today-actions">
        <button type="button" class="btn btn-primary" onclick="SCHEMA.todayStart()">▶ Start loop</button>
        <button type="button" class="btn btn-secondary" onclick="navigate('schemas')">📚 Browse ${all.length} schemas</button>
        <button type="button" class="btn btn-secondary" onclick="startPractice('mixed',null,10)">🎯 Apply: 10 questions</button>
      </div>
    </section>`;
  }

  function todayStart() {
    const names = window.__schemaTodayDeck && window.__schemaTodayDeck.length ? window.__schemaTodayDeck : todayDeck().map(s => s.name);
    focus(names);
  }

  function duePanelHTML() {
    const due = dueList();
    const fresh = newList();
    return `<div class="schema-due-panel" id="schema-due-panel">
      <div class="copy">
        <div class="schema-due-title">🧠 ${due.length ? due.length + ' schema' + (due.length === 1 ? '' : 's') + ' due for review' : 'No schemas due — learn a new one'}</div>
        <div class="schema-due-sub">Trigger → service → what / when / not-for. Retrieval is the review.</div>
      </div>
      <button type="button" class="btn btn-primary" onclick="SCHEMA.focusDue()">${due.length ? 'Review schemas' : (fresh.length ? 'Study new schemas' : 'Study schemas')}</button>
    </div>`;
  }

  function progressPanelHTML() {
    const st = stats();
    const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
    return `<div class="schema-progress-panel" id="schema-progress-panel">
      <div class="copy">
        <div class="schema-progress-title">🧠 Schema mastery — ${st.mastered} of ${st.total} mastered</div>
        <div class="schema-progress-sub">Definition → recognition → discrimination → mastery. Question accuracy feeds this automatically.</div>
        <div class="schema-progress-legend">
          <span class="schema-progress-pill"><b>${st.counts[0]}</b> New</span>
          <span class="schema-progress-pill"><b>${st.counts[1]}</b> Seen</span>
          <span class="schema-progress-pill"><b>${st.counts[2]}</b> Recognised</span>
          <span class="schema-progress-pill"><b>${st.counts[3]}</b> Discriminated</span>
          <span class="schema-progress-pill"><b>${st.counts[4]}</b> Mastered</span>
        </div>
      </div>
      <div class="schema-progress-track" title="${pct}% mastered">
        <i class="p1" style="width:${(st.counts[1] / st.total) * 100}%"></i>
        <i class="p2" style="width:${(st.counts[2] / st.total) * 100}%"></i>
        <i class="p3" style="width:${(st.counts[3] / st.total) * 100}%"></i>
        <i class="p4" style="width:${(st.counts[4] / st.total) * 100}%"></i>
      </div>
      <button type="button" class="btn btn-primary" onclick="SCHEMA.focusDue()">🧠 Review due</button>
    </div>`;
  }

  function roadmapPanelHTML() {
    const deck = todayDeck();
    return `<div class="schema-roadmap-panel" id="schema-roadmap-panel">
      <div class="copy">
        <div class="schema-roadmap-title">🧠 Today’s schema loop</div>
        <div class="schema-roadmap-sub">${deck.length} cards · 5 minutes · the fastest way to make today’s study stick.</div>
      </div>
      <button type="button" class="btn btn-primary" onclick="SCHEMA.todayStart()">Start loop</button>
    </div>`;
  }

  /* ── Question integration ──────────────────────────────────── */
  function optionText(o) {
    return String(o == null ? '' : o).replace(/^[A-E][.)]\s*/, '').trim();
  }

  function getFromText(text) {
    const t = String(text || '').toLowerCase();
    if (!t) return null;
    try {
      if (typeof gymFindService === 'function') {
        const hit = gymFindService(text);
        if (hit && hit.name) {
          const s = get(hit.name);
          if (s) return s;
        }
      }
    } catch (e) { }
    const sorted = list().slice().sort((a, b) => b.name.length - a.name.length);
    for (const s of sorted) {
      const names = [s.name, bare(s.name), ...((typeof GYM_SERVICE_ALIAS_TEXT !== 'undefined' && GYM_SERVICE_ALIAS_TEXT[s.name]) || [])];
      if (names.some(n => n && t.includes(String(n).toLowerCase()))) return s;
    }
    const results = search(text);
    return results.length ? results[0] : null;
  }

  // Strict mention lookup — used by flashcards and answer options where a
  // weak fuzzy match would attach the wrong service profile.
  function escapeRe(v) { return String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function mentions(text, needle) {
    const n = String(needle || '').trim();
    if (n.length < 2) return false;
    try {
      return new RegExp('(^|[^a-z0-9])' + escapeRe(n) + '([^a-z0-9]|$)', 'i').test(String(text || ''));
    } catch (e) { return false; }
  }
  function findMention(text) {
    const t = String(text || '');
    if (!t) return null;
    try {
      if (typeof gymFindService === 'function') {
        const hit = gymFindService(t.trim());
        if (hit && hit.name) {
          const s = get(hit.name);
          if (s) return s;
        }
      }
    } catch (e) { }
    const sorted = rawList().slice().sort((a, b) => b.name.length - a.name.length);
    for (const s of sorted) {
      const names = [s.name, bare(s.name), ...((typeof GYM_SERVICE_ALIAS_TEXT !== 'undefined' && GYM_SERVICE_ALIAS_TEXT[s.name]) || [])];
      if (names.some(n => mentions(t, n))) return s;
    }
    return null;
  }

  function getFromQuestion(q) {
    if (!q) return null;
    const correctTexts = (q.options || [])
      .filter(o => (q.correct || []).some(c => String(o).startsWith(c + '.') || String(o).startsWith(c + ')')))
      .map(optionText);
    for (const t of correctTexts) {
      const s = findMention(t);
      if (s) return s;
    }
    for (const tag of (q.tags || [])) {
      const s = findMention(tag);
      if (s) return s;
    }
    // Fall back to the clue parser only when the stem itself clearly names a
    // service. This keeps the explanation card tied to the actual answer.
    const stemMatch = findMention(q.stem || '');
    if (stemMatch) return stemMatch;
    return null;
  }

  function explainHTML(q) {
    const correct = getFromQuestion(q);
    if (!correct) return '';
    const wrongTexts = (q.options || [])
      .filter(o => !(q.correct || []).some(c => String(o).startsWith(c + '.') || String(o).startsWith(c + ')')))
      .map(optionText);
    let wrong = null;
    for (const t of wrongTexts) {
      const s = findMention(t);
      if (s && compact(s.name) !== compact(correct.name)) { wrong = s; break; }
    }
    return `<div class="exp-section schema-answer-section">
      <div class="exp-section-label">🧠 File this into your schema</div>
      ${cardHTML(correct, { compact: true, actions: false })}
      ${wrong ? `<div class="schema-discriminate"><b>Don’t confuse it with ${esc(wrong.name)}.</b> ${esc(compareLine(correct, wrong))}</div>` : ''}
      <div class="schema-answer-actions">
        <button type="button" class="btn btn-primary btn-sm" data-svc="${esc(correct.name)}" onclick="SCHEMA.focus([this.dataset.svc])">🧠 Study this schema</button>
        <button type="button" class="btn btn-secondary btn-sm" data-svc="${esc(correct.name)}" onclick="SCHEMA.openCompare(this.dataset.svc)">⇄ Compare</button>
      </div>
    </div>`;
  }

  function recordQuestion(q, correct) {
    const s = getFromQuestion(q);
    if (!s) return;
    const m = masteryStore();
    const e = m[s.name] || { seen: 0, got: 0, streak: 0, level: 0, last: 0 };
    e.seen = (e.seen || 0) + 1;
    e.last = Date.now();
    if (correct) {
      e.got = (e.got || 0) + 1;
      e.streak = (e.streak || 0) + 1;
      e.level = Math.max(e.level || 0, e.streak >= 3 ? 4 : e.streak >= 2 ? 3 : 2);
    } else {
      e.streak = 0;
      e.level = Math.min(2, Math.max(1, e.level || 1));
    }
    const days = LEVEL_DAYS[e.level] || 1;
    e.nextDue = Date.now() + days * 86400000;
    m[s.name] = e;
    saveMastery(m);
  }

  function wrapRecordAnswer() {
    if (typeof window.recordAnswer !== 'function' || window.recordAnswer.__schemaWrapped) return;
    const orig = window.recordAnswer;
    const wrapped = function (qid, chosen, correct) {
      const out = orig.apply(this, arguments);
      try {
        const q = (typeof getQ === 'function') ? getQ(qid) : null;
        if (q) recordQuestion(q, !!correct);
      } catch (e) { }
      return out;
    };
    wrapped.__schemaWrapped = true;
    window.recordAnswer = wrapped;
  }

  /* ── Navigation groups ─────────────────────────────────────── */
  const NAV_GROUPS = {
    learn: ['learn', 'schemas', 'cram', 'terminology', 'podcast', 'universe', 'architecture lab', 'weekly-flashcards', 'academy'],
    practice: ['practice', 'review', 'mock', 'diagnostic', 'games', 'flashcards', 'interview prep'],
    progress: ['progress', 'achievements', 'roadmap', 'study-notes', 'mastery', 'recommendation']
  };

  function syncNavGroups(tab) {
    let active = '';
    Object.keys(NAV_GROUPS).forEach(g => { if (NAV_GROUPS[g].includes(tab)) active = g; });
    // Close/return any portaled flyout panels on navigation. Do NOT auto-open
    // the active group's flyout (that leaves a fixed panel stuck at 0,0).
    document.querySelectorAll('.nav-group-items.is-flyout-open').forEach(p => {
      p.classList.remove('is-flyout-open');
      p.style.left = '';
      p.style.top = '';
      _returnFlyout(p);
    });
    document.querySelectorAll('.nav-group').forEach(group => {
      const isActiveGroup = group.dataset.group === active;
      group.classList.remove('open');
      const head = group.querySelector('.nav-group-head');
      if (head) {
        head.classList.toggle('is-active', isActiveGroup);
        head.setAttribute('aria-expanded', 'false');
      }
    });
    updateSubmenuBackdrop();
  }

  function updateSubmenuBackdrop() {
    const anyOpen = !!document.querySelector('.nav-group.open') || !!document.querySelector('.nav-group-items.is-flyout-open');
    document.documentElement.classList.toggle('submenu-open', anyOpen);
  }

  function positionNavFlyout(panel, head) {
    if (!panel || !head) return;
    const r = head.getBoundingClientRect();
    const left = Math.min(r.right + 8, window.innerWidth - 290);
    // measure after it's visible
    const ph = panel.offsetHeight || 300;
    const top = Math.max(12, Math.min(r.top, window.innerHeight - ph - 12));
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  }

  function _returnFlyout(panel) {
    if (!panel || !panel._navGroupHome) return;
    const home = panel._navGroupHome;
    if (home.parentNode) home.parentNode.insertBefore(panel, home.nextSibling);
    else home.appendChild && home.appendChild(panel);
    panel._navGroupHome = null;
  }

  function closeAllNavGroups() {
    // Return any portaled flyout panels back to their group
    document.querySelectorAll('.nav-group-items.is-flyout-open').forEach(p => {
      p.classList.remove('is-flyout-open');
      p.style.left = '';
      p.style.top = '';
      _returnFlyout(p);
    });
    document.querySelectorAll('.nav-group').forEach(g => {
      g.classList.remove('open');
      const h = g.querySelector('.nav-group-head');
      if (h) h.setAttribute('aria-expanded', 'false');
    });
    updateSubmenuBackdrop();
  }

  function toggleNavGroup(group) {
    const el = document.querySelector('.nav-group[data-group="' + group + '"]');
    if (!el) return;
    const wasOpen = el.classList.contains('open');
    closeAllNavGroups();
    if (wasOpen) return;

    const panel = el.querySelector('.nav-group-items');
    const head = el.querySelector('.nav-group-head');
    if (!panel || !head) return;

    el.classList.add('open');
    if (head) head.setAttribute('aria-expanded', 'true');

    // Portal the panel to body so it escapes sidebar overflow clipping
    if (!panel._navGroupHome) {
      const placeholder = document.createComment('nav-flyout-home-' + group);
      panel.parentNode.insertBefore(placeholder, panel);
      panel._navGroupHome = placeholder;
    }
    document.body.appendChild(panel);
    panel.classList.add('is-flyout-open');

    // Position after display
    positionNavFlyout(panel, head);
    // Reposition once more after layout settles
    requestAnimationFrame(() => positionNavFlyout(panel, head));

    updateSubmenuBackdrop();
  }

  // Close submenu when clicking the frost backdrop
  document.addEventListener('click', function(e) {
    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop && e.target === backdrop) closeAllNavGroups();
  });

  // Close submenu when a menu item inside it is clicked
  document.addEventListener('click', function(e) {
    const btn = e.target.closest('.nav-group-items .nav-btn');
    if (btn) closeAllNavGroups();
  });

  // Auto-open submenu on hover (desktop sidebar)
  let _navHoverCloseTimer = null;
  function _clearNavHoverClose(){ if(_navHoverCloseTimer){ clearTimeout(_navHoverCloseTimer); _navHoverCloseTimer = null; } }
  function _scheduleNavHoverClose(){ _clearNavHoverClose(); _navHoverCloseTimer = setTimeout(() => { closeAllNavGroups(); }, 260); }

  document.addEventListener('mouseover', function(e) {
    const head = e.target.closest && e.target.closest('.nav-group-head[data-group]');
    if (head) {
      const group = head.dataset.group;
      if (!group) return;
      _clearNavHoverClose();
      const g = head.closest('.nav-group');
      if (g && !g.classList.contains('open')) toggleNavGroup(group);
      return;
    }
    const panel = e.target.closest && e.target.closest('.nav-group-items');
    if (panel) _clearNavHoverClose();
  });

  document.addEventListener('mouseout', function(e) {
    const head = e.target.closest && e.target.closest('.nav-group-head[data-group]');
    const panel = e.target.closest && e.target.closest('.nav-group-items');
    if (!head && !panel) return;
    const to = e.relatedTarget;
    // Still inside same head/panel
    if (head && to && head.contains(to)) return;
    if (panel && to && panel.contains(to)) return;
    // Moving between head and panel -> keep open
    if (to && to.closest && (to.closest('.nav-group-items') || to.closest('.nav-group-head[data-group]'))) return;
    _scheduleNavHoverClose();
  });

  /* ── Inject the loop into existing pages ───────────────────── */
  function injectToday(main) {
    const old = document.getElementById('schema-today');
    if (old) old.remove();
    const html = todayHTML();
    if (!html) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const node = tmp.firstElementChild;
    if (!node) return;
    // The daily loop is the first thing you see: one decision, one action.
    main.insertBefore(node, main.firstChild);
  }

  function injectPanel(main, id, html) {
    const old = document.getElementById(id);
    if (old) old.remove();
    if (!html) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const node = tmp.firstElementChild;
    if (node && main) main.insertBefore(node, main.firstChild);
  }

  function afterTabRender(tab) {
    syncNavGroups(tab);
    setTimeout(() => {
      if (window.__currentTab !== tab) return;
      const main = document.getElementById('main-content');
      if (!main) return;
      if (tab === 'home') injectToday(main);
      if (tab === 'review') injectPanel(main, 'schema-due-panel', duePanelHTML());
      if (tab === 'progress') injectPanel(main, 'schema-progress-panel', progressPanelHTML());
      if (tab === 'roadmap') injectPanel(main, 'schema-roadmap-panel', roadmapPanelHTML());
    }, 60);
  }

  /* ── Keyboard controls for Focus Mode ──────────────────────── */
  document.addEventListener('keydown', e => {
    const ov = document.getElementById('schema-focus-overlay');
    if (!ov || !ov.classList.contains('open') || !state.focus) return;
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === 'Escape') { e.preventDefault(); closeFocus(); }
    else if (e.key === ' ' || e.key === 'Enter') {
      if (!state.focus.revealed) { e.preventDefault(); reveal(); }
    } else if (e.key === '1' && state.focus.revealed) { e.preventDefault(); rateFocus(1); }
    else if (e.key === '2' && state.focus.revealed) { e.preventDefault(); rateFocus(2); }
    else if (e.key === '3' && state.focus.revealed) { e.preventDefault(); rateFocus(4); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); nextFocus(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prevFocus(); }
  });

  /* ── Public API ────────────────────────────────────────────── */
  window.SCHEMA = {
    list, get, search, cardHTML, miniHTML,
    renderSchemaLibrary, filterLibrary, setDomain, toggleGroup, expandAll, openLibrary,
    compareLine, compareHTML, openCompare, closeCompare, renderCompare,
    findMention, explainHTML,
    focus, reveal, rateFocus, nextFocus, prevFocus, closeFocus, finishFocus, speakCurrent, compareCurrent,
    focusDue, todayHTML, todayStart, duePanelHTML, progressPanelHTML, roadmapPanelHTML,
    stats, masteryFor, rate, recordQuestion, afterTabRender, syncNavGroups,
    get state() { return state; }
  };
  window.renderSchemaLibrary = renderSchemaLibrary;
  window.toggleNavGroup = toggleNavGroup;
  window.syncNavGroups = syncNavGroups;

  /* ── Boot ──────────────────────────────────────────────────── */
  function init() {
    wrapRecordAnswer();
    const tab = window.__currentTab || 'home';
    syncNavGroups(tab);
    setTimeout(() => {
      try {
        if (window.__currentTab === 'schemas') {
          const main = document.getElementById('main-content');
          if (main && /Loading Schema Library/.test(main.textContent)) {
            main.innerHTML = renderSchemaLibrary();
            if (typeof window.__restoreBootScroll === 'function') window.__restoreBootScroll();
          }
        }
        afterTabRender(window.__currentTab || 'home');
        if (typeof window.__restoreBootScroll === 'function') window.__restoreBootScroll();
      } catch (e) { console.error('schema init failed', e); }
    }, 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', () => setTimeout(init, 60));
})();
