import { ArrowRight, Zap, Target, Settings, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="min-h-screen pt-20 lg:pt-0 gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="grid lg:grid-cols-2 min-h-screen">
          {/* Left Section - Digital Marketing */}
          <div
            id="digital-marketing"
            className="flex flex-col justify-center py-16 lg:py-24 lg:pr-12 lg:border-r border-border animate-slide-in-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-digital-light text-digital text-sm font-medium mb-6 w-fit">
              <Target className="w-4 h-4" />
              Digital Marketing
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Grow Your Brand{" "}
              <span className="text-digital">Digitally</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Transform your online presence with data-driven digital marketing strategies. 
              From SEO to social media, we help businesses reach their target audience 
              and achieve measurable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                className="group"
                asChild
              >
                <a href="#services">
                  Explore Services
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-foreground">6+</p>
                <p className="text-sm text-muted-foreground">Projects Done</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">1+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Section - RPA Automation */}
          <div
            className="flex flex-col justify-center py-16 lg:py-24 lg:pl-12 animate-slide-in-right"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rpa-light text-rpa text-sm font-medium mb-6 w-fit">
              <Settings className="w-4 h-4" />
              RPA Automation
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Automate Your{" "}
              <span className="text-rpa">Business</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-lg leading-relaxed">
              <strong className="text-foreground">RPA Automation as a Service</strong> — 
              Streamline operations, reduce costs, and boost efficiency with our 
              cutting-edge robotic process automation solutions.
            </p>
            
            {/* White Label Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border shadow-elegant mb-8 w-fit">
              <Award className="w-5 h-5 text-rpa" />
              <span className="text-sm font-semibold text-foreground">White Labelling Available</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="secondary"
                size="lg"
                className="group bg-rpa text-primary-foreground hover:bg-rpa/90"
                asChild
              >
                <Link to="/rpa-automation">
                  Learn More
                  <Zap className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Request Demo</a>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-12 pt-8 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rpa-light flex items-center justify-center">
                  <Zap className="w-5 h-5 text-rpa" />
                </div>
                <span className="text-sm font-medium text-foreground">24/7 Automation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rpa-light flex items-center justify-center">
                  <Settings className="w-5 h-5 text-rpa" />
                </div>
                <span className="text-sm font-medium text-foreground">Custom Workflows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
