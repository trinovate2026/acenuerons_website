// Central place for company details, navigation and page content.
// Copy follows the client's Website Content Brief. Text in [square brackets]
// is still to be confirmed by Aceneurons before publishing.

// Base path when hosted in a sub-folder, e.g. GitHub Pages project sites ("/acenuerons_website").
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Prefix a file in /public with the base path, e.g. asset('/logo.png').
export const asset = (path) => `${basePath}${path}`;

// Full public address of a page, with the trailing slash used by the static export.
export const pageUrl = (path) => `${site.url}${path === '/' ? '/' : `${path}/`}`;

export const site = {
  name: 'ACENEURONS Technologies',
  shortName: 'ACENEURONS',
  tagline: 'Advanced Cognitive Excellence',
  brandLine: 'Intelligence. Engineering. Security. Delivery.',
  description:
    'ACENEURONS helps organizations turn data into intelligence, modernize technology platforms, strengthen digital security and access specialized engineering talent to build and deliver with confidence.',
  // Public address including any base path, without a trailing slash.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aceneurons.com').replace(/\/$/, ''),
  phoneDisplay: '+91 96016 49628',
  phoneHref: 'tel:+919601649628',
  email: 'info@aceneurons.com',
  emailHref: 'mailto:info@aceneurons.com',
  careersEmail: 'careers@aceneurons.com',
  careersEmailHref: 'mailto:careers@aceneurons.com',
  // Careers form endpoint (FormSubmit). Swap the address for the random alias FormSubmit sends after activation.
  careersFormAction: 'https://formsubmit.co/careers@aceneurons.com',
  headquarters: 'Ahmedabad, India',
  regions: 'the USA, the Middle East and India',
  linkedin: '', // TODO: add the LinkedIn page URL
  // Legal details used on the Contact, Privacy Policy and Terms pages.
  legalName: 'ACENEURONS Technologies',
  address: 'B-402 Devshrusti 1, Simandhar Derasar Road, Nr Parameshwar Mahadev Temple, Bodakdev, Ahmedabad - 380015',
  addressParts: {
    streetAddress: 'B-402 Devshrusti 1, Simandhar Derasar Road, Nr Parameshwar Mahadev Temple, Bodakdev',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '380015',
    addressCountry: 'IN',
  },
  hours: '9:30 AM – 6:30 PM IST',
  jurisdictionCity: '[Ahmedabad]',
  grievanceOfficer: '[Name of Grievance Officer]',
  grievanceEmail: 'info@aceneurons.com',
  grievanceEmailHref: 'mailto:info@aceneurons.com',
  legalUpdated: '18 December 2026',
  responseTime: 'two business days',
};

export const cta = { label: 'Consult an Expert', href: '/contact' };

