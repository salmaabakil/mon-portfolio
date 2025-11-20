import { Card } from "@/components/ui/card";
import { Shield, Network, FileCheck, Code } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Shield,
      title: "Audit & Blue Team",
      skills: [
        "OWASP Top 10",
        "Pentest (base)",
        "Vulnérabilité & Remédiation",
        "IDS/IPS",
        "SIEM (OSSIM, ELK)",
        "Suricata",
        "Réponse aux incidents"
      ]
    },
    {
      icon: Network,
      title: "Réseaux & Systèmes",
      skills: [
        "FortiGate/NGFW",
        "Cisco",
        "Linux",
        "Windows Server/AD",
        "VPN (IPSec)",
        "Supervision réseau"
      ]
    },
    {
      icon: FileCheck,
      title: "Gouvernance & Risques",
      skills: [
        "ISO 27001",
        "ISO 27005",
        "EBIOS RM",
        "CNDP (Loi 09-08)",
        "Gestion des risques",
        "SMSI"
      ]
    },
    {
      icon: Code,
      title: "Développement & Outils",
      skills: [
        "Python",
        "Bash",
        "Java",
        "C/C++",
        "PHP",
        "SQL",
        "Docker",
        "Git/GitHub"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Compétences Techniques
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1.5 rounded-md bg-muted text-foreground/80 text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
