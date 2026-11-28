export const projects = [
  {
    id: 'cloudopt', number: '01', title: 'CloudOPT AI', category: 'Cloud engineering', tier: 'Flagship', status: 'Ongoing', accent: 'cyan',
    subtitle: 'A hybrid ML and quantum optimization framework for AWS infrastructure.',
    description: 'Translates workload requirements into infrastructure recommendations through a structured prediction-to-optimization workflow. The system evaluates candidate configurations; it does not provision AWS resources.',
    stack: ['Python', 'Flask', 'scikit-learn', 'Random Forest', 'QAOA', 'Qiskit', 'SQLite'],
    flow: ['Workload input', 'Random Forest', 'Capacity estimate', 'Feasible options', 'QAOA', 'AWS recommendations'],
    details: ['Estimates CPU, memory, pod and node requirements with a multi-output model.', 'Evaluates feasible AWS options against cost, performance, scalability and availability objectives.', 'Presents recommendations, visualizations and infrastructure reports in a dashboard.'],
  },
  {
    id: 'scanner', number: '02', title: 'AWS Security Posture Scanner & Automated Remediation', category: 'DevOps & cloud operations', tier: 'Flagship', status: 'Implemented · local testing', accent: 'violet',
    subtitle: 'Finding-specific checks and remediation for common AWS misconfigurations.',
    description: 'A Boto3 scanner with seven security rules, monitoring integrations and remediation functions. Tested locally with Floci and dummy credentials, not deployed to a live production account.',
    stack: ['Python', 'Boto3', 'Floci', 'S3', 'IAM', 'CloudWatch', 'SNS', 'SQS'],
    flow: ['AWS resources', 'Boto3 scanner', '7 rule checks', 'Findings', 'CloudWatch', 'SNS / SQS', 'Remediation'],
    details: ['Detected public S3 bucket configuration and wildcard IAM permissions.', 'Connected logs, metric filters, alarms, SNS and SQS to the scan workflow.', 'In the documented drift test, three findings were recorded before remediation and zero after a secure rebuild. This is a test result, not a security guarantee.'],
  },
  {
    id: 'two-tier', number: '03', title: 'Secure Two-Tier AWS Infrastructure Using Terraform', category: 'Cloud engineering', tier: 'Flagship', status: 'Implemented', accent: 'blue',
    subtitle: 'A Terraform-provisioned VPC with public access and private application infrastructure.',
    description: 'Designed and provisioned separated public and private tiers, with controlled administration and outbound internet routing through a NAT Gateway.',
    stack: ['AWS', 'Terraform', 'VPC', 'EC2', 'IAM', 'Linux'],
    flow: ['Internet', 'Internet Gateway', 'Public subnet', 'Bastion host', 'Private subnet', 'App EC2'],
    details: ['Created a custom VPC with CIDR 10.0.0.0/16, public and private subnets, route tables and security groups.', 'Used a bastion-style administration path and IAM access controls.', 'The NAT Gateway supports outbound traffic from the private subnet; it is not an inbound path to the private instance.'],
  },
  {
    id: 'flask-deploy', number: '04', title: 'Secure Flask Application Deployment', category: 'Cloud engineering', tier: 'Cloud & deployment', status: 'Implemented configuration', accent: 'cyan',
    subtitle: 'Containerized Flask behind Gunicorn and Caddy across AWS network tiers.',
    description: 'A deployment setup separating public-facing proxy traffic from private application execution. Load balancing across multiple app nodes was explored, not claimed as a production-scale implementation.',
    stack: ['AWS', 'Docker', 'Flask', 'Gunicorn', 'Caddy', 'Linux'],
    flow: ['User', 'Caddy proxy', 'Private app server', 'Gunicorn', 'Flask'],
    details: ['Deployed the Flask application in Docker with Gunicorn as the application server.', 'Configured Caddy as the reverse proxy and private network communication to the application tier.', 'Explored load balancing across app nodes.'],
  },
  {
    id: 'careerai', number: '05', title: 'CareerAI', category: 'Application development', tier: 'Application', status: 'Implemented', accent: 'violet',
    subtitle: 'A career guidance platform with personalized recommendation flows.',
    description: 'A full-stack career guidance application with a responsive React frontend, Java APIs and PostgreSQL persistence. Recommendations are based on user-provided inputs.',
    stack: ['React.js', 'Java', 'PostgreSQL', 'REST APIs'],
    flow: ['User inputs', 'React frontend', 'Java REST API', 'Recommendation logic', 'PostgreSQL'],
    details: ['Developed a responsive application interface and backend API.', 'Designed personalized career recommendation flows from user inputs.', 'Uses PostgreSQL for persistent application data.'],
  },
  {
    id: 'docapp', number: '06', title: 'DocApp · Backend Operations', category: 'DevOps & cloud operations', tier: 'Cloud & deployment', status: 'Operations support', accent: 'blue',
    subtitle: 'Healthcare application deployment and backend operations.',
    description: 'Supported deployment and technical operations for a startup healthcare application, alongside market research and product coordination.',
    stack: ['Node.js', 'AWS EC2', 'S3', 'Nginx', 'PM2', 'Certbot'],
    flow: ['User request · HTTPS', 'Nginx proxy', 'Node.js backend', 'PM2 process'],
    details: ['Configured Nginx as a reverse proxy, HTTPS with Certbot and process management with PM2.', 'Troubleshot application and upstream issues and backed up application files to S3.', 'Maintained the repository while excluding environment files, credentials, keys, certificates and logs.'],
  },
  {
    id: 'decor', number: '07', title: 'Anti Gravity Decor Store', category: 'Application development', tier: 'Application', status: 'Implemented', accent: 'cyan',
    subtitle: 'A containerized Flask decor store with a persistent SQLite layer.',
    description: 'A Flask-based decor store using SQLAlchemy and SQLite, packaged in Docker with attention to non-root execution and database file permissions.',
    stack: ['Flask', 'SQLAlchemy', 'SQLite', 'Docker', 'Gunicorn'],
    flow: ['Storefront', 'Flask app', 'SQLAlchemy ORM', 'SQLite'],
    details: ['Created the Docker image decor-store:v1.', 'Worked on non-root container execution and resolved SQLite permission and database seeding issues.', 'No payment gateway or third-party ecommerce integration is represented.'],
  },
];

