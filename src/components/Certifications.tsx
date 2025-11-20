import { Card } from "@/components/ui/card";
import { Award, CheckCircle } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      name: "CNDP – Protection des Données Personnelles",
      issuer: "Loi 09-08, Maroc",
      year: "2024"
    },
    {
      name: "Huawei HCIA-Security v4.0",
      issuer: "Huawei",
      year: "2024"
    },
    {
      name: "Cisco CyberOps Associate",
      issuer: "Cisco",
      year: "2024"
    }
  ];

  const languages = [
    { name: "Anglais", level: "Courant" },
    { name: "Français", level: "Courant" },
    { name: "Arabe", level: "Maternelle" },
    { name: "Tamazight", level: "Maternelle" }
  ];

  return (
    <section id="certifications" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Certifications & Langues
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-semibold text-foreground">Certifications</h3>
              </div>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <Card 
                    key={index}
                    className="p-4 bg-muted/50 border-border hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {cert.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.issuer} • {cert.year}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-semibold text-foreground">Langues</h3>
              </div>
              
              <div className="space-y-4">
                {languages.map((lang, index) => (
                  <Card 
                    key={index}
                    className="p-4 bg-muted/50 border-border hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        {lang.name}
                      </span>
                      <span className="text-sm text-primary">
                        {lang.level}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Engagement */}
              <Card className="mt-6 p-4 bg-primary/10 border-primary/30">
                <h4 className="font-semibold text-foreground mb-2">
                  Engagements
                </h4>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">▹</span>
                    <span>Participation à des CTFs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">▹</span>
                    <span>Membre du club N7SEC</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">▹</span>
                    <span>Organisation d'événements sécurité</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
