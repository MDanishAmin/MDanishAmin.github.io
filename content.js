const site = {
  name: "Muhammad Danish Amin",
  brand: "Danish Amin",
  availability: "Open to DevOps & Cloud opportunities",
  roles: ["DevOps & Cloud Engineer", "Linux Administrator", "IT Support Specialist", "E-Commerce Specialist"],
  intro: "I build deployment pipelines and automate AWS infrastructure. My background is in IT operations, where I’ve spent 5+ years supporting users and keeping an online store running.",
  email: "sadanishs@gmail.com",
  github: "https://github.com/MDanishAmin",
  linkedin: "https://www.linkedin.com/in/muhammaddanishamin/",
  contact: "Based in Riyadh, Saudi Arabia. Open to local and remote roles in DevOps, cloud operations and Linux administration.",
  stats: [
    ["5+ years", "IT & operations"],
    ["99.9%", "Transaction success"],
    ["40%", "Site speed improvement"],
    ["150", "Validated lab tasks"],
  ],

  projects: [
    {
      slug: "aws-cicd",
      icon: "aws",
      title: "From GitHub to Amazon EKS",
      summary: "I moved a six-stage deployment pipeline from GitHub-hosted runners to a self-hosted runner on EC2.",
      stack: "GitHub Actions · Terraform · SonarQube",
      detail: "I ran compilation, security checks and tests before building the application and analyzing it with SonarQube. I used job dependencies to keep later steps from running after a failure. The workflow pushed a Docker image to a registry and deployed it to an EKS cluster I provisioned with Terraform.",
      link: "",
    },
    {
      slug: "kubernetes",
      icon: "kubernetes",
      title: "Self-managed Kubernetes",
      summary: "I deployed a board game application with GitLab CI/CD using three EC2 instances.",
      stack: "Kubernetes · GitLab CI/CD · containerd",
      detail: "One instance ran the GitLab runner. I configured the other two as a Kubernetes control plane and worker. The pipeline installed tools, tested and scanned the app, built it, pushed its image and deployed it. I checked the application in a browser through the worker.",
      link: "",
    },
    {
      slug: "nginx",
      icon: "nginx",
      title: "Load balancing with Nginx",
      summary: "I tested two Node.js backends with 200 requests at a concurrency of 20. All 200 requests succeeded.",
      stack: "Nginx · Node.js · Cloudflare Tunnel",
      detail: "I configured an upstream pool on ports 3001 and 3002. The test recorded 59.47 requests per second. In a separate setup, I connected a frontend to a Node.js backend through a reverse proxy and published it through a Cloudflare Tunnel.",
      link: "",
    },
    {
      slug: "vault",
      icon: "vault",
      title: "Secrets for Jenkins pipelines",
      summary: "I connected Jenkins to HashiCorp Vault on EC2 so pipeline jobs could retrieve credentials using AppRole.",
      stack: "Vault · Jenkins · Ubuntu · TLS",
      detail: "I installed Vault on Ubuntu 22.04, pointed a custom domain at the instance and configured HTTPS using Certbot and Let’s Encrypt. I stored credentials in Vault and configured AppRole authentication for Jenkins.",
      link: "",
    },
    {
      slug: "jenkins",
      icon: "docker",
      title: "Jenkins build environments",
      summary: "I created a custom Docker image with Java 17 and Maven for Jenkins build agents.",
      stack: "Docker · Maven · Jenkins · GitHub",
      detail: "I assigned builds to agents using a Jenkins label. In related labs, I used GitHub webhooks to trigger multibranch builds and set permissions for administrators, developers and viewers through LDAP groups and matrix authorization.",
      link: "",
    },
  ],

  // Labs — category, task count, examples
  labs: [
    ["Linux administration",20,"Configured users, SSH, SELinux and cron. Troubleshot MariaDB and connected Nginx to PHP-FPM over a Unix socket."],
    ["Git workflows",14,"Resolved merge conflicts, rebased branches, reverted changes and set up hooks."],
    ["Docker",13,"Built images, fixed Dockerfiles and deployed applications with Docker Compose and custom networks."],
    ["Kubernetes",20,"Performed rolling updates and rollbacks, repaired volume mounts and troubleshot broken deployments."],
    ["Jenkins",14,"Configured agents, permissions, scheduled backups and conditional multistage builds."],
    ["Ansible",12,"Managed inventories, services, ACLs and configuration files with playbooks and Jinja2 templates."],
    ["Terraform",7,"Provisioned a VPC, private EC2 instance, security groups, IAM policies and a CloudWatch alarm."],
    ["Cloud infrastructure on AWS",50,"Worked in lab-provided AWS accounts. Troubleshot EC2 connectivity, peered VPCs, restored RDS snapshots, configured Auto Scaling and deployed workloads with ECS, EKS and Lambda."],
  ],
  skills: [
    ["Cloud & automation","AWS · EC2 · VPC · IAM · S3 · EKS · CloudWatch · Terraform · Ansible"],
    ["Delivery","Git · GitHub Actions · GitLab CI/CD · Jenkins · Docker · Kubernetes"],
    ["Linux & networking","Ubuntu · RHEL family · SSH · SELinux · DNS · TCP/IP · Nginx · HAProxy"],
    ["Development & security","Python · FastAPI · Bash · YAML · Vault · LDAP · TLS"],
  ],
  // Experience — dates, role, employer and city, results
  jobs: [
    ["Apr 2021 – Present","IT & E-Commerce Specialist","Syrup · Riyadh","I manage a WooCommerce store with peak monthly sales above SAR 130,000. I resolved 100+ payment and checkout incidents while maintaining a 99.9% transaction success rate. Caching and image optimization improved site speed by 40% and reduced bounce rate by 18%."],
    ["Mar 2019 – Dec 2020","IT Administrator","Commissioner Office · Gujranwala","I handled 50+ support tickets each month, upgraded document recovery systems and trained new IT staff."],
    ["Jun – Aug 2018","IT Officer Trainee","Hotel One · Lahore","I supported workstations, networks and backups and installed wireless networks at remote offices."],
  ],
  // Credentials and issuing organizations
  credentials: [
    ["AWS Certified Cloud Practitioner","Amazon Web Services"],
    ["100 Days of DevOps","KodeKloud · Sep 28, 2026"],
    ["100 Days of Cloud (AWS)","KodeKloud · Sep 28, 2026"],
  ],
  education: "BS Computer Science · University of Management and Technology, Lahore · 2019",
  languages: "English (fluent) · Arabic (intermediate) · Urdu (native)",
};

module.exports = site;
