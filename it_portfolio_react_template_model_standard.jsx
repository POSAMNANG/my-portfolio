import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Server, Network, Shield, Terminal, ExternalLink, Phone, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

// ======= EDIT THIS PROFILE DATA =======
const PROFILE = {
  name: "Your Name",
  title: "IT Specialist · Network & Systems",
  location: "Phnom Penh, Cambodia",
  email: "you@example.com",
  phone: "+855 12 345 678",
  socials: {
    github: "https://github.com/yourname",
    linkedin: "https://www.linkedin.com/in/yourname",
  },
  summary:
    "Passionate IT professional specializing in secure network design, VoIP/PBX, and scalable Windows/Linux infrastructure. I love troubleshooting, building resilient systems, and documenting clean solutions.",
};

// ======= SKILLS (category → items with level 0–100) =======
const SKILLS = [
  {
    category: "Networking & Security",
    icon: <Network className="w-5 h-5" />,
    items: [
      { name: "Routing & Switching (Cisco)", level: 85 },
      { name: "Firewalls (OPNsense / pfSense / Forti)", level: 80 },
      { name: "VoIP / 3CX / Yeastar", level: 82 },
      { name: "VPN / IPSec / OpenVPN", level: 78 },
    ],
  },
  {
    category: "Systems & Servers",
    icon: <Server className="w-5 h-5" />,
    items: [
      { name: "Windows Server / AD / GPO", level: 84 },
      { name: "Linux (Ubuntu, Debian, CentOS)", level: 80 },
      { name: "Virtualization (VMware / Hyper-V)", level: 76 },
      { name: "Scripting (PowerShell / Bash)", level: 72 },
    ],
  },
  {
    category: "Cloud & Tools",
    icon: <Shield className="w-5 h-5" />,
    items: [
      { name: "AWS / Azure / Alibaba Cloud", level: 70 },
      { name: "Docker / Compose", level: 68 },
      { name: "Monitoring (Zabbix / Grafana)", level: 74 },
      { name: "CI/CD · Git · GitHub Actions", level: 65 },
    ],
  },
  {
    category: "Automation & Code",
    icon: <Terminal className="w-5 h-5" />,
    items: [
      { name: "Python", level: 60 },
      { name: "SQL", level: 58 },
      { name: "Ansible (basics)", level: 52 },
    ],
  },
];

// ======= PROJECTS =======
const PROJECTS = [
  {
    title: "3CX v20 Upgrade & Inbound Routing Overhaul",
    year: 2025,
    category: "VoIP / PBX",
    stack: ["3CX v20", "SBC", "SIP", "Firewall"],
    description:
      "Planned and executed upgrade to 3CX v20 (Update 7). Rebuilt inbound rules, call queues, and SBC tunnels; documented failover and added call recording retention policies.",
    impact: "Reduced missed calls by 28% and improved call setup time by ~300ms.",
    link: "#",
  },
  {
    title: "OPNsense Edge Firewall with Dual-WAN & IPSec",
    year: 2024,
    category: "Networking & Security",
    stack: ["OPNsense", "IPSec", "IDS/IPS", "HAProxy"],
    description:
      "Implemented dual-WAN failover, site-to-site IPSec, and reverse proxy with HAProxy for web services. Hardened rulesets and added GeoIP blocking.",
    impact: "Uptime improved to 99.98% with automated failover.",
    link: "#",
  },
  {
    title: "Windows Server 2022 AD + FSLogix for Hybrid Office",
    year: 2023,
    category: "Systems & Servers",
    stack: ["AD DS", "GPO", "FSLogix", "RDS"],
    description:
      "Built AD domain, hardened GPO baselines, deployed RDS with FSLogix profiles for consistent user sessions across thin clients.",
    impact: "Cut login times by 40% and reduced profile corruption incidents.",
    link: "#",
  },
  {
    title: "Zabbix + Grafana Monitoring Stack",
    year: 2023,
    category: "Monitoring & Observability",
    stack: ["Zabbix", "Grafana", "Docker"],
    description:
      "Containerized Zabbix server, agents, and Grafana dashboards. Alerting via Telegram and email with SLA-focused panels.",
    impact: "Mean time to detect (MTTD) dropped by 60%.",
    link: "#",
  },
];

// ======= EXPERIENCE =======
const EXPERIENCE = [
  {
    role: "IT System & Network Engineer",
    company: "Your Company",
    period: "2023 – Present",
    bullets: [
      "Manage firewalls, PBX, Windows/Linux servers, and cloud resources.",
      "Automate routine ops with Bash/PowerShell; maintain IaC repos.",
      "Lead incident response and root-cause analysis with clear postmortems.",
    ],
  },
  {
    role: "IT Support / Helpdesk",
    company: "Previous Company",
    period: "2021 – 2023",
    bullets: [
      "Resolved L1–L2 tickets, imaging, patching, and user onboarding.",
      "Documented SOPs and knowledge base for recurring issues.",
    ],
  },
];

