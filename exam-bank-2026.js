// Original CLF-C02-style practice questions written December 2026 (106 questions).
// Focused on newer AWS services and recent exam topics: Amazon Bedrock, Amazon Q, Graviton,
// Trainium, Amazon Nova, Security Lake, Verified Permissions, IAM Identity Center, AWS Audit Manager.
// Loaded after exam-bank.js and merged into window.EXAM_BANK_QUESTIONS. NOT official AWS exam questions.
window.EXAM_BANK_QUESTIONS=(window.EXAM_BANK_QUESTIONS||[]).concat([
 {
  "id": "x26-0001",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants to build a generative AI application using large language models from several providers without managing GPU servers or training its own models. Which AWS service should it use?",
  "options": [
   "A. AWS DeepRacer",
   "B. Amazon Polly",
   "C. Amazon Rekognition",
   "D. Amazon Bedrock"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Amazon Bedrock is a fully managed service that gives developers access to foundation models from Amazon and leading AI companies through a single API, with no infrastructure to manage and no model training required.",
  "wrongRationale": {
   "C": "Amazon Rekognition is a pre-trained computer vision service for image and video analysis, not a platform for building apps with foundation models.",
   "B": "Amazon Polly converts text to lifelike speech. It is a single-purpose AI service, not a foundation-model platform.",
   "A": "AWS DeepRacer is a cloud-based autonomous racing simulator for learning reinforcement learning, not a generative AI application platform."
  },
  "tags": [
   "1.1",
   "Amazon Bedrock",
   "Generative AI",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0002",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A development team wants an AI-powered coding companion that suggests code in the IDE, scans code for security issues, and helps modernise applications. Which AWS offering fits best?",
  "options": [
   "A. Amazon Q Developer",
   "B. AWS CodeCommit",
   "C. Amazon Comprehend",
   "D. Amazon Q Business"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Amazon Q Developer (the successor to Amazon CodeWhisperer) is an AI coding companion that generates code suggestions, performs security scans, and helps upgrade and modernise applications.",
  "wrongRationale": {
   "D": "Amazon Q Business is a generative AI assistant for answering business questions over company data, not a coding tool in the IDE.",
   "B": "AWS CodeCommit is a managed source-control repository service. It stores code but does not generate or scan it.",
   "C": "Amazon Comprehend is a natural language processing service for extracting insights from text, not a coding companion."
  },
  "tags": [
   "1.1",
   "Amazon Q Developer",
   "AI",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0003",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants a generative AI assistant that answers employee questions from connected internal documents and knowledge bases using natural language. Which AWS service is designed for this?",
  "options": [
   "A. Amazon Q Business",
   "B. Amazon Lex",
   "C. AWS CodeBuild",
   "D. Amazon Q Developer"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Amazon Q Business is a generative AI-powered enterprise assistant that connects to company data sources, respects user permissions, and answers questions in natural language.",
  "wrongRationale": {
   "D": "Amazon Q Developer is the AI assistant for software development tasks such as coding and debugging, not an enterprise knowledge assistant.",
   "B": "Amazon Lex is for building conversational chatbots with voice and text interfaces. It is not a generative AI assistant over enterprise data sources.",
   "C": "AWS CodeBuild is a continuous integration service that compiles code and runs tests."
  },
  "tags": [
   "1.1",
   "Amazon Q Business",
   "Generative AI",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0004",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS-designed processor family is based on the Arm architecture and is used in Amazon EC2 instances to deliver better price-performance for many workloads?",
  "options": [
   "A. AWS Inferentia",
   "B. AWS Outposts",
   "C. AWS Nitro",
   "D. AWS Graviton"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Graviton is the family of Arm-based processors custom-designed by AWS. EC2 instances powered by Graviton offer better price-performance than comparable x86-based instances for many workloads.",
  "wrongRationale": {
   "A": "AWS Inferentia is a custom chip designed for machine learning inference, not a general-purpose CPU family for EC2 instances.",
   "C": "AWS Nitro is the system of dedicated hardware and software that powers EC2 virtualisation and security, not a processor family for general compute.",
   "B": "AWS Outposts is a service that brings AWS infrastructure to an on-premises location; it is not a processor."
  },
  "tags": [
   "1.1",
   "AWS Graviton",
   "Price-performance",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0005",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS-designed chip is purpose-built to reduce the cost of TRAINING machine learning models?",
  "options": [
   "A. AWS Nitro",
   "B. AWS Graviton",
   "C. AWS Trainium",
   "D. AWS Inferentia"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS Trainium is a custom machine learning chip built for high-performance, cost-effective training of deep learning models. AWS Inferentia is the inference chip, and Graviton is the general-purpose Arm CPU.",
  "wrongRationale": {
   "D": "AWS Inferentia is optimised for machine learning inference (running predictions), not for training.",
   "B": "AWS Graviton is a general-purpose Arm-based CPU for EC2, not a dedicated machine learning training chip.",
   "A": "AWS Nitro is the hardware and software platform behind EC2 virtualisation and security, not an AI training chip."
  },
  "tags": [
   "1.1",
   "AWS Trainium",
   "AI",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0006",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A media company wants to automatically transcribe audio and video recordings into text without building its own machine learning models. Which AWS service should it use?",
  "options": [
   "A. Amazon Rekognition",
   "B. Amazon Transcribe",
   "C. Amazon Polly",
   "D. Amazon Lightsail"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Amazon Transcribe is a fully managed speech-to-text service that converts audio and video into text, with no ML expertise or infrastructure required.",
  "wrongRationale": {
   "A": "Amazon Rekognition analyses images and videos to detect objects, faces and activities. It does not convert speech to text.",
   "C": "Amazon Polly does the reverse: it turns text into lifelike speech (text-to-speech).",
   "D": "Amazon Lightsail is a simplified virtual private server service for hosting websites and apps."
  },
  "tags": [
   "1.1",
   "Amazon Transcribe",
   "AI services",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0007",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants to reduce the environmental impact of its cloud workloads and operate more efficiently. Which AWS Well-Architected pillar is dedicated to this goal?",
  "options": [
   "A. Operational excellence",
   "B. Cost optimization",
   "C. Reliability",
   "D. Sustainability"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Sustainability is the sixth pillar of the AWS Well-Architected Framework. It focuses on understanding energy impact and reducing the carbon footprint of workloads through efficient design.",
  "wrongRationale": {
   "A": "Operational excellence focuses on running and monitoring systems to deliver business value and improving supporting processes.",
   "B": "Cost optimization focuses on running systems to deliver business value at the lowest price point.",
   "C": "Reliability focuses on workloads performing their intended functions correctly and consistently, including recovery from failures."
  },
  "tags": [
   "1.3",
   "Well-Architected",
   "Sustainability",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0008",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants to use computing resources efficiently to meet system requirements and maintain that efficiency as demand changes. Which AWS Well-Architected pillar focuses on this?",
  "options": [
   "A. Reliability",
   "B. Performance efficiency",
   "C. Security",
   "D. Operational excellence"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Performance efficiency is the pillar focused on using IT and computing resources efficiently, selecting the right resource types and sizes, monitoring performance, and maintaining efficiency as business needs evolve.",
  "wrongRationale": {
   "A": "Reliability focuses on the ability of a workload to perform its intended function correctly and consistently, including recovery from failures.",
   "C": "Security focuses on protecting data, systems and assets through risk assessments and mitigation strategies.",
   "D": "Operational excellence focuses on running and monitoring systems to deliver business value and continually improving processes."
  },
  "tags": [
   "1.3",
   "Well-Architected",
   "Performance efficiency"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0009",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "In the AWS Cloud Adoption Framework (AWS CAF), which perspective covers roles, skills, culture and organisational change?",
  "options": [
   "A. Operations",
   "B. Governance",
   "C. Platform",
   "D. People"
  ],
  "correct": [
   "D"
  ],
  "rationale": "The AWS CAF People perspective covers culture, workforce transformation, and organisational change management. The six CAF perspectives are Business, People, Governance, Platform, Security and Operations.",
  "wrongRationale": {
   "C": "The Platform perspective focuses on technology architecture and migrating and modernising workloads on AWS.",
   "B": "The Governance perspective focuses on orchestrating cloud initiatives and managing business and technology risks.",
   "A": "The Operations perspective focuses on running and using cloud services reliably and efficiently."
  },
  "tags": [
   "1.1",
   "AWS CAF",
   "Cloud adoption",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0010",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company is retiring a legacy application that is no longer needed instead of moving it to AWS. Which migration strategy (one of the 7 Rs) does this describe?",
  "options": [
   "A. Replatform",
   "B. Retire",
   "C. Rehost",
   "D. Refactor"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Retire means decommissioning applications that are no longer needed. The 7 Rs are: Rehost, Replatform, Repurchase, Refactor, Retire, Retain and Relocate.",
  "wrongRationale": {
   "C": "Rehost (lift and shift) means moving an application to AWS with little or no change.",
   "A": "Replatform means making a few optimisation changes while moving to AWS, without re-architecting.",
   "D": "Refactor (re-architect) means redesigning the application to use cloud-native features."
  },
  "tags": [
   "1.3",
   "Migration",
   "7 Rs"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0011",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company moves its on-premises servers to Amazon EC2 with no code changes in order to meet an urgent deadline. Which migration strategy is this?",
  "options": [
   "A. Replatform",
   "B. Repurchase",
   "C. Rehost",
   "D. Refactor"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Rehost is also called lift-and-shift: moving applications or servers to AWS with minimal or no modification. It is often used when speed matters most.",
  "wrongRationale": {
   "A": "Replatform involves some optimisation (for example, moving to a managed database) without changing the core architecture.",
   "B": "Repurchase means replacing the application with a cloud-based or SaaS alternative.",
   "D": "Refactor means re-architecting the application to take advantage of cloud-native features."
  },
  "tags": [
   "1.3",
   "Migration",
   "Rehost"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0012",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company moves its on-premises database to Amazon RDS with minimal changes so that AWS handles backups and patching, without re-architecting the application. Which migration strategy is this?",
  "options": [
   "A. Replatform",
   "B. Refactor",
   "C. Rehost",
   "D. Retire"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Replatform, sometimes called lift, tinker and shift, makes a few optimisation changes while migrating so the company gains managed benefits without changing the application core architecture.",
  "wrongRationale": {
   "C": "Rehost would move the database server to EC2 unchanged, keeping backup and patching as the company's job.",
   "B": "Refactor would mean re-designing the application to use cloud-native architectures.",
   "D": "Retire means decommissioning the application because it is no longer needed."
  },
  "tags": [
   "1.3",
   "Migration",
   "Replatform"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0013",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company replaces its on-premises CRM system with a cloud-based software-as-a-service CRM product. Which migration strategy does this describe?",
  "options": [
   "A. Relocate",
   "B. Rehost",
   "C. Repurchase",
   "D. Retain"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Repurchase (also called drop and shop) means moving to a different product, commonly a cloud-based SaaS offering, instead of migrating the existing application.",
  "wrongRationale": {
   "B": "Rehost means moving the existing application to AWS with little or no change.",
   "D": "Retain means keeping the application running as-is for now, often on-premises.",
   "A": "Relocate means moving infrastructure to another platform, for example VMware workloads to VMware Cloud on AWS, without buying a new product."
  },
  "tags": [
   "1.3",
   "Migration",
   "Repurchase"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0014",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS service performs an automated lift-and-shift migration of on-premises servers (physical, virtual or cloud-based) to AWS with minimal downtime?",
  "options": [
   "A. AWS Database Migration Service",
   "B. AWS Backup",
   "C. AWS DataSync",
   "D. AWS Application Migration Service"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Application Migration Service (AWS MGN) is the primary service for rehosting servers to AWS. It continuously replicates the source servers and automates the conversion so they launch natively on AWS with minimal downtime.",
  "wrongRationale": {
   "C": "AWS DataSync is for moving file and object data between on-premises storage and AWS storage services, not for migrating whole servers.",
   "A": "AWS Database Migration Service migrates databases, not full application servers.",
   "B": "AWS Backup is a centralised backup service; it does not perform server migrations."
  },
  "tags": [
   "1.3",
   "AWS Application Migration Service",
   "Migration",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0015",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company needs to build a data-driven business case for migrating to AWS, including an estimated cost comparison of its current on-premises environment. Which AWS service should it use?",
  "options": [
   "A. AWS Trusted Advisor",
   "B. AWS Migration Evaluator",
   "C. AWS Pricing Calculator",
   "D. AWS Migration Hub"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS Migration Evaluator builds a clear, data-driven business case for moving to AWS. It analyses your on-premises usage and produces an estimated total cost of ownership comparison.",
  "wrongRationale": {
   "C": "AWS Pricing Calculator estimates the cost of an AWS architecture you design. It does not inventory an on-premises environment to build a migration business case.",
   "A": "AWS Trusted Advisor gives best-practice recommendations for your existing AWS account.",
   "D": "AWS Migration Hub tracks the progress of migrations across AWS and partner tools; it does not produce the cost business case."
  },
  "tags": [
   "1.3",
   "AWS Migration Evaluator",
   "Migration",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0016",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS service automatically discovers on-premises servers and applications and collects usage and dependency data to help plan a migration?",
  "options": [
   "A. AWS Organizations",
   "B. AWS Config",
   "C. AWS Service Catalog",
   "D. AWS Application Discovery Service"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Application Discovery Service gathers information about on-premises servers, their usage, and application dependencies so you can plan the migration and right-size target resources.",
  "wrongRationale": {
   "C": "AWS Service Catalog lets organisations create and manage approved catalogues of IT services.",
   "B": "AWS Config records and evaluates the configuration of AWS resources, not on-premises servers.",
   "A": "AWS Organizations centrally manages multiple AWS accounts."
  },
  "tags": [
   "1.3",
   "Application Discovery Service",
   "Migration"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0017",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A start-up likes that its AWS bill goes down when it switches off test servers for the weekend, instead of paying for idle hardware. Which cloud economics benefit does this describe?",
  "options": [
   "A. Benefit from massive economies of scale",
   "B. Go global in minutes",
   "C. Trade fixed expense for variable expense",
   "D. Stop spending money running and maintaining data centers"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Trading fixed expense (capital expenditure on hardware that runs regardless of use) for variable expense (pay only for what you consume) is one of the six advantages of cloud computing.",
  "wrongRationale": {
   "A": "Economies of scale refers to lower per-unit prices because AWS buys hardware in enormous volumes, not to paying only when resources are used.",
   "B": "Go global in minutes refers to deploying to Regions around the world quickly.",
   "D": "That advantage refers to stopping spending money and time on running data center facilities."
  },
  "tags": [
   "1.2",
   "Cloud economics",
   "Variable expense"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0018",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS CAF perspective focuses on the technology architecture and the migration and modernisation of workloads on AWS?",
  "options": [
   "A. People",
   "B. Platform",
   "C. Business",
   "D. Governance"
  ],
  "correct": [
   "B"
  ],
  "rationale": "The Platform perspective in the AWS Cloud Adoption Framework focuses on the technology side: architecting, migrating, modernising and operating workloads on AWS.",
  "wrongRationale": {
   "C": "The Business perspective focuses on aligning cloud strategy with business goals and measuring business value.",
   "D": "The Governance perspective focuses on orchestrating cloud initiatives and managing risks and budgets.",
   "A": "The People perspective focuses on skills, roles, culture and organisational change."
  },
  "tags": [
   "1.1",
   "AWS CAF",
   "Cloud adoption"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0019",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which of the following is NOT one of the six advantages of cloud computing?",
  "options": [
   "A. Stop guessing capacity",
   "B. Go global in minutes",
   "C. Increase speed and agility",
   "D. Predict exactly how much hardware you will need in three years"
  ],
  "correct": [
   "D"
  ],
  "rationale": "The six advantages include trading fixed expense for variable expense, benefiting from massive economies of scale, and stopping guessing capacity. You no longer need to predict future hardware needs in advance, because capacity can scale on demand.",
  "wrongRationale": {
   "A": "Stop guessing capacity is one of the six advantages: you can scale up or down instead of provisioning for peak demand.",
   "C": "Increase speed and agility is one of the six advantages: resources are available in minutes.",
   "B": "Go global in minutes is one of the six advantages: you can deploy to multiple Regions quickly."
  },
  "tags": [
   "1.1",
   "Cloud benefits",
   "Six advantages"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0020",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Instead of buying servers and depreciating them over five years, a company pays only for the compute it consumes each month. What does this illustrate?",
  "options": [
   "A. Benefit from massive economies of scale",
   "B. Converting capital expenses to variable operating expenses",
   "C. Reserved instance discounts",
   "D. Data sovereignty requirements"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Buying hardware upfront is a capital expense. The cloud turns it into a variable operating expense: you pay only for what you use, with no large upfront investment.",
  "wrongRationale": {
   "C": "Reserved instances are a discount option for committed usage; the scenario is about avoiding upfront hardware purchases, not committing to a discount plan.",
   "A": "Economies of scale is about AWS passing lower per-unit costs to customers, not about CapEx versus OpEx.",
   "D": "Data sovereignty is about where data is stored legally, which is unrelated to this billing model."
  },
  "tags": [
   "1.2",
   "Cloud economics",
   "CapEx OpEx"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0021",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Because AWS purchases hardware at enormous volumes, it passes lower pay-as-you-go prices on to customers. Which cloud advantage does this describe?",
  "options": [
   "A. Benefit from massive economies of scale",
   "B. Increase speed and agility",
   "C. Stop guessing capacity",
   "D. Go global in minutes"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Benefit from massive economies of scale: AWS aggregates usage from hundreds of thousands of customers, so it can achieve lower variable costs and pass savings on as lower prices.",
  "wrongRationale": {
   "D": "Go global in minutes is about deploying to new Regions quickly, not about pricing.",
   "C": "Stop guessing capacity is about matching capacity to demand.",
   "B": "Increase speed and agility is about provisioning resources in minutes."
  },
  "tags": [
   "1.2",
   "Cloud economics",
   "Economies of scale"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0022",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A development team can spin up hundreds of test environments in minutes and experiment without waiting weeks for hardware. Which cloud benefit does this demonstrate?",
  "options": [
   "A. Increase speed and agility",
   "B. Trade fixed expense for variable expense",
   "C. Stop spending money running and maintaining data centers",
   "D. Benefit from massive economies of scale"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Increase speed and agility: cloud resources are available in minutes, so teams can experiment quickly, test ideas cheaply, and bring products to market faster.",
  "wrongRationale": {
   "C": "That benefit is about avoiding the cost and effort of running physical data centers.",
   "D": "Economies of scale is about lower unit prices from AWS's buying power.",
   "B": "Trading fixed expense for variable expense is about the pay-as-you-go financial model rather than speed of provisioning."
  },
  "tags": [
   "1.1",
   "Cloud benefits",
   "Agility"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0023",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company no longer wants to spend money and staff time racking servers, cooling rooms and maintaining its own data center facility. Which cloud advantage does this describe?",
  "options": [
   "A. Go global in minutes",
   "B. Stop spending money running and maintaining data centers",
   "C. Economies of scale",
   "D. Stop guessing capacity"
  ],
  "correct": [
   "B"
  ],
  "rationale": "One of the six advantages is that you stop spending money running and maintaining data centers. Instead, you focus on your customers and business projects while AWS handles the facilities.",
  "wrongRationale": {
   "D": "Stop guessing capacity is about not over- or under-provisioning hardware for demand.",
   "C": "Economies of scale is about AWS's volume pricing power.",
   "A": "Go global in minutes is about deploying around the world quickly."
  },
  "tags": [
   "1.1",
   "Cloud benefits",
   "Data centers"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0024",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A UK company launches its application to users in North America, Europe and Asia within minutes by using AWS Regions and edge locations. Which cloud advantage does this demonstrate?",
  "options": [
   "A. Trade fixed expense for variable expense",
   "B. Benefit from massive economies of scale",
   "C. Stop guessing capacity",
   "D. Go global in minutes"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Go global in minutes: the AWS global infrastructure lets you deploy an application in multiple Regions around the world in minutes, providing lower latency and a better experience for customers everywhere.",
  "wrongRationale": {
   "C": "Stop guessing capacity is about scaling resources to match demand.",
   "A": "Trade fixed expense for variable expense is about paying only for what you use.",
   "B": "Economies of scale is about lower unit prices from AWS's purchasing power."
  },
  "tags": [
   "1.1",
   "Cloud benefits",
   "Global reach"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0025",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Rather than buying servers for peak demand that sit idle most of the year, a company uses Auto Scaling to match capacity to actual demand. Which cloud advantage does this demonstrate?",
  "options": [
   "A. Stop guessing capacity",
   "B. Increase speed and agility",
   "C. Convert capital expenses to operating expenses",
   "D. Go global in minutes"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Stop guessing capacity: with the cloud you can scale capacity up or down automatically based on actual demand, avoiding the cost and waste of provisioning for an uncertain future.",
  "wrongRationale": {
   "B": "Increase speed and agility is about how quickly resources can be provisioned, not about matching demand.",
   "D": "Go global in minutes is about deploying worldwide quickly.",
   "C": "Converting capital expenses to operating expenses relates to the payment model, not to auto-scaling capacity."
  },
  "tags": [
   "1.1",
   "Cloud benefits",
   "Elasticity"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0026",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "What does the AWS phrase undifferentiated heavy lifting mean?",
  "options": [
   "A. Lifting and shifting workloads to the cloud without changes",
   "B. Tasks such as procuring hardware, patching servers and running data centers that do not differentiate a business",
   "C. Highly skilled data science work done only by senior engineers",
   "D. Encrypting data before it leaves the on-premises network"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Undifferentiated heavy lifting refers to the time-consuming, low-value operational work that every company must do but that does not distinguish it from competitors, such as managing servers, patching and hardware procurement. AWS manages this work so customers can focus on their business.",
  "wrongRationale": {
   "C": "Data science is specialised, differentiating work, not the routine infrastructure tasks the phrase describes.",
   "A": "Lifting and shifting is a migration strategy, not the meaning of undifferentiated heavy lifting.",
   "D": "Client-side encryption is a security activity, not the operational work the phrase refers to."
  },
  "tags": [
   "1.1",
   "Undifferentiated heavy lifting",
   "Cloud value"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0027",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS Well-Architected design principle recommends releasing small, frequent changes that can be rolled back quickly rather than large, risky launches?",
  "options": [
   "A. Democratize advanced technologies",
   "B. Make frequent, small, reversible changes",
   "C. Go global in minutes",
   "D. Implement a consumption model"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Make frequent, small, reversible changes is an operational excellence design principle. Small releases limit the scope of failure and are easier to reverse.",
  "wrongRationale": {
   "D": "Implement a consumption model is a cost optimization principle about paying only for what you use.",
   "A": "Democratize advanced technologies is a performance efficiency principle about making advanced technologies easy to consume.",
   "C": "Go global in minutes is a benefit/principle about deploying globally with little effort."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Operational excellence"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0028",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants its workload to recover automatically when a component fails instead of depending on manual intervention. Which reliability design principle should guide the architecture?",
  "options": [
   "A. Make frequent, small, reversible changes",
   "B. Automatically recover from failure",
   "C. Implement a consumption model",
   "D. Apply security at all layers"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Automatically recover from failure is a Well-Architected reliability design principle: monitor systems for signs of failure and automate recovery so the workload heals itself.",
  "wrongRationale": {
   "A": "Make frequent, small, reversible changes is an operational excellence principle about managing change, not automatic recovery.",
   "D": "Apply security at all layers is a security principle.",
   "C": "Implement a consumption model is a cost optimization principle."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Reliability"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0029",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which design approach lets application components run independently so that a failure in one component does not cascade to the others?",
  "options": [
   "A. Vertical scaling",
   "B. Tight integration",
   "C. Loose coupling",
   "D. Single points of failure"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Loose coupling reduces interdependencies between components. Using queues such as Amazon SQS or load balancing between tiers means one failed component does not bring down the whole system.",
  "wrongRationale": {
   "A": "Vertical scaling means increasing the size of one server, which does not isolate components from failure.",
   "D": "Single points of failure are exactly what a resilient design should avoid.",
   "B": "Tight integration increases dependencies and makes failures more likely to cascade."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Loose coupling"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0030",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "An e-commerce website automatically adds servers during a flash sale and removes them afterwards. Which cloud concept does this describe?",
  "options": [
   "A. Multi-tenancy",
   "B. Elasticity",
   "C. Durability",
   "D. Data sovereignty"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Elasticity is the ability to automatically scale resources out as demand grows and scale in when demand drops, so you pay for what you need.",
  "wrongRationale": {
   "C": "Durability refers to long-term data integrity and protection from loss, not scaling capacity.",
   "D": "Data sovereignty relates to the legal jurisdiction where data is stored.",
   "A": "Multi-tenancy refers to multiple customers sharing infrastructure, not on-demand scaling."
  },
  "tags": [
   "1.1",
   "Elasticity",
   "Cloud concepts"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0031",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "To keep an application available if a single data center fails, which approach should an architect take?",
  "options": [
   "A. Store all backups on the same server",
   "B. Deploy the application across multiple Availability Zones",
   "C. Run the entire application on one large EC2 instance",
   "D. Deploy all instances in one Availability Zone for lower latency"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Availability Zones are isolated data center groups within a Region. Deploying across multiple AZs means a failure in one AZ does not take down the application.",
  "wrongRationale": {
   "D": "Keeping everything in one AZ creates a single point of failure: an AZ outage would take the whole application down.",
   "A": "Backups on the same server are lost if that server fails.",
   "C": "One large instance is a single point of failure and cannot survive an AZ outage."
  },
  "tags": [
   "1.3",
   "High availability",
   "Multi-AZ"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0032",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Why would a company choose an AWS managed service such as Amazon RDS instead of running a database on Amazon EC2?",
  "options": [
   "A. AWS handles undifferentiated tasks such as patching, backups and failover so the team can focus on applications",
   "B. The company keeps full control of the database operating system",
   "C. It removes all customer responsibility for security",
   "D. It is always free of charge"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Managed services take care of routine operational work such as provisioning, patching, backups and failover. Customers are still responsible for data, access and configuration, but focus on higher-value work.",
  "wrongRationale": {
   "B": "Full control of the operating system is a benefit of EC2, not of a managed database service such as RDS.",
   "C": "Customers always remain responsible for their data, access permissions and configuration under the shared responsibility model.",
   "D": "Amazon RDS is a paid service; you pay for the instance type and storage you use."
  },
  "tags": [
   "1.1",
   "Managed services",
   "Cloud value"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0033",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which statement best describes cloud computing?",
  "options": [
   "A. Buying physical servers and hosting them in your own data center",
   "B. Providing free IT resources to every employee of a company",
   "C. On-demand delivery of IT resources over the internet with pay-as-you-go pricing",
   "D. Leasing a dedicated data center for a fixed multi-year contract"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Cloud computing is the on-demand delivery of compute power, database, storage, applications and other IT resources over the internet with pay-as-you-go pricing: no upfront investment, provision in minutes, pay only for what you use.",
  "wrongRationale": {
   "A": "Buying and hosting physical servers yourself is traditional on-premises computing.",
   "D": "Leasing a dedicated facility is a long-term fixed commitment rather than on-demand, pay-as-you-go cloud computing.",
   "B": "Cloud resources are not free; you pay only for what you use."
  },
  "tags": [
   "1.1",
   "Cloud computing",
   "Definition"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0034",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company uses an online email and customer-management application without installing, patching or maintaining any software or servers. Which cloud service model is this?",
  "options": [
   "A. Bare metal as a Service",
   "B. Infrastructure as a Service (IaaS)",
   "C. Platform as a Service (PaaS)",
   "D. Software as a Service (SaaS)"
  ],
  "correct": [
   "D"
  ],
  "rationale": "SaaS delivers a complete application over the internet. The provider manages the infrastructure and the software, and the customer simply uses the application.",
  "wrongRationale": {
   "B": "IaaS provides virtualised compute, storage and networking that the customer manages (for example, Amazon EC2).",
   "C": "PaaS provides a platform for deploying the customer's own code (for example, AWS Elastic Beanstalk).",
   "A": "Bare metal refers to dedicated physical servers without a hypervisor, not a software delivery model."
  },
  "tags": [
   "1.1",
   "Service models",
   "SaaS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0035",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A development team uploads its application code and the platform automatically handles deployment, scaling and runtime management. Which cloud service model is this?",
  "options": [
   "A. Software as a Service (SaaS)",
   "B. Platform as a Service (PaaS)",
   "C. Functions as a Service",
   "D. Infrastructure as a Service (IaaS)"
  ],
  "correct": [
   "B"
  ],
  "rationale": "PaaS provides a managed platform where developers deploy code and the provider handles the underlying runtime, scaling and operations. AWS Elastic Beanstalk is a PaaS offering.",
  "wrongRationale": {
   "D": "IaaS gives the customer control over virtual machines, storage and networking and requires them to manage the operating system.",
   "A": "SaaS is a complete ready-to-use application, not a platform for deploying your own code.",
   "C": "Functions as a Service (serverless functions) runs individual event-driven functions and is not the general platform model described here."
  },
  "tags": [
   "1.1",
   "Service models",
   "PaaS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0036",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which cloud service model gives a customer the greatest control over the operating system, networking and server configuration?",
  "options": [
   "A. Infrastructure as a Service (IaaS)",
   "B. Platform as a Service (PaaS)",
   "C. Serverless computing",
   "D. Software as a Service (SaaS)"
  ],
  "correct": [
   "A"
  ],
  "rationale": "IaaS provides virtualised infrastructure such as Amazon EC2, where the customer manages the operating system, middleware and applications, giving the most control of the three main models.",
  "wrongRationale": {
   "D": "SaaS gives the least control: the customer simply uses the finished application.",
   "B": "PaaS hides the underlying servers and runtime, so the customer controls only the application and data.",
   "C": "Serverless computing abstracts away servers entirely, so the customer controls only code and configuration."
  },
  "tags": [
   "1.1",
   "Service models",
   "IaaS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0037",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company keeps its regulated database on-premises but runs its web application on AWS, connecting the two securely. Which cloud deployment model is this?",
  "options": [
   "A. Public cloud only",
   "B. Private cloud only",
   "C. Community cloud",
   "D. Hybrid"
  ],
  "correct": [
   "D"
  ],
  "rationale": "A hybrid deployment connects on-premises infrastructure with cloud resources. This lets a company keep sensitive systems on-premises while taking advantage of cloud services for other workloads.",
  "wrongRationale": {
   "A": "Public cloud only means all workloads run in a cloud provider's environment with no on-premises component.",
   "B": "Private cloud only means dedicated cloud infrastructure used exclusively by one organisation, with no public cloud services.",
   "C": "Community cloud is cloud infrastructure shared by several organisations with common requirements; that is not described here."
  },
  "tags": [
   "1.1",
   "Deployment models",
   "Hybrid"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0038",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which statement describes a private cloud deployment?",
  "options": [
   "A. A public cloud shared by many unrelated customers",
   "B. A free tier of a public cloud provider",
   "C. Cloud infrastructure operated solely for one organisation, which can be on-premises or hosted by a third party",
   "D. A mix of on-premises systems and public cloud services"
  ],
  "correct": [
   "C"
  ],
  "rationale": "A private cloud is cloud infrastructure provisioned for the exclusive use of a single organisation. It can be managed internally or by a third party and can be located on-premises or at a hosting provider.",
  "wrongRationale": {
   "A": "Infrastructure shared by many unrelated customers is a public cloud or multi-tenant environment.",
   "D": "A mix of on-premises and public cloud is a hybrid deployment.",
   "B": "A free tier is a pricing offer within a public cloud, not a deployment model."
  },
  "tags": [
   "1.1",
   "Deployment models",
   "Private cloud"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0039",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company needs AWS services to run in its own data center to meet low-latency and data residency requirements, while still using the same AWS APIs and tools. Which AWS offering should it use?",
  "options": [
   "A. AWS Wavelength",
   "B. AWS Outposts",
   "C. AWS Local Zones",
   "D. AWS Ground Station"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS Outposts brings AWS infrastructure, services and APIs into your own data center or co-location space for a truly consistent hybrid experience, ideal for low-latency and local data residency needs.",
  "wrongRationale": {
   "C": "AWS Local Zones extend a Region closer to a large population or industry hub, but they are AWS-managed facilities, not installed in the customer's own data center.",
   "A": "AWS Wavelength embeds AWS compute and storage at 5G network edges operated by telecom providers.",
   "D": "AWS Ground Station provides satellite ground station services as a managed service."
  },
  "tags": [
   "1.1",
   "AWS Outposts",
   "Hybrid",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0040",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which Well-Architected cost optimization design principle recommends paying only for what you use instead of pre-provisioning for peak demand?",
  "options": [
   "A. Stop spending money on undifferentiated heavy lifting",
   "B. Go global in minutes",
   "C. Implement a consumption model",
   "D. Analyze and attribute expenditure"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Implement a consumption model means paying only for the resources you actually use, scaling with demand, and avoiding upfront commitments for capacity you may not need.",
  "wrongRationale": {
   "D": "Analyze and attribute expenditure is about tagging and understanding who spends what, not about pay-for-use itself.",
   "A": "Stop spending money on undifferentiated heavy lifting is about letting AWS run servers and data centers so you can focus on customers.",
   "B": "Go global in minutes is about rapid worldwide deployment, not cost optimization."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Cost optimization"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0041",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company discovers its databases run on instances roughly twice as large as they need. Which cost optimization practice does this illustrate?",
  "options": [
   "A. Buying more Reserved Instances",
   "B. Using Spot Instances for everything",
   "C. Ignoring usage data",
   "D. Rightsizing"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Rightsizing means analysing workload usage and matching resource types and sizes to actual needs. Reducing over-provisioned instances is one of the most effective ways to lower AWS costs.",
  "wrongRationale": {
   "B": "Spot Instances can save money for fault-tolerant workloads, but using them for everything is not the practice described and can be risky for databases.",
   "A": "Buying commitments without analysing usage can lock in waste rather than reduce it.",
   "C": "Ignoring usage data is the opposite of cost optimization."
  },
  "tags": [
   "1.2",
   "Cost optimization",
   "Rightsizing"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0042",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A developer building a generative AI app with Amazon Bedrock wants to block harmful or inappropriate content in both prompts and responses. Which Amazon Bedrock feature should they use?",
  "options": [
   "A. AWS WAF",
   "B. AWS Shield",
   "C. Guardrails for Amazon Bedrock",
   "D. Amazon Macie"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Guardrails for Amazon Bedrock lets you define content filters and denied topics so that both user inputs and model responses are screened according to your responsible AI policies.",
  "wrongRationale": {
   "B": "AWS Shield protects against distributed denial-of-service (DDoS) attacks; it does not filter generative AI content.",
   "D": "Amazon Macie discovers and classifies sensitive data in Amazon S3.",
   "A": "AWS WAF filters HTTP requests to web applications; it does not inspect generative AI prompts and responses."
  },
  "tags": [
   "1.1",
   "Amazon Bedrock",
   "Guardrails",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0043",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants its Amazon Bedrock-powered assistant to take actions such as looking up an order or creating a support ticket by calling its own APIs. Which Amazon Bedrock capability enables this?",
  "options": [
   "A. Guardrails for Amazon Bedrock",
   "B. Knowledge Bases for Amazon Bedrock",
   "C. Agents for Amazon Bedrock",
   "D. Amazon Bedrock Model Evaluation"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Agents for Amazon Bedrock lets applications use foundation models to break down a user request and call company APIs and systems to complete multi-step tasks securely.",
  "wrongRationale": {
   "B": "Knowledge Bases for Amazon Bedrock lets models retrieve information from private data sources for grounded answers; it does not take actions by calling APIs.",
   "A": "Guardrails applies safety and content filters to inputs and outputs.",
   "D": "Model Evaluation compares model performance and quality; it does not execute actions."
  },
  "tags": [
   "1.1",
   "Amazon Bedrock",
   "Agents",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0044",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants its generative AI assistant on Amazon Bedrock to answer questions using its private documents without retraining the model. Which managed capability should it use?",
  "options": [
   "A. Amazon Comprehend",
   "B. Knowledge Bases for Amazon Bedrock",
   "C. Agents for Amazon Bedrock",
   "D. Guardrails for Amazon Bedrock"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Knowledge Bases for Amazon Bedrock manages the ingestion of private data into vector storage and retrieves relevant content at query time (retrieval-augmented generation) so responses are grounded in the company's own documents.",
  "wrongRationale": {
   "C": "Agents for Amazon Bedrock is for executing multi-step tasks and calling APIs, not for retrieving documents.",
   "D": "Guardrails applies content safety policies; it does not retrieve or index private data.",
   "A": "Amazon Comprehend extracts insights from text but does not provide retrieval-augmented generation for foundation models."
  },
  "tags": [
   "1.1",
   "Amazon Bedrock",
   "Knowledge Bases",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0045",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which family of foundation models does AWS offer natively through Amazon Bedrock?",
  "options": [
   "A. Amazon Nova",
   "B. Amazon Lex",
   "C. Amazon Aurora",
   "D. Amazon EMR"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Amazon Nova is AWS's family of generative AI foundation models available through Amazon Bedrock for tasks such as text generation, image generation and video generation.",
  "wrongRationale": {
   "C": "Amazon Aurora is a cloud-native relational database service, not a foundation model family.",
   "B": "Amazon Lex is a service for building conversational chatbots.",
   "D": "Amazon EMR is a managed big data platform for running frameworks such as Spark and Hadoop."
  },
  "tags": [
   "1.1",
   "Amazon Nova",
   "Amazon Bedrock",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0046",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "A company wants to understand and reduce the carbon emissions associated with its AWS usage and share that information with stakeholders. Which AWS tool should it use?",
  "options": [
   "A. AWS Trusted Advisor",
   "B. AWS Compute Optimizer",
   "C. AWS Cost Explorer",
   "D. AWS Customer Carbon Footprint Tool"
  ],
  "correct": [
   "D"
  ],
  "rationale": "The AWS Customer Carbon Footprint Tool shows the estimated carbon emissions associated with your AWS usage, tracks progress over time, and can help you report sustainability progress to stakeholders.",
  "wrongRationale": {
   "C": "AWS Cost Explorer visualises and forecasts your AWS costs and usage, not carbon emissions.",
   "A": "AWS Trusted Advisor gives best-practice recommendations across cost, security, performance and fault tolerance.",
   "B": "AWS Compute Optimizer recommends optimal compute resources to reduce cost or improve performance; it does not report emissions."
  },
  "tags": [
   "1.1",
   "Customer Carbon Footprint Tool",
   "Sustainability",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0047",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which operational excellence design principle suggests defining infrastructure as code and automating deployment and operations tasks?",
  "options": [
   "A. Protect data in transit and at rest",
   "B. Implement a consumption model",
   "C. Automatically recover from failure",
   "D. Perform operations as code"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Perform operations as code is an operational excellence principle: define your cloud infrastructure and operations procedures as code so they can be versioned, tested and executed automatically.",
  "wrongRationale": {
   "A": "Protect data in transit and at rest is a security design principle.",
   "B": "Implement a consumption model is a cost optimization principle.",
   "C": "Automatically recover from failure is a reliability design principle."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Operational excellence"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0048",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which Well-Architected design principle encourages running game days and pre-mortems to rehearse failure scenarios before they happen?",
  "options": [
   "A. Go global in minutes",
   "B. Deploy in a single Availability Zone",
   "C. Choose the cheapest instance type",
   "D. Anticipate failure"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Anticipate failure is an operational excellence design principle: run pre-mortems and game days, test failure scenarios and learn from them to improve resilience and readiness.",
  "wrongRationale": {
   "A": "Go global in minutes is about deploying globally, not rehearsing failures.",
   "B": "Deploying in a single Availability Zone increases risk and is the opposite of designing for failure.",
   "C": "Choosing the cheapest instance type is a cost decision, not a failure-readiness practice."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Operational excellence"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0049",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Under the shared responsibility model for sustainability, which activity is the CUSTOMER responsible for?",
  "options": [
   "A. Operating the power and cooling systems of AWS data centers",
   "B. Optimising the workloads it runs, for example by rightsizing and using managed services",
   "C. Building renewable energy projects for AWS facilities",
   "D. Designing more energy-efficient server hardware"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS is responsible for the sustainability of the cloud (efficient facilities, hardware and renewable energy), while customers are responsible for sustainability IN the cloud by optimizing their workloads, using efficient managed services and avoiding waste.",
  "wrongRationale": {
   "A": "Power and cooling of AWS data centers are part of AWS's responsibility for the cloud infrastructure.",
   "D": "Server hardware design and efficiency are AWS responsibilities.",
   "C": "Renewable energy projects for AWS facilities are AWS's responsibility."
  },
  "tags": [
   "1.3",
   "Sustainability",
   "Shared responsibility",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0050",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "What does the term multicloud mean?",
  "options": [
   "A. Using AWS services in multiple Regions",
   "B. Running workloads in a single data center",
   "C. Using cloud services from more than one cloud provider",
   "D. Using only private cloud infrastructure"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Multicloud means using services from two or more cloud providers (for example AWS and another provider) in the same architecture or organisation. Using multiple AWS Regions is not multicloud.",
  "wrongRationale": {
   "A": "Using several AWS Regions is still a single-cloud architecture: all resources belong to one provider.",
   "B": "A single data center is on-premises infrastructure, not multicloud.",
   "D": "Using only private cloud is a single private cloud, not multicloud."
  },
  "tags": [
   "1.1",
   "Multicloud",
   "Deployment models"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0051",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "What is the AWS Well-Architected Framework?",
  "options": [
   "A. A monitoring tool that replaces Amazon CloudWatch",
   "B. A set of best practices and design principles for building secure, reliable, efficient and cost-effective systems on AWS",
   "C. A certification exam for AWS architects",
   "D. A billing and invoicing service"
  ],
  "correct": [
   "B"
  ],
  "rationale": "The AWS Well-Architected Framework is a collection of best practices, design principles and questions organised around six pillars, used to evaluate and improve cloud architectures.",
  "wrongRationale": {
   "C": "It is a framework of guidance, not an exam; AWS offers separate certifications.",
   "D": "It does not handle billing; that is the job of services such as AWS Cost Explorer and AWS Budgets.",
   "A": "It is not a monitoring service; Amazon CloudWatch monitors metrics, logs and alarms."
  },
  "tags": [
   "1.3",
   "Well-Architected",
   "Framework"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0052",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which AWS tool helps a team review its workloads against the Well-Architected Framework and receive an improvement plan with prioritised recommendations?",
  "options": [
   "A. AWS Service Catalog",
   "B. AWS Artifact",
   "C. AWS Trusted Advisor",
   "D. AWS Well-Architected Tool"
  ],
  "correct": [
   "D"
  ],
  "rationale": "The AWS Well-Architected Tool lets you review workloads against the six pillars, identify high-risk issues, and get a plan of improvement actions, with milestone tracking over time.",
  "wrongRationale": {
   "C": "AWS Trusted Advisor checks your account against best-practice categories such as cost and security, but it is not the structured workload-review tool for the Well-Architected pillars.",
   "A": "AWS Service Catalog manages approved IT service catalogues for self-service provisioning.",
   "B": "AWS Artifact provides compliance reports and agreements."
  },
  "tags": [
   "1.3",
   "Well-Architected Tool",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0053",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which design principle is summarised as assuming that every component can fail and building the system so it still recovers and continues?",
  "options": [
   "A. Single point of failure",
   "B. Rightsizing",
   "C. Economies of scale",
   "D. Design for failure"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Design for failure (also called assume failure) is a core cloud design principle: avoid single points of failure, decouple components, use multiple Availability Zones and test recovery so the system survives failures.",
  "wrongRationale": {
   "B": "Rightsizing is about matching resource sizes to actual need, not about surviving failures.",
   "C": "Economies of scale is an economic cloud benefit, not a resilience design principle.",
   "A": "A single point of failure is what a resilient design must avoid."
  },
  "tags": [
   "1.3",
   "Design principles",
   "Reliability"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0054",
  "domain": "Cloud Concepts",
  "type": "single",
  "stem": "Which of the following is a benefit of serverless architectures such as AWS Lambda?",
  "options": [
   "A. You have full control of the underlying physical hosts",
   "B. AWS manages the servers, capacity scales automatically, and you pay only for the compute time used",
   "C. You pay upfront for reserved capacity",
   "D. You must patch the operating system of each server yourself"
  ],
  "correct": [
   "B"
  ],
  "rationale": "With serverless computing there are no servers to provision or manage, scaling happens automatically, and billing is based on actual invocations and compute time rather than pre-provisioned capacity.",
  "wrongRationale": {
   "D": "Operating system patching is AWS's responsibility in a serverless service; that is part of the benefit.",
   "C": "Upfront or reserved capacity is a characteristic of traditional provisioning, not serverless.",
   "A": "Serverless abstracts the hosts entirely, so you do not control or manage them."
  },
  "tags": [
   "1.1",
   "Serverless",
   "Cloud value"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0055",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company stores customer records in Amazon S3. Under the AWS shared responsibility model, which security task belongs to the CUSTOMER?",
  "options": [
   "A. Configuring bucket policies, IAM permissions and encryption options for the data",
   "B. Maintaining and patching the S3 storage infrastructure",
   "C. Replacing failed disks and servers in AWS facilities",
   "D. Securing the physical data centers that house the storage hardware"
  ],
  "correct": [
   "A"
  ],
  "rationale": "The customer is responsible for security IN the cloud: the data itself, how access is granted (bucket policies, IAM), and how it is protected (encryption settings). AWS is responsible for security OF the cloud.",
  "wrongRationale": {
   "D": "Physical security of data centers is always AWS's responsibility.",
   "B": "The S3 service infrastructure is operated, maintained and patched by AWS.",
   "C": "Hardware replacement in AWS facilities is AWS's responsibility."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Amazon S3"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0056",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "When a customer runs applications on Amazon EC2, which of the following is AWS's responsibility under the shared responsibility model?",
  "options": [
   "A. Configuring security groups and network ACLs",
   "B. Managing user accounts and passwords inside the application",
   "C. Patching the guest operating system of the EC2 instance",
   "D. Patching the virtualization infrastructure and securing the physical hosts"
  ],
  "correct": [
   "D"
  ],
  "rationale": "For EC2, AWS is responsible for the cloud: the physical hosts, the network and the virtualization layer (Nitro). The customer is responsible for the guest OS, patching, firewall configuration and application security.",
  "wrongRationale": {
   "C": "The guest operating system on an EC2 instance is the customer's responsibility to patch.",
   "A": "Security groups and network ACLs are customer-managed network controls.",
   "B": "Application user accounts and passwords are part of the customer's workload."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Amazon EC2"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0057",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which task remains the CUSTOMER's responsibility when using the managed service Amazon RDS?",
  "options": [
   "A. Replacing failed hardware in the AWS Region",
   "B. Managing database user credentials and deciding which data and actions each user can access",
   "C. Patching the underlying database engine software",
   "D. Managing the physical servers that run the database"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Amazon RDS is a managed service, so AWS handles infrastructure and engine patching. The customer still controls data, user accounts and credentials, access rules and security group configuration.",
  "wrongRationale": {
   "C": "Patching the database engine is handled by AWS (unless you choose to manage it yourself).",
   "D": "The physical servers running RDS are managed by AWS.",
   "A": "Hardware failures and replacement are AWS's responsibility."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Amazon RDS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0058",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which statement about the AWS shared responsibility model is TRUE?",
  "options": [
   "A. The division of responsibilities varies by service, but AWS is always responsible for security OF the cloud",
   "B. AWS is responsible for the data that customers upload to its services",
   "C. Customers are responsible for the physical security of AWS data centers",
   "D. For all AWS services, customers are responsible for patching the underlying infrastructure"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS is always responsible for security OF the cloud (facilities, hardware, software that runs AWS services). The customer's share varies by service: for example, EC2 requires more customer management than a fully managed service such as S3 or RDS.",
  "wrongRationale": {
   "C": "Physical security of data centers is always AWS's responsibility.",
   "D": "AWS patches and operates the underlying infrastructure; customers only patch what they control, such as a guest OS on EC2.",
   "B": "Customers always own and are responsible for their data."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Model"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0059",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "When a developer runs a function on AWS Lambda, which of the following is the CUSTOMER's responsibility?",
  "options": [
   "A. Patching the operating system and runtime that hosts the function",
   "B. Managing the capacity of the fleet that executes the function",
   "C. Writing secure function code and configuring the function's permissions correctly",
   "D. Securing the physical servers that run the function"
  ],
  "correct": [
   "C"
  ],
  "rationale": "For AWS Lambda, AWS manages the servers, operating system, runtime patching and scaling. The customer is responsible for the code, its dependencies, and the permissions (execution role) granted to the function.",
  "wrongRationale": {
   "A": "Lambda patches and manages the runtime environment and operating system.",
   "D": "Physical server security is AWS's responsibility.",
   "B": "Lambda scales capacity automatically; the customer does not manage servers or capacity."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "AWS Lambda"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0060",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which of the following is a shared control under the AWS shared responsibility model, where both AWS and the customer implement it within their own scope?",
  "options": [
   "A. Managing the AWS global network",
   "B. Building security into the cloud hardware",
   "C. Patch management",
   "D. Physical security of data centers"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Shared controls apply to both AWS and the customer in their respective areas: patch management, configuration management and awareness and training. AWS patches its infrastructure; the customer patches its guest OS, applications and data.",
  "wrongRationale": {
   "D": "Physical security of data centers is a control that is solely AWS's responsibility.",
   "B": "Security of the cloud hardware is solely AWS's responsibility.",
   "A": "The AWS global network is operated and secured solely by AWS."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Shared controls"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0061",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "What is AWS responsible for regarding compliance under the shared responsibility model?",
  "options": [
   "A. Compliance of the customer's data and applications running on AWS",
   "B. Compliance of the AWS cloud infrastructure; the customer retains responsibility for compliance of its own workloads and data",
   "C. Both the infrastructure compliance and the customer's workload compliance",
   "D. Neither; compliance is entirely the customer's responsibility"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS is responsible for the compliance of the cloud itself (its infrastructure, services and global network). The customer is responsible for compliance IN the cloud: the data, applications, identities and configurations it runs.",
  "wrongRationale": {
   "A": "Customer data and workloads are owned and controlled by the customer, so the customer is responsible for their compliance.",
   "C": "AWS cannot take responsibility for workloads it does not control or know about.",
   "D": "AWS is responsible for compliance of the infrastructure and the security of the cloud."
  },
  "tags": [
   "2.2",
   "Shared responsibility",
   "Compliance"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0062",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS resource should a company use to download SOC 2, ISO 27001 and PCI DSS compliance reports and to accept the AWS Business Associate Addendum (BAA)?",
  "options": [
   "A. AWS Security Hub",
   "B. AWS Audit Manager",
   "C. AWS Artifact",
   "D. AWS Trusted Advisor"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS Artifact is the self-service portal for AWS compliance reports and agreements. You can download reports on demand and review and accept agreements such as the HIPAA BAA.",
  "wrongRationale": {
   "B": "AWS Audit Manager helps collect evidence for your own audits; it does not host AWS's external compliance reports.",
   "D": "AWS Trusted Advisor gives best-practice recommendations for your account.",
   "A": "AWS Security Hub aggregates security findings and runs security standards checks."
  },
  "tags": [
   "2.4",
   "AWS Artifact",
   "Compliance",
   "Resources"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0063",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company needs to continuously collect evidence from its AWS usage to prepare for compliance audits such as PCI DSS, using prebuilt control frameworks. Which service should it use?",
  "options": [
   "A. Amazon GuardDuty",
   "B. AWS Audit Manager",
   "C. AWS Config",
   "D. AWS Artifact"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS Audit Manager helps you continuously audit your AWS usage. It collects evidence as you operate and lets you manage assessments against prebuilt frameworks such as PCI DSS, CIS and others.",
  "wrongRationale": {
   "D": "AWS Artifact is for downloading AWS's own compliance reports and agreements, not for collecting evidence of your own controls.",
   "A": "Amazon GuardDuty detects threats; it does not assemble audit evidence.",
   "C": "AWS Config tracks resource configurations and compliance rules, but it is not the audit-evidence management service with prebuilt frameworks."
  },
  "tags": [
   "2.4",
   "AWS Audit Manager",
   "Compliance",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0064",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service records API activity in an account, showing who made a request, when, and from where, for security auditing and troubleshooting?",
  "options": [
   "A. AWS Config",
   "B. Amazon CloudWatch",
   "C. AWS CloudTrail",
   "D. Amazon GuardDuty"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS CloudTrail records API calls and account activity as events (who, what, when, where), and can deliver logs to Amazon S3 for long-term retention and auditing.",
  "wrongRationale": {
   "B": "Amazon CloudWatch monitors metrics, logs and alarms for resources and applications; it is not the API audit trail.",
   "A": "AWS Config records resource configuration states and changes over time, not every API call and caller.",
   "D": "Amazon GuardDuty detects threats from activity logs; it does not provide the complete API audit log itself."
  },
  "tags": [
   "2.2",
   "AWS CloudTrail",
   "Security concepts"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0065",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A security team wants to continuously track configuration changes to AWS resources and evaluate them against compliance rules, for example to flag an S3 bucket that was made public. Which service fits best?",
  "options": [
   "A. AWS Config",
   "B. Amazon Inspector",
   "C. AWS CloudTrail",
   "D. AWS Shield"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS Config records the configuration of resources and how they change over time, and evaluates those configurations against rules so you can see whether resources are compliant.",
  "wrongRationale": {
   "C": "AWS CloudTrail records API calls; while related, it is not the service that evaluates resource configurations against compliance rules.",
   "B": "Amazon Inspector scans workloads for software vulnerabilities and network exposure.",
   "D": "AWS Shield protects against DDoS attacks."
  },
  "tags": [
   "2.2",
   "AWS Config",
   "Compliance"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0066",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service uses machine learning and threat intelligence to continuously detect malicious or unauthorised activity, such as compromised EC2 instances or unusual API calls, without requiring agents to install?",
  "options": [
   "A. Amazon Macie",
   "B. Amazon GuardDuty",
   "C. AWS WAF",
   "D. Amazon Inspector"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Amazon GuardDuty is a managed threat detection service that continuously monitors sources such as CloudTrail events, VPC Flow Logs and DNS logs to identify threats such as compromised instances, unusual API calls or cryptocurrency mining, with no agents or infrastructure to manage.",
  "wrongRationale": {
   "D": "Amazon Inspector scans workloads for software vulnerabilities and unintended network exposure; it does not detect account-level threats.",
   "A": "Amazon Macie discovers and classifies sensitive data in S3.",
   "C": "AWS WAF filters HTTP requests to web applications at the edge."
  },
  "tags": [
   "2.2",
   "Amazon GuardDuty",
   "Threat detection"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0067",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company needs automated vulnerability management that scans EC2 instances, Lambda functions and container images in Amazon ECR for software vulnerabilities and network exposure. Which service should it use?",
  "options": [
   "A. Amazon Macie",
   "B. Amazon GuardDuty",
   "C. AWS Shield Advanced",
   "D. Amazon Inspector"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Amazon Inspector is an automated vulnerability management service that scans EC2 instances, Lambda functions and ECR container images, prioritising findings such as software vulnerabilities and unintended network exposure.",
  "wrongRationale": {
   "B": "Amazon GuardDuty detects malicious activity and threats using logs; it does not perform vulnerability scans of workloads.",
   "A": "Amazon Macie discovers sensitive data in S3.",
   "C": "AWS Shield Advanced protects against DDoS attacks."
  },
  "tags": [
   "2.2",
   "Amazon Inspector",
   "Vulnerability management"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0068",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service uses machine learning to discover and classify sensitive data such as personally identifiable information (PII) stored in Amazon S3?",
  "options": [
   "A. Amazon Macie",
   "B. Amazon Inspector",
   "C. Amazon GuardDuty",
   "D. Amazon Detective"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Amazon Macie is a data security service that uses pattern matching and machine learning to discover, classify and protect sensitive data such as PII in Amazon S3.",
  "wrongRationale": {
   "B": "Amazon Inspector finds software vulnerabilities in compute workloads and container images.",
   "D": "Amazon Detective helps investigate and analyse security findings; it does not classify data in S3.",
   "C": "Amazon GuardDuty detects threats from activity logs, not sensitive data in S3."
  },
  "tags": [
   "2.2",
   "Amazon Macie",
   "Data protection"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0069",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "After Amazon GuardDuty raises a finding, a security analyst needs to investigate the root cause by visualising relationships across users, resources and activity over time. Which AWS service should the analyst use?",
  "options": [
   "A. Amazon Inspector",
   "B. Amazon Detective",
   "C. Amazon Macie",
   "D. AWS Config"
  ],
  "correct": [
   "B"
  ],
  "rationale": "Amazon Detective helps security teams investigate and analyse security findings. It automatically collects log data and uses graph analysis to show relationships and timelines so analysts can find the root cause faster.",
  "wrongRationale": {
   "A": "Amazon Inspector scans for vulnerabilities; it does not provide investigation graphs of findings.",
   "D": "AWS Config tracks resource configurations and compliance, not investigation of security findings.",
   "C": "Amazon Macie classifies sensitive data in S3."
  },
  "tags": [
   "2.2",
   "Amazon Detective",
   "Investigation"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0070",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service aggregates security findings from Amazon GuardDuty, Amazon Inspector, Amazon Macie and other tools into one dashboard and runs automated checks against security standards such as CIS and PCI DSS?",
  "options": [
   "A. AWS Artifact",
   "B. AWS Security Hub",
   "C. AWS Trusted Advisor",
   "D. Amazon Detective"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS Security Hub gives a comprehensive view of security alerts and security posture across accounts and Regions. It aggregates findings and runs automated security checks against industry and AWS standards.",
  "wrongRationale": {
   "A": "AWS Artifact hosts AWS's compliance reports and agreements; it does not aggregate findings.",
   "D": "Amazon Detective investigates individual findings; it does not serve as a multi-tool findings dashboard.",
   "C": "AWS Trusted Advisor covers best-practice categories but is not the security findings aggregation and standards-check service."
  },
  "tags": [
   "2.4",
   "AWS Security Hub",
   "Security posture",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0071",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company wants to centrally collect, normalise and store security logs and findings from AWS, on-premises and SaaS sources in an open standard format for security analytics. Which AWS service is designed for this?",
  "options": [
   "A. Amazon Macie",
   "B. AWS Config",
   "C. AWS CloudTrail",
   "D. Amazon Security Lake"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Amazon Security Lake automatically centralises security data from AWS environments, on-premises and SaaS sources into a purpose-built data lake in your account, using the Open Cybersecurity Schema Framework (OCSF) so it can be analysed by security tools.",
  "wrongRationale": {
   "C": "AWS CloudTrail records API activity, but it is a log source rather than a central security data lake.",
   "A": "Amazon Macie classifies sensitive data in S3; it does not centralise security logs.",
   "B": "AWS Config tracks resource configuration changes, not a security data lake."
  },
  "tags": [
   "2.2",
   "Amazon Security Lake",
   "Security data",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0072",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A developer building a custom application needs a managed service to define and enforce fine-grained, context-aware authorization decisions, such as allowing only the owner of a document to edit it. Which AWS service fits best?",
  "options": [
   "A. Amazon Verified Permissions",
   "B. Amazon Detective",
   "C. AWS Identity and Access Management (IAM)",
   "D. AWS WAF"
  ],
  "correct": [
   "A"
  ],
  "rationale": "Amazon Verified Permissions is a scalable, fine-grained permissions management and authorization service for custom applications. It uses the Cedar policy language to evaluate authorization decisions based on user attributes and context.",
  "wrongRationale": {
   "C": "IAM controls access to AWS accounts and resources; it is not designed to manage end-user authorisation inside a custom application.",
   "D": "AWS WAF filters malicious HTTP traffic; it does not make application-level authorization decisions.",
   "B": "Amazon Detective investigates security findings."
  },
  "tags": [
   "2.3",
   "Amazon Verified Permissions",
   "Authorization",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0073",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A mobile app needs to let users sign up and sign in, and also obtain temporary AWS credentials to upload files to Amazon S3. Which AWS service should the developer use?",
  "options": [
   "A. AWS IAM Identity Center",
   "B. AWS Directory Service",
   "C. Amazon Macie",
   "D. Amazon Cognito"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Amazon Cognito provides user pools for sign-up and sign-in, and identity pools that issue temporary, limited-privilege AWS credentials so app users can access AWS services such as S3 securely.",
  "wrongRationale": {
   "A": "AWS IAM Identity Center is for workforce single sign-on access to AWS accounts and applications, not for customer-facing app sign-up and sign-in.",
   "B": "AWS Directory Service provides managed directories such as Microsoft Active Directory in AWS.",
   "C": "Amazon Macie discovers sensitive data in S3; it does not authenticate users."
  },
  "tags": [
   "2.3",
   "Amazon Cognito",
   "Access management"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0074",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company with multiple AWS accounts in AWS Organizations wants employees to sign in once from a single portal and access all assigned accounts using its existing corporate identity provider. Which AWS service should it use?",
  "options": [
   "A. Amazon Cognito",
   "B. AWS IAM Identity Center",
   "C. Amazon GuardDuty",
   "D. AWS Artifact"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS IAM Identity Center (successor to AWS Single Sign-On) provides a single place to manage workforce access to multiple AWS accounts and cloud applications, and integrates with external identity providers such as Okta or Microsoft Entra ID.",
  "wrongRationale": {
   "A": "Amazon Cognito is designed for customer-facing web and mobile applications, not workforce access to AWS accounts.",
   "C": "Amazon GuardDuty is a threat detection service.",
   "D": "AWS Artifact is the compliance reports portal."
  },
  "tags": [
   "2.3",
   "IAM Identity Center",
   "SSO",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0075",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which of the following is an AWS best practice for securing the root user of an AWS account?",
  "options": [
   "A. Create root access keys and share them with the development team",
   "B. Use the root user for all administrative work because it has full permissions",
   "C. Delete the root user after creating the first IAM administrator",
   "D. Enable multi-factor authentication for the root user and avoid using it for everyday tasks"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS recommends enabling MFA on the root user, not creating access keys for it, locking away its credentials, and using it only for the few tasks that require it. It is also a best practice to use AWS Organizations to manage root access across accounts.",
  "wrongRationale": {
   "A": "Root access keys give unrestricted access to the whole account and must never be shared or created routinely.",
   "B": "The root user has unrestricted access and should not be used for everyday administrative work; use IAM roles or IAM Identity Center instead.",
   "C": "The root user cannot be deleted, because it owns the account."
  },
  "tags": [
   "2.3",
   "Root user",
   "Best practice"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0076",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A junior developer needs to read logs in one specific Amazon S3 bucket and nothing else. Which IAM approach follows the principle of least privilege?",
  "options": [
   "A. Add the developer to a group with full S3 access to every bucket",
   "B. Attach the AdministratorAccess policy to the developer's user",
   "C. Grant a role with read-only permissions scoped to that bucket only",
   "D. Create an access key for the root user and give it to the developer"
  ],
  "correct": [
   "C"
  ],
  "rationale": "Least privilege means granting only the permissions required to perform a task. A role scoped to read-only access on the one bucket gives the developer exactly what is needed and nothing more.",
  "wrongRationale": {
   "B": "AdministratorAccess grants full access to every service and resource, far beyond reading one bucket.",
   "D": "Sharing root access keys is unsafe and gives complete control over the account.",
   "A": "Full S3 access to every bucket is more permission than the task requires."
  },
  "tags": [
   "2.3",
   "IAM",
   "Least privilege"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0077",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "An application running on an Amazon EC2 instance needs to read objects from Amazon S3. What is the most secure way to grant access?",
  "options": [
   "A. Attach an IAM role with least-privilege S3 permissions to the EC2 instance",
   "B. Store an IAM access key in the application source code",
   "C. Use the root account's access keys on the instance",
   "D. Create an IAM user and paste the secret key into the instance user data"
  ],
  "correct": [
   "A"
  ],
  "rationale": "When an IAM role is attached to an EC2 instance, the application receives temporary, automatically rotated credentials from the instance metadata. No long-term secrets need to be stored on the instance.",
  "wrongRationale": {
   "B": "Hard-coding access keys in source code exposes them to anyone with repository access and they never rotate automatically.",
   "C": "Root access keys have unrestricted permissions; leaking them would compromise the entire account.",
   "D": "User data is readable by anyone who can describe the instance, so secrets pasted there are easily exposed, and long-term keys do not rotate."
  },
  "tags": [
   "2.3",
   "IAM roles",
   "Amazon EC2"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0078",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company wants to prevent any identity in its member AWS accounts, even account administrators, from disabling AWS CloudTrail. Which AWS Organizations feature should it use?",
  "options": [
   "A. AWS WAF rules",
   "B. Security groups",
   "C. Resource-based policies",
   "D. Service control policies (SCPs)"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Service control policies (SCPs) set the maximum permissions for member accounts in AWS Organizations. An SCP that denies cloudtrail:StopLogging or cloudtrail:DeleteTrail overrides even AdministratorAccess in member accounts.",
  "wrongRationale": {
   "B": "Security groups control network traffic to EC2 instances, not IAM permissions.",
   "C": "Resource-based policies grant access to specific resources such as S3 buckets; they do not set organisation-wide permission limits.",
   "A": "AWS WAF rules filter web requests to protect applications from exploits."
  },
  "tags": [
   "2.3",
   "AWS Organizations",
   "SCP"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0079",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which statement about service control policies (SCPs) is TRUE?",
  "options": [
   "A. SCPs replace all IAM policies inside member accounts",
   "B. SCPs limit the maximum available permissions for accounts in an organisation but do not grant permissions by themselves",
   "C. SCPs automatically enable every AWS service in every Region",
   "D. SCPs grant permissions directly to IAM users in member accounts"
  ],
  "correct": [
   "B"
  ],
  "rationale": "SCPs are organisation-level guardrails. They define the maximum permissions available to accounts in an organisation or organisational unit. An action must also be allowed by IAM policies for a user or role to perform it.",
  "wrongRationale": {
   "D": "SCPs never grant permissions; they only set permission limits.",
   "C": "Enabling services and Regions is handled by other organisation features, not by SCPs.",
   "A": "SCPs work together with IAM policies; they do not replace them."
  },
  "tags": [
   "2.3",
   "SCP",
   "AWS Organizations"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0080",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS tool analyses IAM policies and resource policies to identify resources shared with external entities and helps validate policies against best practices?",
  "options": [
   "A. Amazon Inspector",
   "B. IAM Access Analyzer",
   "C. AWS Artifact",
   "D. AWS Shield"
  ],
  "correct": [
   "B"
  ],
  "rationale": "IAM Access Analyzer uses automated reasoning to identify resources in your organisation that are shared with an external entity, and it provides policy validation and checks to help write secure, least-privilege policies.",
  "wrongRationale": {
   "C": "AWS Artifact provides compliance reports and agreements.",
   "A": "Amazon Inspector scans compute workloads for software vulnerabilities.",
   "D": "AWS Shield provides DDoS protection."
  },
  "tags": [
   "2.3",
   "IAM Access Analyzer",
   "Access management",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0081",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Why does AWS recommend that applications use IAM roles instead of long-term access keys?",
  "options": [
   "A. IAM roles provide temporary credentials that are rotated automatically",
   "B. IAM roles bypass all IAM permission policies",
   "C. IAM roles never expire and are easier to share between people",
   "D. Access keys cannot be used by applications"
  ],
  "correct": [
   "A"
  ],
  "rationale": "IAM roles use temporary security credentials delivered and rotated automatically (for example through AWS Security Token Service). This removes the need to store and manage long-lived access keys that can leak.",
  "wrongRationale": {
   "C": "Role credentials are temporary by design and should not be shared between people.",
   "D": "Applications can use access keys; the recommendation is about avoiding long-term credentials, not a technical impossibility.",
   "B": "Roles are still governed by IAM permission policies and SCPs."
  },
  "tags": [
   "2.3",
   "IAM roles",
   "Best practice"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0082",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "When evaluating an IAM request, what happens if an explicit Deny appears in any applicable policy, even when an Allow is also present?",
  "options": [
   "A. The request is denied, because an explicit Deny always overrides any Allow",
   "B. The request is allowed, because an Allow is present",
   "C. The request is retried under the root account",
   "D. The request is allowed for 24 hours"
  ],
  "correct": [
   "A"
  ],
  "rationale": "IAM policy evaluation starts with an implicit deny. An explicit Deny in any applicable policy (identity-based, resource-based, permissions boundary, SCP or session policy) overrides any Allow, so the request is denied.",
  "wrongRationale": {
   "B": "An explicit Deny always wins over an Allow, so the request cannot be allowed.",
   "C": "Requests are never automatically retried under another identity.",
   "D": "There is no 24-hour exception when an explicit Deny applies."
  },
  "tags": [
   "2.3",
   "IAM policy",
   "Evaluation logic"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0083",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "What does enabling multi-factor authentication (MFA) add to an IAM user sign-in?",
  "options": [
   "A. An additional verification factor beyond the password, such as a time-based code or hardware key",
   "B. A backup access key stored in the account",
   "C. An encryption key used to access Amazon S3",
   "D. A second, longer password"
  ],
  "correct": [
   "A"
  ],
  "rationale": "MFA requires users to present a second factor in addition to their password, such as a one-time code from an authenticator app, a hardware key or a hardware token. Even if the password is stolen, an attacker cannot sign in without the second factor.",
  "wrongRationale": {
   "D": "MFA is not a second password; it requires a different type of evidence such as a time-based code or security key.",
   "C": "MFA protects sign-in. S3 encryption keys are managed separately, for example with AWS KMS.",
   "B": "MFA does not create access keys; AWS recommends using temporary credentials instead of long-term keys."
  },
  "tags": [
   "2.3",
   "MFA",
   "Access management"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0084",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company needs to encrypt data in Amazon S3 and Amazon EBS with encryption keys it can create, manage and audit, integrated with AWS services. Which AWS service should it use?",
  "options": [
   "A. AWS Certificate Manager",
   "B. AWS Secrets Manager",
   "C. AWS Key Management Service (AWS KMS)",
   "D. AWS Artifact"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS KMS is the managed service for creating and controlling encryption keys used to encrypt data across AWS services such as S3, EBS, RDS and more. It integrates with AWS CloudTrail so key usage can be audited.",
  "wrongRationale": {
   "A": "AWS Certificate Manager provisions and renews SSL/TLS certificates; it does not manage data encryption keys.",
   "B": "AWS Secrets Manager stores and rotates secrets such as database credentials, not encryption keys.",
   "D": "AWS Artifact provides compliance reports and agreements."
  },
  "tags": [
   "2.2",
   "AWS KMS",
   "Encryption"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0085",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company's security policy requires a dedicated, single-tenant hardware security module so that it has exclusive control of its cryptographic keys. Which AWS option should it choose?",
  "options": [
   "A. AWS Certificate Manager",
   "B. AWS Secrets Manager",
   "C. AWS CloudHSM",
   "D. AWS Key Management Service (AWS KMS)"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS CloudHSM provides dedicated hardware security modules in your VPC. You have exclusive control of the HSMs and the keys stored on them, and it targets requirements such as FIPS 140-2 Level 3.",
  "wrongRationale": {
   "D": "AWS KMS is a multi-tenant managed service. While it offers customer managed keys and dedicated key stores, the default service is shared, not a single-tenant HSM under your exclusive control.",
   "B": "AWS Secrets Manager stores and rotates secrets such as passwords and API keys.",
   "A": "AWS Certificate Manager issues and renews SSL/TLS certificates."
  },
  "tags": [
   "2.2",
   "AWS CloudHSM",
   "Encryption"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0086",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "An application needs to store database credentials and have them rotated automatically every 30 days. Which AWS service is designed for this?",
  "options": [
   "A. AWS Secrets Manager",
   "B. IAM policy store",
   "C. Amazon Macie",
   "D. AWS CloudHSM"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS Secrets Manager helps you protect access to applications and services by storing and automatically rotating secrets such as database credentials and API keys, without hard-coding them in code.",
  "wrongRationale": {
   "B": "IAM policies define permissions; they do not store secret values.",
   "C": "Amazon Macie discovers sensitive data in S3.",
   "D": "AWS CloudHSM provides dedicated hardware security modules for cryptographic operations, not turnkey secret rotation for applications."
  },
  "tags": [
   "2.2",
   "AWS Secrets Manager",
   "Secrets"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0087",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service provisions, manages and automatically renews public SSL/TLS certificates for use with Elastic Load Balancing and Amazon CloudFront?",
  "options": [
   "A. AWS Certificate Manager",
   "B. AWS Key Management Service (AWS KMS)",
   "C. AWS Artifact",
   "D. Amazon GuardDuty"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS Certificate Manager (ACM) provisions and manages SSL/TLS certificates for AWS services such as Elastic Load Balancing, CloudFront and API Gateway, and handles renewal automatically so certificates do not expire unexpectedly.",
  "wrongRationale": {
   "B": "AWS KMS creates and manages encryption keys for data, not SSL/TLS certificates for websites.",
   "C": "AWS Artifact provides compliance reports and agreements.",
   "D": "Amazon GuardDuty is a threat detection service."
  },
  "tags": [
   "2.2",
   "AWS Certificate Manager",
   "Encryption"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0088",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service provides automatic, always-on protection against common distributed denial-of-service (DDoS) attacks for all AWS customers at no additional cost?",
  "options": [
   "A. AWS Shield Standard",
   "B. AWS WAF",
   "C. Amazon GuardDuty",
   "D. AWS Shield Advanced"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS Shield Standard is automatically included for all AWS customers at no extra cost and protects against common, most frequent DDoS attacks targeting your AWS resources.",
  "wrongRationale": {
   "B": "AWS WAF is a web application firewall for filtering HTTP(S) requests; it complements DDoS protection but is not the always-on Shield Standard protection.",
   "D": "AWS Shield Advanced is a paid service with enhanced protections, DDoS cost protection and access to the DDoS Response Team.",
   "C": "Amazon GuardDuty detects malicious activity; it does not provide DDoS mitigation."
  },
  "tags": [
   "2.2",
   "AWS Shield",
   "DDoS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0089",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company requires enhanced DDoS protection with 24/7 access to the AWS DDoS Response Team (DRT) and protection against DDoS-related spikes in its AWS bill. Which AWS offering should it choose?",
  "options": [
   "A. AWS Shield Standard",
   "B. AWS Network Firewall",
   "C. AWS WAF",
   "D. AWS Shield Advanced"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Shield Advanced is a paid service that provides enhanced DDoS detection and mitigation, 24/7 access to the AWS DDoS Response Team, and DDoS cost protection for scaling charges caused by DDoS attacks.",
  "wrongRationale": {
   "A": "Shield Standard is the free, automatic baseline protection and does not include the DDoS Response Team or cost protection.",
   "C": "AWS WAF filters HTTP traffic using rules; it does not include the DRT or DDoS cost protection.",
   "B": "AWS Network Firewall is a VPC network firewall and intrusion prevention service."
  },
  "tags": [
   "2.2",
   "AWS Shield Advanced",
   "DDoS"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0090",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service protects web applications by inspecting HTTP(S) requests against rules that block exploits such as SQL injection and cross-site scripting, including managed rule groups and rate-based rules?",
  "options": [
   "A. Security groups",
   "B. AWS Shield",
   "C. AWS WAF",
   "D. Amazon GuardDuty"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS WAF is a web application firewall that filters HTTP(S) requests based on rules you configure, including AWS managed rule groups, custom rules and rate-based rules, and integrates with CloudFront, Application Load Balancer and API Gateway.",
  "wrongRationale": {
   "B": "AWS Shield provides DDoS protection at the network and transport layers; it does not inspect HTTP request content for SQL injection or XSS.",
   "A": "Security groups control allowed IP addresses and ports for EC2 resources; they cannot inspect HTTP payloads.",
   "D": "Amazon GuardDuty detects threats from logs; it does not block web requests."
  },
  "tags": [
   "2.2",
   "AWS WAF",
   "Web security"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0091",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company wants to centrally configure and manage AWS WAF rules, AWS Shield protections and VPC security groups across all accounts in its AWS Organization. Which AWS service should it use?",
  "options": [
   "A. AWS Config",
   "B. Amazon Detective",
   "C. AWS Firewall Manager",
   "D. Amazon Inspector"
  ],
  "correct": [
   "C"
  ],
  "rationale": "AWS Firewall Manager is a security management service that lets you centrally configure and manage firewall rules and protections, such as AWS WAF policies, Shield Advanced protections and security groups, across all accounts and resources in an organisation.",
  "wrongRationale": {
   "B": "Amazon Detective investigates security findings.",
   "D": "Amazon Inspector scans workloads for software vulnerabilities.",
   "A": "AWS Config records and evaluates resource configurations but is not the central firewall policy management service."
  },
  "tags": [
   "2.2",
   "AWS Firewall Manager",
   "Network security",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0092",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which Amazon S3 feature prevents bucket policies or access control lists from allowing public access to objects, at either the bucket or account level?",
  "options": [
   "A. S3 Lifecycle policies",
   "B. S3 Versioning",
   "C. S3 Object Lock",
   "D. S3 Block Public Access"
  ],
  "correct": [
   "D"
  ],
  "rationale": "S3 Block Public Access is a set of controls that you can apply at the bucket or account level to reject any settings that would make S3 objects publicly accessible, helping prevent accidental data exposure.",
  "wrongRationale": {
   "B": "S3 Versioning keeps multiple versions of objects so they can be recovered, but it does not control public access.",
   "C": "S3 Object Lock prevents objects from being deleted or overwritten for a fixed period (WORM), not public access.",
   "A": "S3 Lifecycle policies transition or expire objects to manage storage costs."
  },
  "tags": [
   "2.2",
   "Amazon S3",
   "Data protection"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0093",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which statement about Amazon S3 default encryption is correct?",
  "options": [
   "A. Objects are encrypted at rest only if the bucket is in a VPC",
   "B. Only objects larger than 100 MB are encrypted at rest",
   "C. S3 encrypts objects at rest only when they are accessed from an EC2 instance",
   "D. All objects uploaded to S3 are automatically encrypted at rest by default using server-side encryption with S3-managed keys (SSE-S3)"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Amazon S3 automatically encrypts all new objects at rest using server-side encryption with S3-managed keys (SSE-S3) by default. You can choose a different encryption option, such as SSE-KMS, if you need more control.",
  "wrongRationale": {
   "A": "Default encryption applies to every bucket regardless of whether it is in a VPC or accessed from the internet.",
   "B": "S3 encrypts all objects at rest regardless of size.",
   "C": "Encryption at rest is applied to objects stored in S3 regardless of where they are accessed from."
  },
  "tags": [
   "2.2",
   "Amazon S3",
   "Encryption",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0094",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which measure protects data in transit between an on-premises client and Amazon S3?",
  "options": [
   "A. Enabling S3 Versioning",
   "B. Configuring S3 Lifecycle policies",
   "C. Enabling S3 Block Public Access",
   "D. Enforcing HTTPS (TLS) for requests to S3"
  ],
  "correct": [
   "D"
  ],
  "rationale": "Encryption in transit protects data while it moves over the network. S3 supports HTTPS (TLS) endpoints, and bucket policies can deny requests made over plain HTTP so all traffic is encrypted in transit.",
  "wrongRationale": {
   "A": "S3 Versioning protects against accidental overwrites and deletions; it does not encrypt network traffic.",
   "B": "S3 Lifecycle policies manage object storage classes and expiration.",
   "C": "S3 Block Public Access prevents public exposure of objects; it does not encrypt data in transit."
  },
  "tags": [
   "2.2",
   "Encryption in transit",
   "Amazon S3"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0095",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Under the shared responsibility model, who is responsible for deciding how the data a company uploads to AWS is classified and protected?",
  "options": [
   "A. AWS, because AWS automatically classifies customer data",
   "B. The AWS compliance team",
   "C. AWS Support",
   "D. The customer"
  ],
  "correct": [
   "D"
  ],
  "rationale": "The customer always owns its data and decides how it is classified, who can access it and how it is protected (for example, encryption choices and access controls). AWS provides the secure infrastructure and tools to implement those choices.",
  "wrongRationale": {
   "C": "AWS Support helps with technical questions about AWS services; it does not classify or protect customer data on the customer's behalf.",
   "A": "AWS encrypts infrastructure and provides tools, but classification of customer data is the customer's responsibility.",
   "B": "The AWS compliance team audits AWS's own infrastructure; it does not manage customer data."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Data classification"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0096",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company wants to run Microsoft Active Directory as a managed service in the AWS Cloud so it can join EC2 instances to a domain without patching domain controllers itself. Which AWS option fits best?",
  "options": [
   "A. Amazon Macie",
   "B. AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD)",
   "C. Amazon Cognito",
   "D. AWS IAM Identity Center"
  ],
  "correct": [
   "B"
  ],
  "rationale": "AWS Managed Microsoft AD is a managed Microsoft Active Directory in the AWS Cloud. AWS handles patching, backups and replication while the company uses it to authenticate users and join EC2 instances to the domain.",
  "wrongRationale": {
   "C": "Amazon Cognito is for customer-facing application sign-up and sign-in, not a managed Microsoft Active Directory.",
   "D": "IAM Identity Center provides workforce single sign-on to AWS accounts and applications; it is not a Microsoft Active Directory domain service.",
   "A": "Amazon Macie discovers sensitive data in S3."
  },
  "tags": [
   "2.3",
   "AWS Directory Service",
   "Identity"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0097",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "A company wants to share a VPC subnet and an AWS Transit Gateway with other AWS accounts in its organisation instead of duplicating them. Which AWS service should it use?",
  "options": [
   "A. AWS Config",
   "B. AWS Control Tower",
   "C. AWS Artifact",
   "D. AWS Resource Access Manager (AWS RAM)"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Resource Access Manager (AWS RAM) lets you securely share AWS resources such as subnets, Transit Gateways and Route 53 Resolver rules with other accounts or organisational units, avoiding duplication.",
  "wrongRationale": {
   "B": "AWS Control Tower sets up and governs a multi-account landing zone; it does not itself share resources between accounts.",
   "A": "AWS Config records and evaluates resource configurations.",
   "C": "AWS Artifact provides compliance reports and agreements."
  },
  "tags": [
   "2.3",
   "AWS Resource Access Manager",
   "Access management",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0098",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service sets up a secure, multi-account AWS environment based on best practices, called a landing zone, with built-in guardrails?",
  "options": [
   "A. AWS Control Tower",
   "B. AWS Shield",
   "C. AWS Artifact",
   "D. Amazon Inspector"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS Control Tower automates the setup of a secure, multi-account environment (a landing zone) using AWS Organizations, and provides guardrails that enforce best practices across accounts.",
  "wrongRationale": {
   "C": "AWS Artifact provides AWS compliance reports and agreements.",
   "D": "Amazon Inspector scans workloads for software vulnerabilities.",
   "B": "AWS Shield provides DDoS protection."
  },
  "tags": [
   "2.2",
   "AWS Control Tower",
   "Governance"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0099",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which AWS service provides a managed, stateful network firewall and intrusion prevention system (IPS) that can be deployed at the VPC level with domain-based and signature-based traffic filtering?",
  "options": [
   "A. AWS Shield Advanced",
   "B. Amazon GuardDuty",
   "C. AWS WAF",
   "D. AWS Network Firewall"
  ],
  "correct": [
   "D"
  ],
  "rationale": "AWS Network Firewall is a managed network security service that deploys a stateful firewall and intrusion prevention system at the VPC level, supporting rules for domains, IP addresses, ports and protocol signatures.",
  "wrongRationale": {
   "C": "AWS WAF protects web applications at the HTTP layer, not general VPC network traffic.",
   "B": "Amazon GuardDuty detects threats; it does not filter network traffic.",
   "A": "AWS Shield Advanced provides DDoS protection, not a full VPC intrusion prevention firewall."
  },
  "tags": [
   "2.2",
   "AWS Network Firewall",
   "Network security",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0100",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which IAM feature lets you set the maximum permissions that an identity-based policy can grant to an IAM user or role?",
  "options": [
   "A. IAM group",
   "B. Amazon Cognito user pool",
   "C. IAM permissions boundary",
   "D. Security group"
  ],
  "correct": [
   "C"
  ],
  "rationale": "An IAM permissions boundary is an advanced feature that limits the maximum permissions an identity-based policy can give to an IAM entity. The effective permissions are the intersection of the identity's policies and its boundary.",
  "wrongRationale": {
   "A": "An IAM group is a collection of users that share permissions; it does not act as a maximum-permission limit.",
   "D": "A security group is a virtual firewall for network traffic to EC2 resources.",
   "B": "An Amazon Cognito user pool is a directory of users for customer-facing applications."
  },
  "tags": [
   "2.3",
   "IAM",
   "Permissions boundary"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0101",
  "domain": "Security and Compliance",
  "type": "single",
  "stem": "Which statement about AWS KMS customer managed keys is TRUE?",
  "options": [
   "A. You can enable automatic periodic rotation of the key material",
   "B. Keys can never be rotated, so you must create a new key every year",
   "C. Customer managed keys are free of charge",
   "D. KMS stores keys only in plaintext so applications can read them directly"
  ],
  "correct": [
   "A"
  ],
  "rationale": "AWS KMS supports automatic key rotation for customer managed keys, which rotates the backing key material periodically while the key ID stays the same, so applications do not need to change.",
  "wrongRationale": {
   "B": "KMS customer managed keys do support automatic rotation; you are not forced to create new keys every year.",
   "C": "Customer managed KMS keys incur a monthly charge, and requests to KMS may also incur charges.",
   "D": "KMS securely stores key material and never exposes plaintext keys; applications use KMS APIs to encrypt and decrypt."
  },
  "tags": [
   "2.2",
   "AWS KMS",
   "Encryption"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0102",
  "domain": "Cloud Concepts",
  "type": "multi",
  "stem": "Which TWO statements about Amazon Bedrock are true? (Choose 2)",
  "options": [
   "A. It provides access to foundation models through an API without managing the underlying infrastructure",
   "B. It includes capabilities such as Agents and Knowledge Bases for building generative AI applications",
   "C. It can only use foundation models created by AWS",
   "D. You must patch the GPU servers that run the foundation models yourself",
   "E. It is a physical appliance installed in your own data center"
  ],
  "correct": [
   "A",
   "B"
  ],
  "rationale": "Amazon Bedrock is a fully managed, serverless service that offers foundation models from Amazon and third-party providers via a single API, and includes built-in features such as Agents, Knowledge Bases and Guardrails. AWS manages all underlying infrastructure.",
  "wrongRationale": {
   "D": "Bedrock is fully managed: AWS handles the servers and infrastructure, so you never patch GPU hosts.",
   "C": "Bedrock offers models from multiple providers, including Amazon Nova and third-party foundation models.",
   "E": "Bedrock is a cloud service accessed by API. It is not a physical appliance; AWS Outposts covers on-premises AWS infrastructure."
  },
  "tags": [
   "1.1",
   "Amazon Bedrock",
   "Generative AI",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0103",
  "domain": "Cloud Concepts",
  "type": "multi",
  "stem": "Which TWO of the following are AWS Cloud Adoption Framework (AWS CAF) perspectives? (Choose 2)",
  "options": [
   "A. Virtualisation",
   "B. Licensing",
   "C. Operations",
   "D. Business",
   "E. Networking"
  ],
  "correct": [
   "C",
   "D"
  ],
  "rationale": "The six AWS CAF perspectives are Business, People, Governance, Platform, Security and Operations. They organise the capabilities an organisation needs for successful cloud adoption.",
  "wrongRationale": {
   "A": "Virtualisation is a technology concept, not one of the six CAF perspectives.",
   "E": "Networking is part of the technology domain covered by the Platform perspective, not a perspective itself.",
   "B": "Licensing is a commercial consideration, not one of the six CAF perspectives."
  },
  "tags": [
   "1.1",
   "AWS CAF",
   "Cloud adoption",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0104",
  "domain": "Security and Compliance",
  "type": "multi",
  "stem": "Which TWO tasks are the CUSTOMER's responsibility under the shared responsibility model for an application running on Amazon EC2? (Choose 2)",
  "options": [
   "A. Maintaining the virtualization layer (hypervisor)",
   "B. Securing the physical data center where the instance runs",
   "C. Patching the guest operating system",
   "D. Replacing failed physical network switches in the AWS Region",
   "E. Configuring the security group rules that protect the instance"
  ],
  "correct": [
   "C",
   "E"
  ],
  "rationale": "For EC2, the customer is responsible for the guest operating system (including patching), the applications, and the network controls such as security groups. AWS is responsible for the physical facilities, hardware and virtualization layer.",
  "wrongRationale": {
   "B": "Physical security of data centers is always AWS's responsibility.",
   "A": "The virtualization layer (Nitro) is operated and maintained by AWS.",
   "D": "Physical network hardware in AWS Regions is AWS's responsibility."
  },
  "tags": [
   "2.1",
   "Shared responsibility",
   "Amazon EC2",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0105",
  "domain": "Security and Compliance",
  "type": "multi",
  "stem": "Which TWO AWS services can help a company detect and investigate security threats? (Choose 2)",
  "options": [
   "A. AWS Artifact",
   "B. AWS Budgets",
   "C. Amazon GuardDuty",
   "D. Amazon Detective",
   "E. AWS Certificate Manager"
  ],
  "correct": [
   "C",
   "D"
  ],
  "rationale": "Amazon GuardDuty continuously detects threats such as compromised instances and unusual API activity. Amazon Detective helps analysts investigate those findings and determine their root cause. Together they support threat detection and investigation.",
  "wrongRationale": {
   "A": "AWS Artifact provides AWS compliance reports and agreements; it does not detect or investigate threats.",
   "E": "AWS Certificate Manager provisions and renews SSL/TLS certificates.",
   "B": "AWS Budgets sends alerts on cost or usage thresholds, not security threats."
  },
  "tags": [
   "2.4",
   "Security services",
   "Threat detection",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 },
 {
  "id": "x26-0106",
  "domain": "Security and Compliance",
  "type": "multi",
  "stem": "Which TWO are AWS best practices for managing identities and permissions? (Choose 2)",
  "options": [
   "A. Use the root user for everyday administrative tasks",
   "B. Use IAM roles to provide temporary credentials instead of long-term access keys",
   "C. Embed access keys directly in application source code so they are easy to find",
   "D. Share one IAM user account among several employees",
   "E. Grant least privilege, giving only the permissions required for each task"
  ],
  "correct": [
   "B",
   "E"
  ],
  "rationale": "Least privilege limits the blast radius of a mistake or compromise, and IAM roles provide temporary, automatically rotated credentials so no long-lived keys need to be stored. AWS also recommends one identity per person and avoiding the root user for routine work.",
  "wrongRationale": {
   "C": "Embedding access keys in source code exposes them to anyone with code access and makes rotation difficult.",
   "A": "The root user has unrestricted access and should be used only for tasks that specifically require it.",
   "D": "Sharing IAM users removes accountability and makes it impossible to audit who performed an action."
  },
  "tags": [
   "2.3",
   "IAM",
   "Best practice",
   "new"
  ],
  "verified": true,
  "source": "original-dec-2026"
 }
]);