// Main menu, in the order the client sketched (20 Dec): Home, What We Do, Who We Are,
// Industries, Insights, Careers. Items with `groups` open a dropdown.
export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'What We Do',
    href: '/capabilities',
    match: ['/capabilities', '/solutions'],
    groups: [
      {
        label: 'Core Capabilities',
        href: '/capabilities',
        items: [
          { label: 'Data Analytics & AI', href: '/capabilities/data-analytics-ai' },
          { label: 'Cloud Engineering & Modernization', href: '/capabilities/cloud-engineering-modernization' },
          { label: 'Cybersecurity', href: '/capabilities/cybersecurity' },
          { label: 'Engineering Talent', href: '/capabilities/engineering-talent' },
        ],
      },
      {
        label: 'Solutions',
        href: '/solutions',
        items: [
          { label: 'Data Modernization', href: '/solutions/#data-modernization' },
          { label: 'AI & Generative AI', href: '/solutions/#ai-genai' },
          { label: 'Cloud Modernization', href: '/solutions/#cloud-modernization' },
          { label: 'Cybersecurity Solutions', href: '/solutions/#cybersecurity' },
          { label: 'Engineering Enablement', href: '/solutions/#engineering-enablement' },
        ],
      },
    ],
  },
  {
    label: 'Who We Are',
    href: '/about',
    match: ['/about'],
    groups: [
      {
        items: [
          { label: 'About ACENEURONS', href: '/about' },
          { label: 'Vision & Mission', href: '/about/#vision' },
          { label: 'Our Approach & Values', href: '/about/#values' },
          { label: 'Where We Operate', href: '/about/#location' },
          { label: 'Why Work With Us', href: '/about/#why' },
        ],
      },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
];

// About > Trust. Drafted by the web team (not in the brief).
export const trustPoints = [
  { title: 'Proven practitioners', icon: 'award', text: 'Engineers with more than two decades of hands-on delivery across data, analytics, AI, cloud and security.' },
  { title: 'Confidentiality first', icon: 'lock', text: 'We work under NDAs, with least-privilege access to client systems and data, and treat security as part of the design.' },
  { title: 'Transparent delivery', icon: 'eye', text: 'Clear scope, milestones and measurable outcomes, with regular progress reporting and no surprises.' },
  // Hidden until the client confirms partner status and certifications:
  // { title: 'Certified expertise', text: '[Partner status and certifications to be confirmed, e.g. Microsoft, AWS, Databricks, Snowflake.]' },
];

export const footerNav = [
  { label: 'What We Do', href: '/capabilities' },
  { label: 'Who We Are', href: '/about' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms' },
];

// Home > Who we are (client copy, 21 Dec). `highlight` is shown as a pull quote between the paragraphs.
export const whoWeAre = {
  heading: 'We turn complex technology challenges into meaningful business outcomes.',
  intro:
    'At ACENEURONS, we bring together technology expertise, engineering excellence and specialized talent to solve complex business and technology challenges. From engineering and securing solutions to modernizing technology environments and building the teams required to deliver them, we take ownership from strategy through execution.',
  highlight:
    "We don't just understand the technology. We understand the people, processes and business challenges behind it.",
  body:
    "Our strength lies in the depth of our practitioners and our ability to execute with speed, precision and accountability. We approach every engagement with a clear understanding of our clients' business objectives, operational realities and end-user expectations. Beyond addressing the challenges they identify, we look deeper to uncover underlying needs, anticipate potential gaps and deliver solutions that create lasting value.",
};

// About page content (client copy, 23 Dec). "whyWorkWithUs" descriptions are drafts to confirm.
export const about = {
  tagline: 'Intelligence. Engineering. Security. Delivery.',
  intro: [
    'ACENEURONS is a technology engineering and transformation company focused on helping organizations navigate an increasingly intelligent, cloud-driven and security-conscious digital landscape.',
    'We bring together expertise across data, artificial intelligence, cloud engineering, cybersecurity and modern software delivery to help organizations build technology that is ready for what comes next.',
  ],
  coreBelief: 'Technology creates the greatest value when intelligence and engineering work together.',
  vision: 'To engineer intelligent, secure and scalable technology that creates lasting business value.',
  mission: 'Help organizations transform complexity into technology advantage.',
  values: [
    { icon: 'user', title: 'Customer First', text: 'Start with the business problem, not the technology.' },
    { icon: 'gear', title: 'Engineering Excellence', text: 'Value sound architecture, clean engineering, automation and sustainable practices.' },
    { icon: 'book', title: 'Continuous Learning', text: 'Technology evolves continuously. So do we.' },
    { icon: 'target', title: 'Ownership', text: 'Take responsibility for outcomes, not just deliverables.' },
    { icon: 'shield', title: 'Integrity', text: 'Build relationships through transparency, accountability and trust.' },
    { icon: 'bulb', title: 'Practical Innovation', text: 'Innovation matters when it solves meaningful problems and creates measurable value.' },
  ],
  operateIntro: 'ACENEURONS is designed to work with organizations across geographies through distributed engineering and delivery models.',
  operate: [
    { icon: 'globe', label: 'Remote engineering' },
    { icon: 'process', label: 'Distributed delivery' },
    { icon: 'people', label: 'Dedicated engineering teams' },
    { icon: 'clip', label: 'Project-based engagements' },
    { icon: 'chat', label: 'Technology consulting' },
    { icon: 'star', label: 'Specialized technology expertise' },
  ],
  whyWorkWithUs: [
    { icon: 'code', title: 'Engineering-Led Thinking', text: 'Engineers shape every engagement, from the first conversation to delivery.' },
    { icon: 'link', title: 'Cross-Disciplinary Expertise', text: 'Data, AI, cloud and security specialists working as one team.' },
    { icon: 'trend', title: 'Outcome-Oriented Delivery', text: 'Success is measured by business results, not effort or deliverables.' },
    { icon: 'refresh', title: 'Flexible Engagement Models', text: 'Projects, dedicated teams or specialists, shaped around how you work.' },
    { icon: 'rocket', title: 'Built for the Next Technology Cycle', text: 'Architectures ready for AI, scale and whatever comes next.' },
  ],
};

export const principles = [
  { icon: 'engineering', title: 'Engineering-led', text: 'Architects and engineers who design, build and run what they recommend.' },
  { icon: 'secure', title: 'Secure by design', text: 'Security embedded across architecture, engineering and delivery.' },
  { icon: 'practical', title: 'Practical', text: 'Technology decisions anchored to measurable business outcomes.' },
  { icon: 'scalable', title: 'Scalable', text: 'Delivery models that scale from a single specialist to enterprise-wide transformation.' },
];

// The four practices. Each has an overview row and its own detail page.
export const practices = [
  {
    slug: 'data-analytics-ai',
    icon: 'server',
    number: '01',
    title: 'Data Analytics & AI',
    promise: 'Turn data into intelligence.',
    tags: ['ETL/ELT', 'Data Platforms', 'Data Modernization', 'Governance & Quality', 'Analytics & BI', 'AI/ML', 'GenAI'],
    flow: 'DATA → INTELLIGENCE → INSIGHTS → ACTION',
    headline: 'From fragmented data to decisions you can act on.',
    intro:
      'We design and engineer the data foundations, analytics and AI capabilities that let organizations decide faster and with greater confidence.',
    whatWeDo: [
      { title: 'Data engineering (ETL/ELT)', icon: 'process', text: 'Ingestion, transformation and orchestration pipelines with built-in quality checks, monitoring and recovery.' },
      { title: 'Modern data platforms', icon: 'server', text: 'Enterprise information management, data warehouse and data lake architecture, modern lakehouse platforms, legacy modernization, and performance and cost optimization.' },
      { title: 'Governance and quality', icon: 'clip', text: 'Cataloging, lineage, access control, stewardship and compliance alignment.' },
      { title: 'Analytics and BI', icon: 'trend', text: 'Semantic models, dashboards and self-service analytics on Power BI, Tableau, MicroStrategy and Looker that business teams trust.' },
      { title: 'AI/ML and GenAI', icon: 'chip', text: 'Use-case selection, model development and deployment, retrieval-augmented generation, evaluation, guardrails, governance and orchestration for AI that is safe to run in production.' },
    ],
    outcomes:
      'A single trusted view of key data, faster and more reliable reporting, AI that reaches production and stays governed, and platform costs that are visible and controlled.',
    technologies:
      'Databricks, Snowflake, Microsoft Fabric, Azure Data Factory, Synapse, Power BI, Tableau, MicroStrategy, Looker, Azure AI and OpenAI technologies, among others.',
    splitIntro: 'From pipelines to production AI, we engineer each layer so data stays trusted from source to decision.',
    ctaLabel: 'Talk to a data and AI engineer',
  },
  {
    slug: 'cloud-engineering-modernization',
    icon: 'cloud',
    number: '02',
    title: 'Cloud Engineering & Modernization',
    promise: 'Build, modernize and scale technology platforms.',
    tags: ['Cloud Architecture', 'Migration', 'Application Modernization', 'DevOps', 'CI/CD', 'IaC', 'Kubernetes', 'Cloud Optimization'],
    headline: 'Build, modernize and scale on a platform designed to last.',
    intro: 'We help organizations move beyond lift-and-shift to architectures that are resilient, secure and efficient to operate.',
    whatWeDo: [
      { title: 'Cloud architecture', icon: 'cloud', text: 'Landing zones, networking, identity and governance foundations.' },
      { title: 'Migration', icon: 'rocket', text: 'Assessment, sequencing and execution with minimal business disruption.' },
      { title: 'Application modernization', icon: 'refresh', text: 'Containerization, service decomposition and managed services adoption.' },
      { title: 'DevOps and CI/CD', icon: 'gear', text: 'Automated build, test and release pipelines with Infrastructure as Code.' },
      { title: 'Kubernetes and platform engineering', icon: 'process', text: 'Standardized, self-service platforms for engineering teams.' },
      { title: 'Cloud optimization', icon: 'gauge', text: 'Cost visibility, rightsizing and reliability practices.' },
    ],
    technologies: 'Azure, AWS, GCP, GitHub, Azure DevOps, Kubernetes, Terraform.',
    splitIntro: 'We design, migrate and run cloud platforms that stay reliable, secure and cost-efficient as you grow.',
    ctaLabel: 'Talk to a cloud engineer',
  },
  {
    slug: 'cybersecurity',
    icon: 'shield',
    number: '03',
    title: 'Cybersecurity',
    promise: 'Secure what you build and what you depend on.',
    tags: ['Cloud Security', 'Application Security', 'Security Engineering', 'IAM', 'Vulnerability Management', 'Compliance & Risk', 'DevSecOps'],
    headline: 'Secure what you build and what you depend on.',
    intro: 'We treat security as an engineering discipline: designed in, automated and continuously measured.',
    whatWeDo: [
      { title: 'Cloud security', icon: 'cloud', text: 'Posture management, configuration standards and monitoring.' },
      { title: 'Application security', icon: 'code', text: 'Secure design reviews, code and dependency scanning, testing in the pipeline.' },
      { title: 'Security engineering', icon: 'gear', text: 'Controls, tooling and automation that reduce manual effort.' },
      { title: 'Identity and access management', icon: 'lock', text: 'Authentication, authorization and privileged access design.' },
      { title: 'Vulnerability management', icon: 'search', text: 'Discovery, prioritization and remediation workflows.' },
      { title: 'DevSecOps', icon: 'shield', text: 'Security gates and feedback built into delivery.' },
    ],
    splitIntro: 'Security built into how you design, build and run systems, not added at the end.',
    ctaLabel: 'Talk to a security engineer',
  },
  {
    slug: 'engineering-talent',
    icon: 'people',
    number: '04',
    title: 'Engineering Talent',
    promise: 'Bring the right technical expertise into your delivery teams.',
    tags: ['Contract Talent', 'Dedicated Engineers', 'Contract-to-Hire', 'Direct Hire'],
    headline: 'The right expertise, inside your delivery team.',
    intro: 'Specialized engineers across Data, AI, Cloud, DevOps, Cybersecurity and QA, engaged in the model that fits your project.',
    whatWeDoTitle: 'Engagement models',
    whatWeDo: [
      { title: 'Contract Talent', icon: 'clock', text: 'Specialists for defined periods or projects.', bestFor: 'Short-term projects and peaks in demand' },
      { title: 'Dedicated Engineers', icon: 'people', text: 'Engineers aligned to your team and roadmap over the long term.', bestFor: 'Long-running product and platform work' },
      { title: 'Contract-to-Hire', icon: 'link', text: 'Evaluate fit on the job before converting to permanent.', bestFor: 'Roles where fit matters before you commit' },
      { title: 'Direct Hire', icon: 'adduser', text: 'Permanent placement for critical roles.', bestFor: 'Critical, permanent positions' },
    ],
    // Split layout: heading, intro and the request button stay beside the models list.
    splitIntro: 'Pick the model that fits your project. Tell us the role and timeline, and we will propose the right fit.',
    roles: ['Data Engineers', 'AI/ML Engineers', 'Cloud Engineers', 'DevOps and SRE', 'Security Engineers', 'QA and Automation', 'Software Engineers', 'Technology Architects'],
    rolesTitle: 'Specialists we place.',
    ctaLabel: 'Request talent',
  },
];

// Solutions: problem-led view that combines practices.
// Data Modernization is from the brief; the other four are drafts for client approval.
export const solutions = [
  {
    id: 'data-modernization',
    title: 'Data Modernization',
    line: 'From Fragmented Data to an Intelligent Data Foundation.',
    covers: ['Data Platform Modernization', 'Data Warehouse Modernization', 'Real-Time Data Integration', 'Lakehouse Architecture', 'Platform Specialization: Databricks, Snowflake, Microsoft Fabric', 'Data Governance', 'Analytics Modernization', 'Cloud Data Migration'],
    situation: 'Data lives in disconnected systems, reports disagree, and AI initiatives stall on data quality.',
    approach: 'Assess the current estate, design the target platform and pipelines, migrate in phases, and establish governance and BI on top.',
    practices: ['Data Analytics & AI', 'Cloud Engineering & Modernization', 'Cybersecurity'],
    deliverables: 'Target architecture, ETL/ELT pipelines, governed data model, BI layer, runbooks.',
  },
  {
    id: 'ai-genai',
    title: 'AI & Generative AI',
    line: 'Move from AI Experimentation to Enterprise Value.',
    covers: ['AI Strategy & Advisory', 'Generative AI Solutions', 'Enterprise AI Applications', 'AI Assistants & Copilots', 'Retrieval-Augmented Generation', 'Machine Learning', 'AI Engineering', 'End-to-End Orchestration & Guardrails', 'AI Governance & Responsible AI'],
    situation: 'AI pilots show promise but never reach production, or reach it without the data, controls and monitoring to trust them.',
    approach: 'Select use cases by business value, prepare the data they depend on, build and evaluate models, and put guardrails, governance and monitoring in place before scaling.',
    practices: ['Data Analytics & AI', 'Cybersecurity', 'Cloud Engineering & Modernization'],
    deliverables: 'Use-case roadmap, data readiness plan, production models or RAG applications, evaluation and guardrails, operating model.',
  },
  {
    id: 'cloud-modernization',
    title: 'Cloud Modernization',
    line: 'Modern Architecture for a Digital-First Enterprise.',
    covers: ['Application Modernization', 'Cloud Migration', 'Cloud-Native Engineering', 'Containerization', 'Platform Engineering', 'DevOps', 'Infrastructure Automation', 'Cloud Optimization'],
    situation: 'Workloads moved to the cloud but costs, outages and release friction stayed the same.',
    approach: 'Assess the portfolio, design landing zones and target architectures, modernize applications in waves, and automate delivery with CI/CD and Infrastructure as Code.',
    practices: ['Cloud Engineering & Modernization', 'Cybersecurity'],
    deliverables: 'Modernization roadmap, landing zone, containerized services, CI/CD pipelines, cost and reliability baseline.',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Solutions',
    line: 'Security Designed into the Technology Lifecycle.',
    covers: ['Cloud Security', 'Application Security', 'Identity & Access', 'DevSecOps', 'Security Architecture', 'Risk & Compliance', 'Vulnerability Management'],
    situation: 'Security is checked at the end of delivery, findings pile up, and it is hard to show where risk is going.',
    approach: 'Map controls to how you build and run systems, automate checks in the pipeline, tighten identity and cloud posture, and track measurable risk reduction.',
    practices: ['Cybersecurity', 'Cloud Engineering & Modernization'],
    deliverables: 'Security architecture review, DevSecOps gates, IAM design, vulnerability management workflow, risk dashboard.',
  },
  {
    id: 'engineering-enablement',
    title: 'Engineering Enablement',
    line: 'Build Better. Release Faster. Operate Smarter.',
    covers: ['Engineering Transformation', 'DevOps Enablement', 'CI/CD', 'Automation', 'Quality Engineering', 'Developer Productivity', 'Delivery Governance'],
    situation: 'Delivery is slowed by manual releases, inconsistent practices and gaps in specialist skills.',
    approach: 'Standardize engineering practices and tooling, build self-service platforms, and add specialized engineers where the team needs them.',
    practices: ['Cloud Engineering & Modernization', 'Engineering Talent'],
    deliverables: 'Engineering standards, platform and tooling, delivery metrics, embedded specialist engineers.',
  },
];

// Industries page and home "Domains" (client copy, 23 Dec). Focus areas are shown as tags.
export const industries = [
  { id: 'banking-financial-services', icon: 'bank', name: 'Banking & Financial Services', focus: ['Data & AI', 'Cloud Modernization', 'Cybersecurity', 'Engineering', 'Application Development'] },
  { id: 'insurance', icon: 'umbrella', name: 'Insurance', focus: ['Analytics', 'AI', 'Cloud', 'Data Modernization'] },
  { id: 'retail-consumer', icon: 'cart', name: 'Retail & Consumer', focus: ['Data & AI', 'Cloud', 'Digital Engineering', 'Analytics'] },
  { id: 'healthcare-life-sciences', icon: 'heart', name: 'Healthcare & Life Sciences', focus: ['Data Platforms', 'AI', 'Cloud', 'Cybersecurity', 'Application Development'] },
  { id: 'telecom', icon: 'tower', name: 'Telecom', focus: ['Cloud', 'Data & AI', 'Automation', 'Cybersecurity'] },
  { id: 'travel-aviation', icon: 'plane', name: 'Travel & Aviation', focus: ['Cloud Engineering', 'Data & AI: loyalty and campaign analytics', 'Cybersecurity', 'Digital Engineering'] },
  { id: 'technology-software', icon: 'code', name: 'Technology & Software', focus: ['AI', 'Cloud', 'DevOps', 'Engineering Enablement'] },
  { id: 'energy', icon: 'bolt', name: 'Energy', focus: ['Data Engineering & BI', 'Data Quality & Integration', 'Cloud', 'Application Modernization'] },
];

export const industriesIntro = {
  title: 'Technology That Understands Your Business Context.',
  lead: 'Technology transformation looks different across industries. ACENEURONS combines technology expertise with domain-aware delivery to address unique data, security, operational and regulatory requirements.',
  beyond: 'Our capabilities can be applied across industries where organizations need to modernize technology, unlock data, adopt AI and build secure digital foundations.',
  cta: 'Discuss Your Industry Challenge',
};

export const engagementModels = ['Contract Talent', 'Dedicated Engineers', 'Contract-to-Hire', 'Direct Hire'];

export const talentRoles = [
  'Data Engineers',
  'AI/ML Engineers',
  'Cloud Engineers',
  'DevOps and SRE Engineers',
  'Security Engineers',
  'QA and Automation Engineers',
  'Software Engineers',
  'Technology Architects',
];

export const howWeWork = [
  { title: 'Assess', text: 'Understand the business problem, current state and constraints.' },
  { title: 'Architect', text: 'Define the target design, roadmap and engagement model.' },
  { title: 'Build', text: 'Engineer, secure and test with embedded quality and security practices.' },
  { title: 'Operate and evolve', text: 'Run, optimize and extend with measured outcomes.' },
];

// Home > Technology ecosystem (client list, 21 Dec). Product names only, no logos until partnerships
// are confirmed. Each group has an icon and one or more labelled sub-groups.
export const ecosystemIntro = {
  heading: 'Technology that powers transformation.',
  sub: 'Platforms we engineer on.',
};
export const ecosystem = [
  {
    group: 'Cloud Engineering',
    icon: 'cloud',
    sets: [{ label: 'Platforms', items: ['Azure', 'AWS', 'GCP', 'Kubernetes (AKS, EKS, GKE)', 'Terraform'] }],
  },
  {
    group: 'Data',
    icon: 'data',
    sets: [
      { label: 'Platforms & processing', items: ['Microsoft Fabric', 'Databricks', 'Snowflake', 'Power BI', 'Tableau', 'Apache Spark', 'Kafka', 'Event Hubs', 'Airflow', 'dbt'] },
      { label: 'Governance & quality', items: ['Microsoft Purview', 'Unity Catalog', 'Great Expectations', 'Soda', 'OpenLineage'] },
    ],
  },
  {
    group: 'AI',
    icon: 'ai',
    sets: [
      { label: 'Models & platforms', items: ['Azure OpenAI', 'Azure AI Foundry', 'Amazon Bedrock', 'Vertex AI', 'Databricks Mosaic AI', 'Snowflake Cortex'] },
      { label: 'Frameworks', items: ['LangChain', 'LlamaIndex', 'Semantic Kernel'] },
      { label: 'Patterns', items: ['Vector search', 'RAG & agent orchestration', 'Content-safety guardrails'] },
    ],
  },
  {
    group: 'Cybersecurity',
    icon: 'shield',
    sets: [
      { label: 'Focus areas', items: ['Cloud Security', 'IAM', 'DevSecOps', 'Application Security'] },
      { label: 'Tools', items: ['Microsoft Defender for Cloud', 'Microsoft Sentinel', 'HashiCorp Vault', 'SonarQube', 'Trivy'] },
    ],
  },
  {
    group: 'DevOps, FinOps & Observability',
    icon: 'ops',
    sets: [
      { label: 'CI/CD & GitOps', items: ['GitHub Actions', 'Azure DevOps', 'GitLab CI', 'ArgoCD'] },
      { label: 'Observability', items: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Datadog'] },
      { label: 'FinOps', items: ['Azure Cost Management'] },
    ],
  },
];

export const insights = [
  {
    tag: 'Data & AI',
    icon: 'server',
    title: 'Modernizing a data platform without stopping the business',
    summary: 'Reports and decisions cannot pause while the platform underneath them changes. We move in phases, running old and new side by side until the numbers match.',
    points: ['Start with the reports people already trust', 'Migrate domain by domain, not all at once', 'Reconcile old and new before switching off'],
  },
  {
    tag: 'Cloud',
    icon: 'cloud',
    title: 'Migration is not modernization: what to change on the way to the cloud',
    summary: 'Lifting servers into the cloud often moves the same costs and outages to a new bill. Real gains come from changing how applications are built, released and run.',
    points: ['Decide per workload: rehost, refactor or retire', 'Automate releases and infrastructure as code', 'Build cost and reliability in from day one'],
  },
  {
    tag: 'Cybersecurity',
    icon: 'shield',
    title: 'Treating security as an engineering discipline',
    summary: 'Security checked at the end of a project arrives too late and costs too much. Built into everyday engineering, it becomes routine, automatic and measurable.',
    points: ['Security checks in every pipeline', 'Identity and access designed, not patched', 'Track risk the way you track delivery'],
  },
];

// Case study: the brief says to show one only when approved, or a clearly labeled
// "Representative engagement". Set to an object to show it on the home page.
export const caseStudy = null;
// Example:
// export const caseStudy = {
//   label: 'Representative engagement',
//   title: '...',
//   problem: '...', approach: '...', technology: '...', outcome: '...',
// };

export const areasOfInterest = [
  'Data Analytics & AI',
  'Cloud Engineering & Modernization',
  'Cybersecurity',
  'Engineering Talent',
  'Others',
];