const CERTS = [
  { name: "CompTIA Network+", year: 2023 },
  { name: "3CX Advanced Certified Engineer", year: 2024 },
  { name: "Microsoft Certified: Azure Fundamentals", year: 2022 },
];

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export default function Portfolio() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const filtered = useMemo(() => {
    let list = PROJECTS.filter(p => {
      const matchesCat = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchesQ = !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.join(" ").toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });

    if (sortBy === "Newest") list.sort((a, b) => b.year - a.year);
    if (sortBy === "Oldest") list.sort((a, b) => a.year - b.year);
    if (sortBy === "A–Z") list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [query, category, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{PROFILE.name}</h1>
            <p className="mt-2 text-lg md:text-xl text-slate-600">{PROFILE.title}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" /> {PROFILE.location}</span>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="w-4 h-4" /> {PROFILE.email}</a>
              <a href={PROFILE.socials.github} target="_blank" className="inline-flex items-center gap-1 hover:underline"><Github className="w-4 h-4" /> GitHub</a>
              <a href={PROFILE.socials.linkedin} target="_blank" className="inline-flex items-center gap-1 hover:underline"><Linkedin className="w-4 h-4" /> LinkedIn</a>
              <a href={`tel:${PROFILE.phone}`} className="inline-flex items-center gap-1 hover:underline"><Phone className="w-4 h-4" /> {PROFILE.phone}</a>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <p className="text-slate-700 leading-relaxed max-w-xl">{PROFILE.summary}</p>
                <div className="mt-4 flex gap-2">
                  <Button asChild><a href="#projects">View Projects</a></Button>
                  <Button variant="outline" asChild>
                    <a href="#contact">Contact Me</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold">Skills</h2>
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((group, i) => (
            <motion.div key={group.category} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card className="rounded-2xl shadow-sm h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span className="p-2 rounded-xl bg-slate-100">{group.icon}</span>
                    {group.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {group.items.map((s) => (
                    <div key={s.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span>{s.name}</span>
                        <span className="text-slate-500">{s.level}%</span>
                      </div>
                      <Progress value={s.level} className="h-2 mt-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-2xl md:text-3xl font-semibold">Projects</h2>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:flex-initial">
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, stack, description…" className="pr-10" />
              <Filter className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <Tabs value={category} onValueChange={setCategory}>
              <TabsList className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
                {CATEGORIES.map((c) => (
                  <TabsTrigger key={c} value={c} className="text-xs md:text-sm">{c}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm bg-white"
            >
              <option>Newest</option>
              <option>Oldest</option>
              <option>A–Z</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, idx) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (idx % 6) * 0.05 }}>
              <Card className="rounded-2xl shadow-sm h-full flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center justify-between gap-3">
                    <span>{p.title}</span>
                    <span className="text-xs font-normal text-slate-500">{p.year}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-slate-700 leading-relaxed">{p.description}</p>
                  <p className="mt-2 text-sm text-slate-500">Impact: {p.impact}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="secondary" className="rounded-full">{s}</Badge>
                    ))}
                  </div>
                  <div className="mt-4">
                    <Button size="sm" variant="outline" asChild>
                      <a href={p.link} target="_blank" className="inline-flex items-center gap-1">View <ExternalLink className="w-4 h-4" /></a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-slate-500 py-10">No projects match your search/filter.</div>
          )}
        </div>
      </section>

      {/* Experience & Certifications */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold">Experience</h2>
            <div className="mt-4 space-y-4">
              {EXPERIENCE.map((job, i) => (
                <Card key={job.role} className="rounded-2xl shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{job.role} · <span className="text-slate-500 font-normal">{job.company}</span></span>
                      <span className="text-xs text-slate-500">{job.period}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                      {job.bullets.map((b) => (<li key={b}>{b}</li>))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Certifications</h2>
            <div className="mt-4 space-y-3">
              {CERTS.map((c) => (
                <Card key={c.name} className="rounded-2xl shadow-sm">
                  <CardContent className="p-4 flex items-center justify-between">
                    <span className="text-sm">{c.name}</span>
                    <Badge variant="outline" className="rounded-full text-xs">{c.year}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-10">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold">Let’s work together</h2>
                <p className="mt-2 text-slate-600 max-w-2xl">Open to full-time roles, part-time remote support, and project-based work (VoIP, PBX, OPNsense, Windows/Linux, cloud migrations, monitoring). Send me a message and I’ll reply soon.</p>
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2"><Mail className="w-4 h-4"/> Email</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={PROFILE.socials.linkedin} target="_blank" className="inline-flex items-center gap-2"><Linkedin className="w-4 h-4"/> LinkedIn</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="max-w-6xl mx-auto px-4 pb-10 text-center text-xs text-slate-500">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</footer>
    </div>
  );
}
