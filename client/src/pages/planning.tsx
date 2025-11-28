import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Sparkles,
  Target,
  Building2,
  Clock,
  FileText,
  Download,
  Copy,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { strategicPlanRequestSchema, type StrategicPlanRequest } from "@shared/schema";

const industries = [
  "Technology",
  "Finance & Banking",
  "Healthcare",
  "E-commerce",
  "Manufacturing",
  "Real Estate",
  "Education",
  "Food & Beverage",
  "Consulting",
  "Marketing & Advertising",
  "Transportation & Logistics",
  "Entertainment & Media",
  "Other",
];

const timeframes = [
  { value: "3-months", label: "3 Months (Short-term)" },
  { value: "6-months", label: "6 Months (Medium-term)" },
  { value: "1-year", label: "1 Year (Annual)" },
  { value: "2-years", label: "2 Years (Growth Phase)" },
  { value: "5-years", label: "5 Years (Long-term)" },
];

interface PlanSection {
  title: string;
  content: string;
}

export default function Planning() {
  const [generatedPlan, setGeneratedPlan] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const form = useForm<StrategicPlanRequest>({
    resolver: zodResolver(strategicPlanRequestSchema),
    defaultValues: {
      goal: "",
      industry: "",
      timeframe: "",
    },
  });

  const generatePlanMutation = useMutation({
    mutationFn: async (data: StrategicPlanRequest) => {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 500);

      try {
        const response = await apiRequest("POST", "/api/yusra/strategic-plan", data);
        const result = await response.json();
        clearInterval(interval);
        setProgress(100);
        return result;
      } catch (error) {
        clearInterval(interval);
        throw error;
      }
    },
    onSuccess: (data) => {
      setGeneratedPlan(data.plan || data.content || "");
      toast({
        title: "Plan Generated",
        description: "Your strategic business plan is ready.",
      });
    },
    onError: (error: Error) => {
      setProgress(0);
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate plan. Check if Ollama is running.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: StrategicPlanRequest) => {
    generatePlanMutation.mutate(data);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPlan);
    toast({
      title: "Copied",
      description: "Plan copied to clipboard.",
    });
  };

  const parseSections = (plan: string): PlanSection[] => {
    const sections: PlanSection[] = [];
    const lines = plan.split("\n");
    let currentSection: PlanSection | null = null;

    for (const line of lines) {
      const sectionMatch = line.match(/^#+\s*(\d+\.?\s*)?(.+)$/);
      if (sectionMatch) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          title: sectionMatch[2].trim(),
          content: "",
        };
      } else if (currentSection) {
        currentSection.content += line + "\n";
      }
    }

    if (currentSection) {
      sections.push(currentSection);
    }

    return sections.length > 0 ? sections : [{ title: "Strategic Plan", content: plan }];
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-blue-600/20 flex items-center justify-center">
            <Target className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-lg" data-testid="text-planning-title">Strategic Planning</h1>
            <p className="text-sm text-muted-foreground">
              Generate comprehensive business plans
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          <div className="border-r p-6 overflow-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Plan Generator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            Business Goal
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., Launch an e-commerce platform for handmade crafts..."
                              className="min-h-24 resize-none"
                              data-testid="input-goal"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            Industry
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-industry">
                                <SelectValue placeholder="Select your industry" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {industries.map((industry) => (
                                <SelectItem
                                  key={industry}
                                  value={industry}
                                  data-testid={`option-industry-${industry.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                  {industry}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timeframe"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            Timeframe
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-timeframe">
                                <SelectValue placeholder="Select planning horizon" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {timeframes.map((tf) => (
                                <SelectItem
                                  key={tf.value}
                                  value={tf.value}
                                  data-testid={`option-timeframe-${tf.value}`}
                                >
                                  {tf.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {generatePlanMutation.isPending && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Generating plan...</span>
                          <span className="font-medium">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full gap-2"
                      disabled={generatePlanMutation.isPending}
                      data-testid="button-generate-plan"
                    >
                      {generatePlanMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Generate Strategic Plan
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Generated Plan</span>
              </div>
              {generatedPlan && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyToClipboard}
                    data-testid="button-copy-plan"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </Button>
                  <Button variant="ghost" size="sm" data-testid="button-export-plan">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                </div>
              )}
            </div>

            <ScrollArea className="flex-1">
              {generatedPlan ? (
                <div className="p-6">
                  <Accordion type="multiple" className="space-y-2">
                    {parseSections(generatedPlan).map((section, index) => (
                      <AccordionItem
                        key={index}
                        value={`section-${index}`}
                        className="border rounded-lg px-4"
                        data-testid={`accordion-section-${index}`}
                      >
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-2">
                            <ChevronRight className="h-4 w-4 text-primary" />
                            <span className="font-medium">{section.title}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="prose prose-sm dark:prose-invert max-w-none pt-2">
                            {section.content.split("\n").map((line, i) => (
                              <p key={i} className={line.trim() ? "" : "h-2"}>
                                {line}
                              </p>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-medium mb-2" data-testid="text-plan-empty-state">
                    No Plan Generated Yet
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Fill in the form and click "Generate Strategic Plan" to create
                    your comprehensive business strategy.
                  </p>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}
