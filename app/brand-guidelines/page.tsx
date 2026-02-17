import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock, Mail, Shield, Zap, Wrench } from "lucide-react";

export const metadata = {
  title: "Brand Guidelines - ChronoLetter",
  description: "Complete brand identity, color palette, typography, and voice guidelines for ChronoLetter.",
};

const ColorSwatch = ({ hex, name, usage }: { hex: string; name: string; usage: string }) => (
  <div className="bg-card rounded-lg p-6 border border-border shadow-lg">
    <div className="w-full h-24 rounded-md mb-4 border border-border" style={{ backgroundColor: hex }} />
    <div className="space-y-2">
      <p className="font-mono text-sm text-muted-foreground">{hex}</p>
      <p className="font-semibold text-foreground">{name}</p>
      <p className="text-sm text-muted-foreground">{usage}</p>
    </div>
  </div>
);

export default function BrandGuidelinesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Retro texture overlays */}
      <div className="scanlines" />
      <div className="pixel-grain" />

      <div className="relative z-10 pt-24 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Back to home */}
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/">&larr; Back to home</Link>
          </Button>

          {/* Header */}
          <header className="mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              <span className="text-primary">Brand</span>{" "}
              <span className="text-accent">Guidelines</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              The complete identity system for ChronoLetter. Use these guidelines to maintain consistency across all touchpoints.
            </p>
          </header>

          {/* Brand Identity */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Brand Identity
            </h2>
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-2">Name</h3>
                <p className="text-2xl font-bold text-primary"
                   style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  ChronoLetter
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">One-Line Description</h3>
                <p className="text-lg text-muted-foreground italic">
                  Digital time capsules with conditional delivery.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Business Purpose</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A digital time capsule service that schedules personal messages for future delivery with optional conditional logic. Users can send messages to their future selves or others, setting conditions like "only deliver if I haven't achieved X by Y date."
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Tagline</h3>
                <p className="text-2xl font-bold text-secondary"
                   style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  &ldquo;Messages from your past, delivered to your future.&rdquo;
                </p>
              </div>
            </div>
          </section>

          {/* Color Palette */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Color Palette
            </h2>
            <p className="text-muted-foreground mb-8">
              Our color scheme evokes trust, nostalgia, and warmth. Use these hex codes consistently across all materials.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ColorSwatch
                hex="#1e3a5f"
                name="Primary"
                usage="Brand blue; main headings, key UI elements, primary buttons"
              />
              <ColorSwatch
                hex="#f4a261"
                name="Secondary"
                usage="Warm golden orange; highlights, secondary buttons, accents"
              />
              <ColorSwatch
                hex="#e76f51"
                name="Accent"
                usage="Burnt orange; urgent CTAs, highlights, emphasis"
              />
              <ColorSwatch
                hex="#fef9f3"
                name="Background"
                usage="Warm off-white; page background, card surfaces"
              />
              <ColorSwatch
                hex="#1a1a1a"
                name="Text Dark"
                usage="Primary text on light backgrounds"
              />
              <ColorSwatch
                hex="#ffffff"
                name="Text Light"
                usage="Text on dark backgrounds (primary buttons, footer)"
              />
            </div>
          </section>

          {/* Typography */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Typography
            </h2>
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Primary Font: Space Grotesk</h3>
                <p className="text-muted-foreground mb-4">
                  Used for all headings, hero text, navigation, and display elements. Provides a retro-futuristic, tech-forward feel.
                </p>
                <a
                  href="https://fonts.google.com/specimen/Space+Grotesk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  View on Google Fonts
                </a>
                <div className="mt-4 p-6 bg-muted rounded-lg">
                  <p className="text-4xl font-bold" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                    The quick brown fox
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Secondary Font: IBM Plex Sans</h3>
                <p className="text-muted-foreground mb-4">
                  Used for body copy, buttons, captions, form elements, and UI text. Clean, readable, professional.
                </p>
                <a
                  href="https://fonts.google.com/specimen/IBM+Plex+Sans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  View on Google Fonts
                </a>
                <div className="mt-4 p-6 bg-muted rounded-lg" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
                  <p className="text-lg">
                    The quick brown fox jumps over the lazy dog. This font ensures excellent readability across all screen sizes.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Type Scale</h3>
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Hero heading</span>
                    <span className="font-bold text-primary" style={{ fontSize: "4rem", fontFamily: "var(--font-space-grotesk)" }}>64px / 4rem</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">H1</span>
                    <span className="font-bold text-primary" style={{ fontSize: "3rem", fontFamily: "var(--font-space-grotesk)" }}>48px / 3rem</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">H2</span>
                    <span className="font-bold text-primary" style={{ fontSize: "2rem", fontFamily: "var(--font-space-grotesk)" }}>32px / 2rem</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Body</span>
                    <span className="font-bold text-primary" style={{ fontSize: "1.125rem", fontFamily: "var(--font-ibm-plex-sans)" }}>18px / 1.125rem</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Caption</span>
                    <span className="font-bold text-primary" style={{ fontSize: "0.875rem", fontFamily: "var(--font-ibm-plex-sans)" }}>14px / 0.875rem</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Buttons</span>
                    <span className="font-bold text-primary" style={{ fontSize: "1rem", fontFamily: "var(--font-ibm-plex-sans)" }}>16px / 1rem</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Voice & Tone */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Voice & Tone
            </h2>
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3 text-secondary">Core Principles</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✦</span>
                    <div>
                      <strong className="text-foreground">Warm but precise</strong>
                      <p className="mt-1">We're approachable and caring, but never vague. Time matters—be exact.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✦</span>
                    <div>
                      <strong className="text-foreground">Thoughtful curator</strong>
                      <p className="mt-1">Speak like someone who treasures memories, not a transaction. We're in the business of emotion, not just logistics.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✦</span>
                    <div>
                      <strong className="text-foreground">Avoid jargon</strong>
                      <p className="mt-1">No "synergy," "leveraging," or "optimization." Talk like a human to a human. Use "time capsule" not "temporal message delivery system."</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-secondary">What We Sound Like</h3>
                <div className="bg-muted p-6 rounded-lg border border-border">
                  <p className="text-lg italic font-serif leading-relaxed">
                    &ldquo;Your future self is waiting to hear from you. Write your first ChronoLetter today—free to start, free to dream.&rdquo;
                  </p>
                  <p className="text-sm text-muted-foreground mt-3">Confident. Inspiring. Human.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Aesthetic Guidelines */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Aesthetic Principles
            </h2>
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-accent">Retro-Futuristic / Early-Internet</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sophisticated throwback to 1990s web but polished and elevated. Think elegant, not meme. Use subtle CRT scanline effects (very light opacity), beveled buttons, pixel-art accents, and time-related motifs (clocks, gears, envelopes, cassette tapes).
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-accent">Visual Elements to Use</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <Wrench className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <span className="text-sm">Gears</span>
                  </div>
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <Clock className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <span className="text-sm">Clocks</span>
                  </div>
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <Mail className="w-8 h-8 mx-auto mb-2 text-secondary" />
                    <span className="text-sm">Envelopes</span>
                  </div>
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <svg className="w-8 h-8 mx-auto mb-2 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8" />
                      <path d="M12 17v4" />
                    </svg>
                    <span className="text-sm">Cassettes</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-accent">CSS Classes to Apply</h3>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm text-foreground">
{`.scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent 0px,
    transparent 2px,
    rgba(0,0,0,0.1) 2px,
    rgba(0,0,0,0.1) 4px
  );
  opacity: 0.03;
}

.btn-bevel {
  box-shadow:
    inset 1px 1px 0 rgba(255,255,255,0.5),
    inset -1px -1px 0 rgba(0,0,0,0.1),
    2px 2px 4px rgba(0,0,0,0.15);
}`}
                </pre>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-12">
            <Button asChild size="lg" className="btn-bevel bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-12 py-8 h-auto font-space-grotesk">
              <Link href="/">View the live site</Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}
