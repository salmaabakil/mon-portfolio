import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, Shield, Brain } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      icon: Server,
      title: "Sécurisation d'un serveur web Apache",
      description: "Déploiement d'IDS Suricata et WAF ModSecurity, centralisation des logs via ELK pour détection proactive des attaques.",
      tags: ["Suricata", "ModSecurity", "ELK", "IDS/IPS", "WAF"],
      color: "from-primary to-cyan-400"
    },
    {
      icon: Shield,
      title: "Gouvernance & Conformité ISO 27001",
      description: "Évaluation de la maturité sécurité, cartographie des risques (ISO 27005) et élaboration du SMSI : politiques, procédures, plan de traitement.",
      tags: ["ISO 27001", "ISO 27005", "SMSI", "Risques", "Gouvernance"],
      color: "from-secondary to-green-400"
    },
    {
      icon: Brain,
      title: "Détection de fraudes financières par IA",
      description: "Identification automatique de transactions frauduleuses par carte bancaire en optimisant plusieurs modèles ML.",
      tags: ["Machine Learning", "Python", "Détection", "IA"],
      color: "from-purple-400 to-pink-400"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Projets Académiques
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 bg-muted/50 border-border hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] group"
                >
                  <div className="mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} opacity-80 flex items-center justify-center group-hover:opacity-100 transition-opacity`}>
                      <Icon className="h-6 w-6 text-background" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <Badge 
                        key={i} 
                        variant="outline"
                        className="border-primary/20 text-primary/80 text-xs"
                      >
                        {tag}
                      </Badge>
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

export default Projects;
