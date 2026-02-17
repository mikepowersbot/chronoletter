import Link from "next/link";
import { Clock, Mail, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Retro texture overlays */}
      <div className="scanlines" />
      <div className="pixel-grain" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="text-primary">Chrono</span>
            <span className="text-secondary">Letter</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-tight"
             style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Messages from your past, delivered to your future.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            ChronoLetter preserves your memories, hopes, and wisdom by delivering them at a precise future moment. Set conditions, schedule delivery, and turn anticipation into connection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="btn-bevel bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 h-auto font-ibm-plex-sans">
              <Link href="/brand-guidelines">Start your time capsule</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="btn-bevel border-primary text-primary hover:bg-primary/5 text-lg px-8 py-6 h-auto font-ibm-plex-sans">
              <Link href="/brand-guidelines">Learn how it works</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-secondary to-transparent max-w-4xl mx-auto opacity-50" />

      {/* Features Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16"
              style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Why{" "}
            <span className="text-accent">Chrono</span>
            <span className="text-primary">Letter</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1: Conditional Delivery */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Conditional Delivery
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Set rules like "only deliver if I haven't run a marathon." Your message becomes a personal milestone checkpoint.
              </p>
            </div>

            {/* Feature 2: Time Capsule Security */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Secure & Private
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                End-to-end encryption ensures only intended recipients can open your capsule. Your memories stay yours.
              </p>
            </div>

            {/* Feature 3: Scheduled Delivery */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Precise Timing
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Choose exact delivery dates down to the minute. Decades of anticipation, delivered perfectly on time.
              </p>
            </div>

            {/* Feature 4: Digital Letters */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Digital Letters
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Write rich text, attach photos, and add your personal touch. Your words delivered exactly as you wrote them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16"
              style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Letters to the{" "}
            <span className="text-secondary">Future</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg">
              <p className="text-lg italic text-muted-foreground mb-6">
                "I sent a letter to myself on my wedding day, to be delivered on our 10th anniversary. Opening it reminded us of the exact moment we said 'I do.'"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-bold text-primary">S</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Sarah M.</p>
                  <p className="text-sm text-muted-foreground">Married 10 years</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border shadow-lg">
              <p className="text-lg italic text-muted-foreground mb-6">
                "I set a condition to only receive my letter if I didn't run a marathon by 30. Turns out I did—and reading my 20-year-old self's doubts made me prouder than any medal."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="font-bold text-secondary">J</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">James K.</p>
                  <p className="text-sm text-muted-foreground">Marathon finisher</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Start Your Time Capsule
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-primary-foreground/90 leading-relaxed">
            Your future self is waiting to hear from you. Write your first ChronoLetter today—free to start, free to dream.
          </p>
          <Button asChild size="lg" className="btn-bevel bg-secondary hover:bg-secondary/90 text-secondary-foreground text-xl px-12 py-8 h-auto font-space-grotesk">
            <Link href="/brand-guidelines">Start your time capsule</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 lg:px-24 bg-foreground text-background">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              <span className="text-primary">Chrono</span>
              <span className="text-secondary">Letter</span>
            </h3>
            <p className="text-background/80 text-sm">
              Messages from your past, delivered to your future.
            </p>
          </div>
          <div className="flex gap-8 text-sm">
            <Link href="/brand-guidelines" className="hover:text-secondary transition-colors">
              Brand Guidelines
            </Link>
            <a href="#" className="hover:text-secondary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-background/20 text-center text-sm text-background/60">
          <p>&copy; {new Date().getFullYear()} ChronoLetter. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
