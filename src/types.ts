export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  skillsUsed: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 1 to 5
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  skills: SkillItem[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  badgeColor: string;
  credentialUrl?: string;
}

export interface ThreatAlert {
  id: string;
  title: string;
  source: string;
  category: 'OT/ICS' | 'SIEM' | 'Endpoint' | 'Network';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  description: string;
  rawPayload: string;
  playbook: string[];
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED';
}

export interface PurdueNode {
  id: string;
  name: string;
  level: number;
  description: string;
  type: 'plc' | 'scada' | 'hmi' | 'switch' | 'server' | 'firewall';
  status: 'secure' | 'compromised' | 'monitoring';
  ipAddress: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  technologies: string[];
  category: string;
  githubUrl?: string;
  demoUrl?: string;
}

