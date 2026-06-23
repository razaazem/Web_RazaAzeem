import { Job, SkillCategory, Certification, ThreatAlert, PurdueNode, Project } from './types';

export const PERSONAL_INFO = {
  name: "Raza Azeem",
  title: "ICS/OT & SOC Cybersecurity Analyst",
  subTitle: "Cybersecurity Engineer",
  email: "raza_azeem@outlook.com",
  phone: "+974-717-23675 (Qatar) | +92-307-7735900 (PK)",
  location: "Al Wakrah, Qatar",
  linkedin: "https://linkedin.com/in/razaazeem",
  summary: "Cybersecurity Analyst with specialized expertise in Operational Technology (OT) and Industrial Control Systems (ICS), complemented by a strong foundation in IT service engineering. Proficient in SOC operations, threat detection, and incident response across converged IT/OT networks. Hands-on experience with SCADA/ICS monitoring, vulnerability assessments, and enterprise security platforms including Darktrace, Nozomi Networks, Splunk, CrowdStrike Falcon, and Trellix. Certified across multiple cybersecurity domains with a proven record of strengthening cyber resilience in mission-critical industrial environments."
};

export const JOBS: Job[] = [
  {
    id: "job-1",
    role: "ICS Cybersecurity Technician",
    company: "Qatar Chemical Company (QCC)",
    location: "Al Wakrah, Qatar",
    period: "2025 – Present",
    bullets: [
      "Proactively monitored SCADA and ICS environments using Nozomi Networks and Darktrace to detect anomalies, conduct real-time threat hunting, and ensure operational continuity.",
      "Integrated and managed Trellix ePO platform to deliver centralized endpoint security visibility and control across the OT network.",
      "Implemented Trellix Data Loss Prevention (DLP) solutions to enforce data protection policies and safeguard sensitive industrial data.",
      "Administered Hirschmann industrial switches to enforce secure network segmentation, reducing attack surface and enhancing network resilience.",
      "Executed timely application of Microsoft security patches and maintained up-to-date antivirus signatures across Windows-based ICS systems.",
      "Performed rigorous security assessments and compliance audits against relevant ICS/OT industry standards and regulatory frameworks.",
      "Managed server backup operations via NAS storage solutions, ensuring data integrity, availability, and disaster recovery readiness.",
      "Conducted system hardening and preventive/corrective maintenance activities to strengthen the security posture of critical infrastructure.",
      "Collaborated with cross-functional project teams to provide expert troubleshooting, incident response support, and continuous improvement of OT cybersecurity controls."
    ],
    skillsUsed: ["Nozomi Networks", "Darktrace", "SCADA Monitoring", "Trellix ePO", "Trellix DLP", "Hirschmann Switches", "Network Segmentation", "IEC 62443"]
  },
  {
    id: "job-2",
    role: "SOC Analyst",
    company: "CareCloud",
    location: "Islamabad, Pakistan",
    period: "2024 – 2025",
    bullets: [
      "Monitored and triaged security alerts using CrowdStrike Falcon EDR and SolarWinds SEM across enterprise infrastructure.",
      "Conducted deep-dive threat investigations leveraging CrowdStrike Falcon's threat graph and behavioral analytics capabilities.",
      "Collaborated with Incident Response and IT teams to contain, remediate, and document security threats.",
      "Deployed Teramind for user behavior monitoring and insider threat detection across endpoints.",
      "Produced threat intelligence briefs and security reports to support blue-team operations and management decision-making.",
      "Led organization-wide KnowBe4 security awareness training campaigns to reduce phishing susceptibility."
    ],
    skillsUsed: ["CrowdStrike Falcon", "SolarWinds SEM", "Wazuh", "Teramind", "Threat Triage", "KnowBe4"]
  },
  {
    id: "job-3",
    role: "IT Service Engineer & MWP Engineer",
    company: "Pakistan Tobacco Company / HRSPL",
    location: "Pakistan",
    period: "2022 – 2024",
    bullets: [
      "Served as primary IT Service Engineer supporting critical enterprise infrastructure and manufacturing workspace systems.",
      "Provided multi-site technical support covering endpoint security, hardware, software, and IT/OT converged domains.",
      "Managed and resolved high-impact security incidents via ServiceNow, utilizing CyberArk for privileged access management (PAM) and secure remote support.",
      "Monitored IT/OT equipment performance, firewall rules, and system logs to audit security posture and ensure continuous operations.",
      "Collaborated with internal SIEM and Security Operations teams to investigate anomalous logs, analyze potentially compromised systems, and document remediation findings."
    ],
    skillsUsed: ["ServiceNow", "CyberArk PAM", "SIEM Investigation", "IT/OT Audits", "Troubleshooting", "System Hardening"]
  },
  {
    id: "job-4",
    role: "Cyber Security Analyst",
    company: "SenseLearner",
    location: "Pakistan",
    period: "2021 – 2022",
    bullets: [
      "Conducted security monitoring, analysis, and network defense activities in a dedicated SOC environment.",
      "Performed automated and manual vulnerability scans on client web portals and server endpoints, identifying critical CVEs and misconfigurations.",
      "Assisted senior specialists in performing network traffic inspections, mapping open ports, and configuring host-based defense software.",
      "Maintained incident records and drafted weekly security posture reports to client executives."
    ],
    skillsUsed: ["Vulnerability Assessment", "Nmap", "Wireshark", "Network Defense", "Security Reporting"]
  },
  {
    id: "job-5",
    role: "Cyber Security & Ethical Hacking Intern",
    company: "Cyber Forensic and Security Solution",
    location: "Pakistan",
    period: "2021",
    bullets: [
      "Gained hands-on experience in ethical hacking procedures, penetration testing methods, and digital forensic investigations.",
      "Conducted standard penetration tests against test environments to demonstrate common attack vectors such as SQLi, XSS, and privilege escalation.",
      "Analyzed forensic disk images and network packet captures to locate digital artifacts and reconstruct incident timelines.",
      "Participated in mock triage drills and documented security playbooks for common threat alerts."
    ],
    skillsUsed: ["Ethical Hacking", "Metasploit", "Digital Forensics", "Wireshark", "Penetration Testing"]
  },
  {
    id: "job-6",
    role: "IT Help Desk Support & Intern",
    company: "Pakistan Tobacco Company",
    location: "Pakistan",
    period: "2019 – 2021",
    bullets: [
      "Managed first and second-line user issues regarding workstation health, access control permissions, and secure connectivity.",
      "Installed and configured enterprise operating systems, custom software, and active endpoint protection agents.",
      "Maintained network printer servers, active directory accounts, local area network equipment, and system recovery points.",
      "Ensured maximum system availability and completed support tickets in strict compliance with operational SLA targets."
    ],
    skillsUsed: ["Active Directory", "Windows Server", "IT Support", "SLA Compliance", "Backup & Restore"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ot-ics",
    title: "OT/ICS Security",
    iconName: "Cpu",
    skills: [
      { name: "Nozomi Networks", level: 5, description: "Industrial cyber security monitoring, asset discovery, and anomaly detection in SCADA environments." },
      { name: "Darktrace OT", level: 5, description: "Self-learning AI for detection of active, subtle insider threats and anomalous behaviors on industrial control systems." },
      { name: "SCADA Monitoring", level: 5, description: "Real-time visibility, telemetry tracking, and threat hunting across high-consequence process networks." },
      { name: "Network Segmentation", level: 5, description: "Designing secure zoning configurations according to the Purdue Model for industrial automation control." },
      { name: "Hirschmann Switches", level: 4, description: "Configuring and maintaining robust, temperature-hardened industrial switches for secure packet routing." },
      { name: "DeltaV (Emerson)", level: 4, description: "Engineering cybersecurity controls and patching for Emerson DeltaV distributed control systems." }
    ]
  },
  {
    id: "siem-mon",
    title: "SIEM & Monitoring",
    iconName: "Activity",
    skills: [
      { name: "Splunk Enterprise Security", level: 5, description: "Writing SPL queries, building security dashboards, and triaging complex, multi-stage attacks." },
      { name: "SolarWinds SEM", level: 4, description: "Aggregating log events, executing immediate security alerts, and tracking compliance across servers." },
      { name: "Wazuh EDR/XDR", level: 4, description: "Host security monitoring, file integrity assessment, and active threat response on endpoints." },
      { name: "Teramind", level: 4, description: "User behavior analytics, tracking anomalous database access, and mitigating critical insider risks." }
    ]
  },
  {
    id: "endpoint-sec",
    title: "Endpoint & Access",
    iconName: "Shield",
    skills: [
      { name: "CrowdStrike Falcon", level: 5, description: "Deploying lightweight agents, executing real-time threat graphs, and investigating behavioral anomalies." },
      { name: "Trellix ePO", level: 5, description: "Centralized configuration management, policy updates, and antivirus updates across distributed air-gapped endpoints." },
      { name: "Trellix DLP", level: 4, description: "Preventing data exfiltration by restricting unauthorized network transmissions and physical USB access." },
      { name: "CyberArk PAM", level: 4, description: "Enforcing privileged access management, credentials rotation, and recording high-risk administrator sessions." }
    ]
  },
  {
    id: "vuln-pen",
    title: "Vuln & Pen Testing",
    iconName: "Zap",
    skills: [
      { name: "Nessus Professional", level: 4, description: "Configuring vulnerability audits, credentialed OS scans, and reporting compliance issues." },
      { name: "Metasploit", level: 4, description: "Executing safe exploits to validate high-severity security vulnerabilities during audit engagements." },
      { name: "Wireshark", level: 5, description: "Deep packet analysis of Modbus, DNP3, and industrial Ethernet protocols to isolate anomalous packet patterns." },
      { name: "Nmap & Nikto", level: 4, description: "Reconnaissance scans, web server misconfiguration detection, and active port fingerprinting." }
    ]
  },
  {
    id: "frameworks",
    title: "Frameworks & GRC",
    iconName: "FileText",
    skills: [
      { name: "IEC 62443", level: 5, description: "Security guidelines for Industrial Automation and Control Systems (IACS) lifecycle and design." },
      { name: "NIST CSF", level: 5, description: "National Institute of Standards framework for Identify, Protect, Detect, Respond, and Recover stages." },
      { name: "ISO 27001", level: 4, description: "Information Security Management System standards for enterprise compliance and policy design." },
      { name: "NERC CIP", level: 4, description: "Critical Infrastructure Protection standards protecting bulk power systems across North America." }
    ]
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Systems",
    iconName: "Server",
    skills: [
      { name: "VMware ESXi", level: 4, description: "Hypervisor administration, deploying secure virtual machines, and managing isolated test networks." },
      { name: "Red Hat Enterprise Linux", level: 4, description: "System hardening, systemd management, user privilege controls, and secure shell configuration." },
      { name: "Windows Server", level: 5, description: "Active Directory controls, Group Policy Object (GPO) configuration, security patch management, and backup configurations." },
      { name: "NAS Storage & Backups", level: 4, description: "Managing Veritas, Acronis, and storage replication to guarantee disaster recovery readiness." }
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    name: "CCNA (Cisco Certified Network Associate)",
    issuer: "Cisco",
    year: "Active",
    badgeColor: "border-blue-500 text-blue-400 bg-blue-950/25"
  },
  {
    id: "cert-2",
    name: "Practical Ethical Hacking (PEH)",
    issuer: "TCM Security",
    year: "Active",
    badgeColor: "border-purple-500 text-purple-400 bg-purple-950/25"
  },
  {
    id: "cert-3",
    name: "OOSE OT Security Expert",
    issuer: "OPSWAT",
    year: "Active",
    badgeColor: "border-emerald-500 text-emerald-400 bg-emerald-950/25"
  },
  {
    id: "cert-4",
    name: "Fortinet Certified Associate - Cybersecurity",
    issuer: "Fortinet",
    year: "Active",
    badgeColor: "border-orange-500 text-orange-400 bg-orange-950/25"
  },
  {
    id: "cert-5",
    name: "Certified in Cybersecurity (CC)",
    issuer: "(ISC)²",
    year: "Active",
    badgeColor: "border-teal-500 text-teal-400 bg-teal-950/25"
  },
  {
    id: "cert-6",
    name: "Cybersecurity Analyst Professional",
    issuer: "IBM",
    year: "Active",
    badgeColor: "border-sky-500 text-sky-400 bg-sky-950/25"
  },
  {
    id: "cert-7",
    name: "Security Operations & Defense Analyst (eLearning)",
    issuer: "Splunk",
    year: "Active",
    badgeColor: "border-pink-500 text-pink-400 bg-pink-950/25"
  },
  {
    id: "cert-8",
    name: "Cybersecurity Fundamentals Associate",
    issuer: "OPSWAT Academy",
    year: "Active",
    badgeColor: "border-green-500 text-green-400 bg-green-950/25"
  },
  {
    id: "cert-9",
    name: "Fundamentals of Red Hat Enterprise Linux",
    issuer: "Red Hat",
    year: "Active",
    badgeColor: "border-red-500 text-red-400 bg-red-950/25"
  },
  {
    id: "cert-10",
    name: "DeltaV Cybersecurity Specialist",
    issuer: "Emerson",
    year: "Planned (2026)",
    badgeColor: "border-yellow-500 text-yellow-400 bg-yellow-950/25"
  }
];

export const EDUCATION = [
  {
    degree: "MS Information Security",
    institution: "Bahria University, Pakistan",
    period: "2021 – 2023",
    specialization: "Information Security Management · Digital Forensics · Penetration Testing · Cloud Computing Security"
  },
  {
    degree: "BS Computer Science",
    institution: "Abbottabad University of Science & Technology (AUST)",
    period: "2015 – 2019",
    specialization: "Database Management · Network Communication · Management Information Systems"
  },
  {
    degree: "FSC Pre Engineering",
    institution: "Government Post Graduate College Abbottabad",
    period: "2013 – 2015",
    specialization: "Mathematics · Physics · Chemistry · Pre-Engineering Foundation"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Destructor (Forensic File Shredder)",
    description: "A secure data sanitization utility designed to overwrite file sectors with multiple passes, preventing physical and software-based forensic recovery.",
    detailedDescription: "Designed and implemented a low-level forensic data sanitization utility. Built to address requirements of DoD 5220.22-M (3-pass) and Gutmann (35-pass) overwriting schemes, the tool directly writes random bytes and custom masks over target sectors. It implements multi-threaded queueing for efficient large-scale storage wiping, features standard log reporting, and runs fully sandboxed to guarantee file-shred integrity without system leakages.",
    technologies: ["Python", "DoD 5220.22-M", "System APIs", "Forensic Wiping", "File System Security"],
    category: "Defensive Cyber Utility",
    githubUrl: "https://github.com/razaazem/Portfolio"
  },
  {
    id: "proj-2",
    title: "Interactive ICS & SOC Cybersecurity Hub",
    description: "The modern, high-tech cybersecurity portfolio showcasing industrial controls security and security operations telemetry.",
    detailedDescription: "An interactive full-stack presentation portal designed for modern browsers. Features an active ICS Purdue Model network topology layout, simulated anomaly injection triggers, and a live threat triage console with actionable playbooks. Developed to showcase professional certifications, missions, and standard operating protocols in severe OT/IT networks.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    category: "Full-Stack Security Visualization",
    githubUrl: "https://github.com/razaazem/Portfolio"
  }
];

// Seed alerts for SOC simulator
export const SEED_ALERTS: ThreatAlert[] = [
  {
    id: "ALT-8042",
    title: "Unauthorized Modbus Protocol Command Write",
    source: "Nozomi Networks Sensor [Level 2 Core Switch]",
    category: "OT/ICS",
    severity: "CRITICAL",
    timestamp: "10 seconds ago",
    description: "An unauthorized workstation attempted to send Modbus function code 15 (Write Multiple Coils) to PLC-04 (Water Condenser Cooling System) outside of scheduled maintenance windows.",
    rawPayload: `{\n  "timestamp": "2026-06-23T11:27:12Z",\n  "event_id": "nozomi-evt-93104",\n  "sensor": "OT_ZONE_EAST_01",\n  "source_ip": "10.142.34.89",\n  "dest_ip": "10.142.50.4",\n  "protocol": "MODBUS_TCP",\n  "function_code": 15,\n  "payload": "0x002c00040101",\n  "anomaly_score": 98.4\n}`,
    playbook: [
      "Verify source IP 10.142.34.89 in Active Directory logs.",
      "Check network segmentation status of industrial VLAN 50.",
      "Execute Hirshmann Switch rule to isolate port 14.",
      "Dispatch localized SCADA diagnostic logs for safety verification."
    ],
    status: "OPEN"
  },
  {
    id: "ALT-7120",
    title: "LSASS Process Memory Dumping Detected",
    source: "CrowdStrike Falcon Agent [Workstation-102]",
    category: "Endpoint",
    severity: "HIGH",
    timestamp: "2 mins ago",
    description: "A process 'mimikatz.exe' was executed with LocalSystem privileges on a corporate subnet terminal, initiating read commands targeting Local Security Authority Subsystem Service memory spaces.",
    rawPayload: `{\n  "timestamp": "2026-06-23T11:25:05Z",\n  "agent_id": "cs-falcon-883a-441",\n  "hostname": "WKS-ENG-102",\n  "user": "r_azeem_admin",\n  "process_tree": "cmd.exe -> mimikatz.exe",\n  "command_line": "mimikatz.exe lsadump::sam sekurlsa::logonpasswords exit",\n  "action_taken": "Blocked process execution"\n}`,
    playbook: [
      "Isolate host WKS-ENG-102 from the network immediately via CrowdStrike console.",
      "Trigger enterprise credentials lock for r_azeem_admin.",
      "Inspect Active Directory for concurrent logon indicators.",
      "Perform thorough host system malware scan via Trellix ePO."
    ],
    status: "OPEN"
  },
  {
    id: "ALT-5412",
    title: "Suspicious Large Data Transfer to External IP",
    source: "SolarWinds SEM / FireEye gateway",
    category: "Network",
    severity: "MEDIUM",
    timestamp: "12 mins ago",
    description: "Abnormal outbound volume of encrypted HTTPS traffic detected originating from Server-DMZ-02 to IP address 185.220.101.4 (Known Tor Exit Node).",
    rawPayload: `{\n  "timestamp": "2026-06-23T11:15:30Z",\n  "log_source": "DMZ_GATEWAY_FW",\n  "source": "192.168.12.14",\n  "destination": "185.220.101.4",\n  "port": 443,\n  "bytes_sent": 849310452,\n  "duration_seconds": 320,\n  "threat_category": "Data Exfiltration / Tor Network"\n}`,
    playbook: [
      "Block outbound connections to destination IP 185.220.101.4 on border firewall.",
      "Review IIS logs on Server-DMZ-02 to trace file access events.",
      "Inspect server processes for unauthorized active web shells."
    ],
    status: "OPEN"
  }
];

export const INITIAL_PURDUE_NODES: PurdueNode[] = [
  { id: "p-1", name: "Plant Control Room HMI", level: 3, description: "SCADA Visualization terminal running Emerson DeltaV", type: "hmi", status: "monitoring", ipAddress: "10.142.10.12" },
  { id: "p-2", name: "Level 3 FireEye Gateway", level: 3, description: "IT/OT DMZ boundaries enforcing access controls", type: "firewall", status: "secure", ipAddress: "10.142.10.1" },
  { id: "p-3", name: "Nozomi Threat Sensor", level: 2, description: "Passive threat detection and deep packet analysis sensor", type: "server", status: "monitoring", ipAddress: "10.142.20.15" },
  { id: "p-4", name: "Hirschmann Switch RS-01", level: 2, description: "Industrial switch grouping PLC networks", type: "switch", status: "secure", ipAddress: "10.142.20.2" },
  { id: "p-5", name: "Condenser Coolant PLC-04", level: 1, description: "Programmable Logic Controller managing pump telemetry", type: "plc", status: "secure", ipAddress: "10.142.50.4" },
  { id: "p-6", name: "Safety Instrument System", level: 0, description: "Emergency trip system monitoring safety limits", type: "plc", status: "secure", ipAddress: "10.142.60.2" }
];
