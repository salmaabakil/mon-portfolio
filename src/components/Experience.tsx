import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Stagiaire en Audit de Sécurité",
      company: "Commune d'Agadir",
      location: "Agadir, Maroc",
      period: "Juillet – Août 2025",
      description: [
        "Réalisation d'un audit complet (web & mobile) selon OWASP Top 10",
        "+10 vulnérabilités identifiées et corrigées, avec rapport détaillé et plan de remédiation",
        "Mise en place d'un suivi de correction : 95% des failles critiques résolues en 3 semaines"
      ],
      tags: ["OWASP", "Audit", "Pentest", "Remédiation"]
    },
    {
      title: "Stagiaire en Infrastructure Réseau",
      company: "Union IT Services",
      location: "Casablanca, Maroc",
      period: "Juillet 2024",
      description: [
        "Conception et configuration d'une infrastructure réseau sécurisée FortiGate NGFW",
        "Déploiement de supervision réseau et de contrôles d'accès segmentés"
      ],
      tags: ["FortiGate", "NGFW", "Réseau", "Sécurité"]
    },
    {
      title: "Stagiaire en Développement Web",
      company: "Vala",
      location: "Agadir, Maroc",
      period: "Avril – Juin 2023",
      description: [
        "Développement d'un site RH en Laravel/HTML/CSS pour automatiser la gestion interne",
        "Réduction du temps de traitement des demandes internes de 40%"
      ],
      tags: ["Laravel", "PHP", "Développement"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Expériences Professionnelles
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(0,255,255,0.15)]"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-primary font-medium mb-2">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/80">
                      <span className="text-secondary mt-1.5">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, i) => (
                    <Badge 
                      key={i} 
                      variant="outline"
                      className="border-primary/30 text-primary hover:bg-primary/10"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
