import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { LanguageSelector } from "@/components/language-selector";
import { useTheme } from "@/components/theme-provider";
import { useToast } from "@/hooks/use-toast";
import {
  Settings,
  Globe,
  Volume2,
  Mic,
  Moon,
  Sun,
  Monitor,
  Server,
  CheckCircle,
  XCircle,
  RefreshCw,
  Info,
  Brain,
  Waves,
  Speaker,
} from "lucide-react";

interface ServiceStatus {
  name: string;
  status: "connected" | "disconnected" | "checking";
  endpoint: string;
  description: string;
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  
  const [language, setLanguage] = useState("en");
  const [voiceSpeed, setVoiceSpeed] = useState([1.0]);
  const [voicePitch, setVoicePitch] = useState([1.0]);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [autoListen, setAutoListen] = useState(false);
  const [streamResponses, setStreamResponses] = useState(true);
  
  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: "Ollama (LLM)",
      status: "checking",
      endpoint: "http://localhost:11434",
      description: "Language model for AI responses",
    },
    {
      name: "Whisper.cpp (STT)",
      status: "checking",
      endpoint: "Local Process",
      description: "Speech-to-text processing",
    },
    {
      name: "Piper TTS",
      status: "checking",
      endpoint: "Local Process",
      description: "Text-to-speech synthesis",
    },
  ]);

  const checkServices = async () => {
    setServices((prev) =>
      prev.map((s) => ({ ...s, status: "checking" as const }))
    );

    try {
      const response = await fetch("/api/settings/health");
      const data = await response.json();

      setServices([
        {
          name: "Ollama (LLM)",
          status: data.ollama.status as "connected" | "disconnected",
          endpoint: data.ollama.endpoint,
          description: `Model: ${data.ollama.model}`,
        },
        {
          name: "Whisper.cpp (STT)",
          status: data.whisper.status as "connected" | "disconnected",
          endpoint: "Local Process",
          description: "Speech-to-text processing",
        },
        {
          name: "Piper TTS",
          status: data.piper.status as "connected" | "disconnected",
          endpoint: "Local Process",
          description: "Text-to-speech synthesis",
        },
      ]);

      const allConnected = !data.demoMode;
      toast({
        title: allConnected ? "All Services Connected" : "Demo Mode Active",
        description: data.message,
        variant: allConnected ? "default" : "destructive",
      });
    } catch (error) {
      setServices((prev) =>
        prev.map((s) => ({ ...s, status: "disconnected" as const }))
      );
      toast({
        title: "Service Check Failed",
        description: "Unable to connect to the backend server.",
        variant: "destructive",
      });
    }
  };

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500/20 to-gray-600/20 flex items-center justify-center">
            <Settings className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          </div>
          <div>
            <h1 className="font-semibold text-lg" data-testid="text-settings-title">Settings</h1>
            <p className="text-sm text-muted-foreground">
              Configure Yusra AI preferences
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto p-6 space-y-6">
          <Card data-testid="card-ai-services">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="h-5 w-5 text-primary" />
                  <CardTitle>AI Services Status</CardTitle>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={checkServices}
                  data-testid="button-check-services"
                >
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Check Status
                </Button>
              </div>
              <CardDescription>
                Monitor the connection status of local AI services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  data-testid={`service-${service.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-center gap-3">
                    {service.name.includes("Ollama") && <Brain className="h-5 w-5 text-muted-foreground" />}
                    {service.name.includes("Whisper") && <Mic className="h-5 w-5 text-muted-foreground" />}
                    {service.name.includes("Piper") && <Speaker className="h-5 w-5 text-muted-foreground" />}
                    <div>
                      <p className="font-medium text-sm">{service.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {service.endpoint}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      service.status === "connected"
                        ? "default"
                        : service.status === "disconnected"
                        ? "destructive"
                        : "secondary"
                    }
                    className="gap-1"
                  >
                    {service.status === "connected" ? (
                      <CheckCircle className="h-3 w-3" />
                    ) : service.status === "disconnected" ? (
                      <XCircle className="h-3 w-3" />
                    ) : (
                      <RefreshCw className="h-3 w-3 animate-spin" />
                    )}
                    {service.status === "checking" ? "Checking..." : service.status}
                  </Badge>
                </div>
              ))}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 text-sm">
                <Info className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">
                  These services must be running locally on your machine. Follow
                  the setup documentation to install Ollama, Whisper.cpp, and
                  Piper TTS.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-appearance">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-primary" />
                <CardTitle>Appearance</CardTitle>
              </div>
              <CardDescription>
                Customize the look and feel of the interface
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {themeOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={theme === option.value ? "secondary" : "outline"}
                    className="flex-1 gap-2"
                    onClick={() => setTheme(option.value as "light" | "dark" | "system")}
                    data-testid={`button-theme-${option.value}`}
                  >
                    <option.icon className="h-4 w-4" />
                    {option.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-language">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                <CardTitle>Language</CardTitle>
              </div>
              <CardDescription>
                Set your preferred language for AI interactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LanguageSelector
                value={language}
                onChange={setLanguage}
                className="w-full max-w-xs"
              />
            </CardContent>
          </Card>

          <Card data-testid="card-voice-settings">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-primary" />
                <CardTitle>Voice Settings</CardTitle>
              </div>
              <CardDescription>
                Configure text-to-speech and voice input options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Voice Speed</Label>
                    <span className="text-sm text-muted-foreground">
                      {voiceSpeed[0].toFixed(1)}x
                    </span>
                  </div>
                  <Slider
                    value={voiceSpeed}
                    onValueChange={setVoiceSpeed}
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    data-testid="slider-voice-speed"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Voice Pitch</Label>
                    <span className="text-sm text-muted-foreground">
                      {voicePitch[0].toFixed(1)}
                    </span>
                  </div>
                  <Slider
                    value={voicePitch}
                    onValueChange={setVoicePitch}
                    min={0.5}
                    max={1.5}
                    step={0.1}
                    data-testid="slider-voice-pitch"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-Speak Responses</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatically speak AI responses using TTS
                    </p>
                  </div>
                  <Switch
                    checked={autoSpeak}
                    onCheckedChange={setAutoSpeak}
                    data-testid="switch-auto-speak"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Continuous Listening</Label>
                    <p className="text-xs text-muted-foreground">
                      Keep listening after each response
                    </p>
                  </div>
                  <Switch
                    checked={autoListen}
                    onCheckedChange={setAutoListen}
                    data-testid="switch-auto-listen"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-ai-settings">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Waves className="h-5 w-5 text-primary" />
                <CardTitle>AI Behavior</CardTitle>
              </div>
              <CardDescription>
                Configure how the AI responds to your queries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Stream Responses</Label>
                  <p className="text-xs text-muted-foreground">
                    Show responses as they are generated
                  </p>
                </div>
                <Switch
                  checked={streamResponses}
                  onCheckedChange={setStreamResponses}
                  data-testid="switch-stream-responses"
                />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-about">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                <CardTitle>About Yusra AI</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Version:</span> 1.0.0
                </p>
                <p>
                  <span className="font-medium">Created by:</span> Mohammad Maynul Hasan
                </p>
                <p>
                  <span className="font-medium">License:</span> 100% Open Source
                </p>
              </div>
              <Separator />
              <div className="text-sm text-muted-foreground">
                <p>
                  Yusra AI is a completely free, offline-capable AI business
                  assistant. Your data never leaves your device.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
