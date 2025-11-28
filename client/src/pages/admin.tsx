import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Settings,
  Upload,
  Database,
  Palette,
  BarChart3,
  Lock,
  ShieldAlert,
  Zap,
} from "lucide-react";

export default function Admin() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleDataUpload = () => {
    toast({
      title: "Data Upload",
      description: "Training data upload feature coming soon.",
    });
  };

  const handleDesignChange = () => {
    toast({
      title: "Design Update",
      description: "Theme customization saved successfully.",
    });
  };

  return (
    <div className="flex flex-col h-full gap-6 p-6 overflow-auto bg-gradient-to-br from-purple-950/20 via-background to-blue-950/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-8 w-8 text-cyan-400" />
          <div>
            <h1 className="text-3xl font-bold neon-glow">Admin Panel</h1>
            <p className="text-muted-foreground text-sm">Advanced Yusra AI Management</p>
          </div>
        </div>
        <Badge variant="destructive" className="animate-pulse">
          ADMIN ONLY
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="dashboard" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="training" className="gap-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Training</span>
          </TabsTrigger>
          <TabsTrigger value="design" className="gap-2">
            <Palette className="h-4 w-4" />
            <span className="hidden sm:inline">Design</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">System</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Lock className="h-4 w-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="card-neon">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold neon-glow">1,234</div>
                <p className="text-xs text-cyan-400 mt-1">+15% from last week</p>
              </CardContent>
            </Card>
            <Card className="card-neon">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  API Calls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold neon-glow">45.2K</div>
                <p className="text-xs text-purple-400 mt-1">Today</p>
              </CardContent>
            </Card>
            <Card className="card-neon">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Models Running
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold neon-glow">3</div>
                <p className="text-xs text-cyan-400 mt-1">Ollama, Whisper, Piper</p>
              </CardContent>
            </Card>
            <Card className="card-neon">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">Optimal</div>
                <p className="text-xs text-green-400 mt-1">All systems online</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="training" className="space-y-6">
          <Card className="card-neon">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Training Data Upload
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-cyan-400/50 rounded-lg p-8 text-center hover:border-cyan-400/80 transition-colors cursor-pointer">
                <div className="space-y-2">
                  <p className="font-semibold text-foreground">Drop training data here or click to upload</p>
                  <p className="text-sm text-muted-foreground">Supports JSON, CSV, and TXT files</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button className="btn-neon-primary">Upload Training Data</Button>
                <Button className="btn-neon-secondary">Process Dataset</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="card-neon">
            <CardHeader>
              <CardTitle>Model Fine-tuning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Learning Rate</label>
                <Input type="number" placeholder="0.001" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Epochs</label>
                <Input type="number" placeholder="10" className="mt-1" />
              </div>
              <Button className="btn-neon-primary w-full">
                <Zap className="h-4 w-4 mr-2" />
                Start Fine-tuning
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="design" className="space-y-6">
          <Card className="card-neon">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Theme Customization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Primary Color</label>
                  <div className="flex gap-2 mt-1">
                    <Input type="color" defaultValue="#00ffff" />
                    <Input type="text" defaultValue="#00ffff" className="flex-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Secondary Color</label>
                  <div className="flex gap-2 mt-1">
                    <Input type="color" defaultValue="#ff00ff" />
                    <Input type="text" defaultValue="#ff00ff" className="flex-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Accent Color</label>
                  <div className="flex gap-2 mt-1">
                    <Input type="color" defaultValue="#c864ff" />
                    <Input type="text" defaultValue="#c864ff" className="flex-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Background Color</label>
                  <div className="flex gap-2 mt-1">
                    <Input type="color" defaultValue="#1a0f2e" />
                    <Input type="text" defaultValue="#1a0f2e" className="flex-1" />
                  </div>
                </div>
              </div>
              <Button className="btn-neon-primary w-full" onClick={handleDesignChange}>
                Apply Design Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card className="card-neon">
            <CardHeader>
              <CardTitle>System Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Ollama API Endpoint</label>
                <Input defaultValue="http://localhost:11434" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Ollama Model</label>
                <Input defaultValue="llama3.2:3b" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Whisper Model</label>
                <Input defaultValue="base" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Piper Voice</label>
                <Input defaultValue="en-US-default" className="mt-1" />
              </div>
              <Button className="btn-neon-primary w-full">Save Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="card-neon border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">Security Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Admin Password</label>
                <Input type="password" placeholder="Enter admin password" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Session Timeout (minutes)</label>
                <Input type="number" defaultValue="30" className="mt-1" />
              </div>
              <Button className="btn-neon-secondary w-full">Update Security Settings</Button>
              <Button variant="destructive" className="w-full">
                Clear All Logs
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
