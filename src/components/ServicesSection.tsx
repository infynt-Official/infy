import { Megaphone, Share2, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies including PPC, content marketing, and email campaigns to drive conversions and brand awareness.",
    features: ["PPC Advertising", "Content Strategy", "Email Marketing", "Analytics & Reporting"],
    color: "digital" as const,
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Build a strong social presence across platforms with engaging content, community management, and targeted advertising campaigns.",
    features: ["Content Creation", "Community Management", "Paid Social Ads", "Influencer Marketing"],
    color: "digital" as const,
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Improve your search rankings with technical SEO, keyword optimization, and link building strategies that deliver long-term results.",
    features: ["Technical SEO", "On-Page Optimization", "Link Building", "Local SEO"],
    color: "digital" as const,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1.5 rounded-full bg-digital-light text-digital text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Solutions That Drive Growth
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer comprehensive digital solutions tailored to your business needs, 
            helping you achieve sustainable growth in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 shadow-elegant hover:shadow-glow transition-all duration-300 border border-border hover:border-primary/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl gradient-${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant="ghost"
                className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
