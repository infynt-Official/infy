import { useState } from "react";
import { Mail, Instagram, Send, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <div>
            <span className="inline-block px-3 py-1.5 rounded-full bg-background/10 text-background/80 text-sm font-medium mb-4">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Let's Start a Conversation
            </h2>
            <p className="text-lg text-background/70 mb-10 leading-relaxed max-w-lg">
              Ready to transform your business? Whether you need digital marketing expertise 
              or RPA automation solutions, we're here to help you succeed.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-background" />
                </div>
              <div>
                  <p className="text-sm text-background/60">Email us at</p>
                  <a href="mailto:infynt2@gmail.com" className="text-background font-medium hover:text-background/80 transition-colors">
                    infynt2@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-background" />
                </div>
              <div>
                  <p className="text-sm text-background/60">Located in</p>
                  <p className="text-background font-medium">Coimbatore, Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-10">
              <a
                href="https://instagram.com/infynt_solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-background" />
              </a>
              <a
                href="mailto:infynt2@gmail.com"
                className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-background" />
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-background/5 rounded-2xl p-8 border border-background/10">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-background/80 mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/40 focus:border-background/40"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-background/80 mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/40 focus:border-background/40"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-background/80 mb-2">
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/40 focus:border-background/40 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-background text-foreground hover:bg-background/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-10 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Infynt Solutions Logo" className="w-8 h-8 object-contain invert" />
            <span className="font-semibold text-background">Infynt Solutions</span>
          </div>
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Infynt Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
