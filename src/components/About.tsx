import { Shield, Target, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: "Blue Team & SecOps",
      description: "Spécialisée en détection de menaces, supervision SIEM/ELK et réponse aux incidents"
    },
    {
      icon: Target,
      title: "Audit & Conformité",
      description: "Expertise OWASP Top 10, ISO 27001/27005, et gestion des risques"
    },
    {
      icon: Award,
      title: "Certifications",
      description: "CNDP, Huawei HCIA-Security, Cisco CyberOps Associate"
    }
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            À Propos
          </h2>
          
          <div className="mb-12 text-center">
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Élève-ingénieure en <span className="text-primary font-semibold">Cybersécurité et Confiance Numérique</span> à l'ENSET Mohammedia, 
              avec une double appétence offensive et défensive. 
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Expériences en audit OWASP, supervision SIEM/ELK, IDS/IPS, et administration FortiGate. 
              Mon objectif : contribuer à la détection des menaces et à la mise en conformité au sein d'une équipe SecOps/Blue Team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 bg-muted/50 border-border hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] group"
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
