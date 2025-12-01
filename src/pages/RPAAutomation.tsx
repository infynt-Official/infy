import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Settings,
  Award,
  Clock,
  TrendingUp,
  Shield,
  CheckCircle2,
  ArrowRight,
  Bot,
  Workflow,
  LineChart,
  Layers,
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "24/7 Operations",
    description: "Automated processes run around the clock without human intervention.",
  },
  {
    icon: TrendingUp,
    title: "Boost Efficiency",
    description: "Reduce manual tasks by up to 80% and eliminate human errors.",
  },
  {
    icon: Shield,
    title: "Enhanced Security",
    description: "Secure data handling with full audit trails and compliance.",
  },
  {
    icon: Layers,
    title: "Easy Integration",
    description: "Seamlessly integrate with your existing systems and software.",
  },
];

const features = [
  {
    icon: Bot,
    title: "Intelligent Bots",
    description:
      "Deploy smart bots that learn and adapt to your business processes, handling repetitive tasks with precision.",
  },
  {
    icon: Workflow,
    title: "Custom Workflows",
    description:
      "Design and implement custom automation workflows tailored to your specific business requirements.",
  },
  {
    icon: LineChart,
    title: "Analytics Dashboard",
    description:
      "Monitor performance, track savings, and optimize processes with real-time analytics and reporting.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We analyze your processes to identify automation opportunities.",
  },
  {
    step: "02",
    title: "Design",
    description: "Our team designs custom automation solutions for your needs.",
  },
  {
    step: "03",
    title: "Develop",
    description: "We build and test robust automation bots and workflows.",
  },
  {
    step: "04",
    title: "Deploy",
    description: "Seamless deployment with monitoring and continuous support.",
  },
];

export default function RPAAutomation() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--rpa)/0.1)_0%,_transparent_60%)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rpa-light text-rpa text-sm font-medium mb-6">
              <Settings className="w-4 h-4" />
              RPA Automation as a Service
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Automate Your Business{" "}
              <span className="text-rpa">Processes</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Transform your operations with our enterprise-grade Robotic Process Automation 
              solutions. Reduce costs, eliminate errors, and scale your business efficiently.
            </p>

            {/* White Label Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-card border border-border shadow-elegant mb-10">
              <Award className="w-6 h-6 text-rpa" />
              <span className="text-lg font-semibold text-foreground">
                White Labelling Available
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-rpa hover:bg-rpa/90 text-primary-foreground group" asChild>
                <a href="#contact">
                  Request a Demo
                  <Zap className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#features">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose RPA Automation?
            </h2>
            <p className="text-lg text-muted-foreground">
              Unlock the full potential of your business with intelligent automation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="bg-card rounded-2xl p-6 text-center shadow-elegant border border-border hover:border-rpa/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl gradient-rpa flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block px-3 py-1.5 rounded-full bg-rpa-light text-rpa text-sm font-medium mb-4">
                Core Features
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Powerful Automation Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Our RPA platform provides everything you need to automate complex business 
                processes and achieve operational excellence.
              </p>

              <div className="space-y-6">
                {features.map((feature) => (
                  <div key={feature.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-rpa-light flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-rpa" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="bg-gradient-to-br from-rpa-light to-secondary rounded-3xl p-8 lg:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-rpa/10 rounded-full blur-3xl" />
                <div className="relative space-y-6">
                  {/* Automation Stats */}
                  <div className="bg-card rounded-xl p-6 shadow-elegant">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-muted-foreground">Tasks Automated</span>
                      <span className="text-2xl font-bold text-rpa">2,450</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-4/5 gradient-rpa rounded-full" />
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-6 shadow-elegant">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-muted-foreground">Time Saved</span>
                      <span className="text-2xl font-bold text-rpa">480h</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-3/4 gradient-rpa rounded-full" />
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-6 shadow-elegant">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-muted-foreground">Error Reduction</span>
                      <span className="text-2xl font-bold text-rpa">99.9%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[99%] gradient-rpa rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Implementation Process
            </h2>
            <p className="text-lg text-muted-foreground">
              A proven methodology to deliver successful automation projects.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, index) => (
              <div
                key={item.step}
                className="relative bg-card rounded-2xl p-6 shadow-elegant border border-border"
              >
                <span className="text-5xl font-bold text-rpa/10 absolute top-4 right-4">
                  {item.step}
                </span>
                <div className="relative">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* White Label Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-rpa/10 to-digital/10 rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--rpa)/0.05)_0%,_transparent_70%)]" />
            <div className="relative">
              <Award className="w-16 h-16 text-rpa mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                White Label Solutions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Offer RPA automation services under your own brand. We provide the technology, 
                you own the customer relationship. Perfect for agencies and resellers.
              </p>
              <ul className="flex flex-wrap justify-center gap-4 mb-10">
                {["Your Brand, Our Tech", "Full Customization", "Dedicated Support", "Scalable Infrastructure"].map((item) => (
                  <li key={item} className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                    <CheckCircle2 className="w-4 h-4 text-rpa" />
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-rpa hover:bg-rpa/90 text-primary-foreground" asChild>
                <a href="#contact">Partner With Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