export const architectures = [
  { id: 'two-tier', label: 'Two-tier AWS', caption: 'Network boundaries · controlled administration', nodes: ['Internet', 'Internet Gateway', 'Public subnet', 'Bastion host', 'Private subnet', 'App EC2'], detail: 'Inbound requests reach public resources through the Internet Gateway. A bastion-style host supports administration of the private tier; the NAT Gateway provides outbound connectivity from private resources.' },
  { id: 'flask', label: 'Flask deployment', caption: 'Proxy · application server · private tier', nodes: ['User / HTTPS', 'Caddy', 'Private app host', 'Gunicorn', 'Flask'], detail: 'Caddy terminates and proxies web traffic toward a private application host. Gunicorn serves the Flask app inside the application tier.' },
  { id: 'security', label: 'Security scanner', caption: 'Evaluate · observe · remediate', nodes: ['AWS resources', 'Boto3 scanner', '7 security rules', 'Findings', 'CloudWatch', 'SNS / SQS', 'Remediation'], detail: 'Rule checks create findings that feed CloudWatch observability. Notifications route through SNS and SQS; specific remediation functions address supported findings.' },
  { id: 'cloudopt', label: 'CloudOPT AI', caption: 'Prediction to optimization', nodes: ['Workload', 'Random Forest', 'Capacity estimate', 'Feasible options', 'QAOA', 'Recommendations'], detail: 'The ML model estimates workload capacity needs. A QAOA optimization layer evaluates feasible infrastructure options and presents recommendations; it does not deploy them.' },
  { id: 'docapp', label: 'DocApp backend', caption: 'HTTPS · Nginx · Node.js', nodes: ['HTTPS request', 'Nginx proxy', 'Node.js API', 'API response'], detail: 'DocApp routes HTTPS requests through Nginx to a Node.js backend on AWS EC2. PM2 manages the process; application files are backed up to S3.' },
];

export const skillGroups = [
  { name: 'Languages', color: 'cyan', items: [['Py', 'Python'], ['Ja', 'Java'], ['C', 'C'], ['JS', 'JavaScript']] },
  { name: 'Application', color: 'violet', items: [['Re', 'React.js'], ['Fl', 'Flask'], ['No', 'Node.js'], ['API', 'REST APIs'], ['HT', 'HTML5'], ['CS', 'CSS3']] },
  { name: 'Databases', color: 'amber', items: [['Pg', 'PostgreSQL'], ['My', 'MySQL'], ['Sq', 'SQLite'], ['Cr', 'CockroachDB']] },
  { name: 'AWS & Cloud', color: 'blue', items: [['EC2', 'AWS EC2'], ['S3', 'AWS S3'], ['VPC', 'AWS VPC'], ['IAM', 'AWS IAM'], ['R53', 'Route 53'], ['NAT', 'NAT Gateway'], ['IGW', 'Internet Gateway'], ['CW', 'CloudWatch'], ['SNS', 'SNS'], ['SQS', 'SQS']] },
  { name: 'DevOps', color: 'green', items: [['Do', 'Docker'], ['DC', 'Docker Compose'], ['Tf', 'Terraform'], ['CI', 'GitLab CI/CD'], ['GH', 'GitHub Actions'], ['Lx', 'Linux'], ['Ng', 'Nginx'], ['Ca', 'Caddy'], ['PM', 'PM2'], ['CF', 'Certbot'], ['SSL', 'SSL / HTTPS']] },
  { name: 'Cloud monitoring & controls', color: 'pink', items: [['Bt', 'Boto3'], ['IP', 'IAM Policies'], ['S3', 'S3 Security'], ['CL', 'CloudWatch Logs'], ['MF', 'Metric Filters'], ['CA', 'CloudWatch Alarms'], ['AR', 'Automated Remediation']] },
  { name: 'AI & intelligent systems', color: 'violet', items: [['ML', 'Machine Learning'], ['RF', 'Random Forest'], ['QA', 'QAOA'], ['Qi', 'Qiskit']] },
  { name: 'Developer tools', color: 'cyan', items: [['Gt', 'Git'], ['GH', 'GitHub'], ['VS', 'VS Code'], ['Cu', 'Cursor'], ['Po', 'Postman']] },
];
