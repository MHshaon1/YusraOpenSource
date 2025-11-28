import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import logoUrl from "@assets/Picsart_25-11-28_12-24-41-071_1764321941877.png";
import {
  Mic,
  Brain,
  BarChart3,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Mic,
      title: "Voice Interaction",
      description:
        "Complete voice-to-voice conversations with natural speech recognition and synthesis.",
    },
    {
      icon: Brain,
      title: "Strategic Planning",
      description:
        "Generate comprehensive business plans with executive summaries, timelines, and KPIs.",
    },
    {
      icon: BarChart3,
      title: "Data Analysis",
      description:
        "Analyze business metrics, identify trends, and get actionable recommendations.",
    },
    {
      icon: Globe,
      title: "Multilingual",
      description:
        "Supports English, Arabic, Bengali, and 95+ languages for global business needs.",
    },
    {
      icon: Shield,
      title: "100% Private",
      description:
        "All processing happens locally on your device. Your data never leaves your system.",
    },
    {
      icon: Zap,
      title: "High Performance",
      description:
        "Lightning-fast processing with optimized inference and minimal latency.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Start a Conversation",
      description: "Type or speak your business question or goal to Yusra.",
    },
    {
      number: "02",
      title: "AI Processing",
      description:
        "Yusra analyzes your input using advanced local AI models.",
    },
    {
      number: "03",
      title: "Get Insights",
      description:
        "Receive strategic advice, plans, and actionable recommendations.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 hover-elevate rounded-lg p-1 -m-1 cursor-pointer">
              <img src={logoUrl} alt="Yusra AI" className="h-10 w-10 rounded-lg object-cover" />
              <div className="hidden sm:block">
                <span className="font-semibold text-lg">Yusra AI</span>
                <p className="text-xs text-primary">The EAY Engineering AI</p>
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/chat">
              <Button data-testid="button-get-started-header">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-600/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
          <div className="container mx-auto px-4 py-24 md:py-32 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2">
                  Yusra
                </h1>
                <p className="text-xl md:text-2xl text-primary font-semibold mb-2">The EAY Engineering AI</p>
                <p className="text-lg text-accent font-semibold">Beyond Imagination</p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Shield className="h-3.5 w-3.5" />
                Offline-Capable AI Assistant
              </div>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Yusra AI is an intelligent business assistant that helps you
                with strategic planning, data analysis, and business decisions.
                Fully private with complete local control.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/chat">
                  <Button size="lg" className="gap-2" data-testid="button-start-voice-chat">
                    <Mic className="h-4 w-4" />
                    Start Voice Chat
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/planning">
                  <Button size="lg" variant="outline" data-testid="button-strategic-planning">
                    Strategic Planning
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Powerful Capabilities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need for intelligent business assistance, running
                entirely on your device.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="hover-elevate transition-all duration-200"
                  data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get started in seconds with our simple three-step process.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                  <div
                    key={step.number}
                    className="relative"
                    data-testid={`step-${step.number}`}
                  >
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -z-10" />
                    )}
                    <div className="text-5xl font-bold text-primary/20 mb-4">
                      {step.number}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Language Support</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Communicate with Yusra in your preferred language.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {[
                { lang: "English", native: "English", flag: "EN" },
                { lang: "Arabic", native: "العربية", flag: "AR" },
                { lang: "Bengali", native: "বাংলা", flag: "BN" },
              ].map((item) => (
                <Card
                  key={item.lang}
                  className="w-40"
                  data-testid={`card-language-${item.lang.toLowerCase()}`}
                >
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 text-sm font-bold text-primary">
                      {item.flag}
                    </div>
                    <div className="font-medium">{item.native}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.lang}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto overflow-hidden">
              <div className="bg-gradient-to-br from-primary to-blue-600 p-8 md:p-12 text-white">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                      Privacy Promise
                    </h2>
                    <p className="text-white/80 max-w-md">
                      Your data stays on your device. No cloud, no tracking, no
                      compromises.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      "100% Offline Capable",
                      "No Data Collection",
                      "Open Source",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-white/80" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Experience the power of AI-assisted business intelligence, completely
              free and private.
            </p>
            <Link href="/chat">
              <Button size="lg" className="gap-2" data-testid="button-get-started-footer">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
              <span className="font-medium">Yusra AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Created by Mohammad Maynul Hasan. 100% Open Source.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
