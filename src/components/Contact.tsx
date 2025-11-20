import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "salma.abakil2003@gmail.com",
      link: "mailto:salma.abakil2003@gmail.com"
    },
    {
      icon: Phone,
      label: "Téléphone",
      value: "+212 676238459",
      link: "tel:+212676238459"
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: "Mohammedia, Maroc",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/salma-abakil"
    },
    {
      icon: Github,
      label: "GitHub",
      link: "https://github.com/salmaabakil"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Me Contacter
          </h2>
          
          <p className="text-center text-muted-foreground mb-12">
            Disponible pour un stage PFE à partir de Février 2026
          </p>

          <Card className="p-8 bg-card border-border">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div>
                <h3 className="text-xl font-semibold mb-6 text-foreground">
                  Informations de Contact
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{item.label}</p>
                          <p className="font-medium text-foreground">{item.value}</p>
                        </div>
                      </div>
                    );

                    return item.link ? (
                      <a key={index} href={item.link} className="block">
                        {content}
                      </a>
                    ) : (
                      <div key={index}>{content}</div>
                    );
                  })}
                </div>
              </div>

              {/* Social & CTA */}
              <div>
                <h3 className="text-xl font-semibold mb-6 text-foreground">
                  Réseaux Sociaux
                </h3>
                <div className="space-y-3 mb-8">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {social.label}
                        </span>
                      </a>
                    );
                  })}
                </div>

                <div className="p-6 rounded-lg bg-primary/5 border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-3">
                    Recherche de Stage PFE
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Intéressée par des opportunités en Blue Team, SecOps, ou Conformité
                  </p>
                  <a 
                    href="mailto:salma.abakil2003@gmail.com"
                    className="inline-flex items-center justify-center gap-2 w-full h-10 px-4 py-2 rounded-md text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Envoyer un Email
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Salma Abakil. Portfolio conçu avec passion pour la cybersécurité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;