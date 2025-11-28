import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Loader2,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  CheckCircle,
  FileBarChart,
} from "lucide-react";
import { analysisRequestSchema, type AnalysisRequest } from "@shared/schema";

const analysisTypes = [
  {
    value: "financial",
    label: "Financial",
    icon: BarChart3,
    description: "Analyze financial health, ratios, and performance",
  },
  {
    value: "trend",
    label: "Trend",
    icon: TrendingUp,
    description: "Identify patterns and trajectory",
  },
  {
    value: "risk",
    label: "Risk",
    icon: AlertTriangle,
    description: "Assess vulnerabilities and threats",
  },
  {
    value: "opportunity",
    label: "Opportunity",
    icon: Lightbulb,
    description: "Discover growth potential",
  },
];

interface AnalysisResult {
  insights: string[];
  trends: { positive: string[]; negative: string[] };
  recommendations: string[];
  nextSteps: string[];
  rawContent?: string;
}

export default function Analysis() {
  const [analysisType, setAnalysisType] = useState<string>("financial");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const form = useForm<AnalysisRequest>({
    resolver: zodResolver(analysisRequestSchema),
    defaultValues: {
      dataContext: "",
      analysisType: "financial",
    },
  });

  const analyzeMutation = useMutation({
    mutationFn: async (data: AnalysisRequest) => {
      const response = await apiRequest("POST", "/api/yusra/analyze", data);
      return response.json();
    },
    onSuccess: (data) => {
      const parsed = parseAnalysisResult(data.analysis || data.results || "");
      setResult(parsed);
      toast({
        title: "Analysis Complete",
        description: "Your business data has been analyzed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze data. Check if Ollama is running.",
        variant: "destructive",
      });
    },
  });

  const parseAnalysisResult = (text: string): AnalysisResult => {
    const result: AnalysisResult = {
      insights: [],
      trends: { positive: [], negative: [] },
      recommendations: [],
      nextSteps: [],
      rawContent: text,
    };

    const sections = text.split(/(?=#+\s*|\n\n(?=[A-Z]))/);

    for (const section of sections) {
      const lowerSection = section.toLowerCase();
      const lines = section
        .split("\n")
        .filter((line) => line.trim().startsWith("-") || line.trim().startsWith("•"))
        .map((line) => line.replace(/^[-•]\s*/, "").trim());

      if (lowerSection.includes("insight") || lowerSection.includes("key")) {
        result.insights.push(...lines);
      } else if (lowerSection.includes("positive") || lowerSection.includes("opportunity")) {
        result.trends.positive.push(...lines);
      } else if (lowerSection.includes("negative") || lowerSection.includes("concern") || lowerSection.includes("risk")) {
        result.trends.negative.push(...lines);
      } else if (lowerSection.includes("recommend") || lowerSection.includes("action")) {
        result.recommendations.push(...lines);
      } else if (lowerSection.includes("next") || lowerSection.includes("step")) {
        result.nextSteps.push(...lines);
      }
    }

    if (result.insights.length === 0) {
      result.insights = ["Analysis completed. View full results in the summary."];
    }

    return result;
  };

  const onSubmit = (data: AnalysisRequest) => {
    analyzeMutation.mutate({ ...data, analysisType: analysisType as AnalysisRequest["analysisType"] });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="font-semibold text-lg" data-testid="text-analysis-title">Business Analysis</h1>
            <p className="text-sm text-muted-foreground">
              Analyze data and get actionable insights
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
          <div className="lg:col-span-2 border-r overflow-auto">
            <div className="p-4 border-b">
              <h2 className="font-medium mb-3">Analysis Type</h2>
              <div className="grid grid-cols-2 gap-2">
                {analysisTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setAnalysisType(type.value)}
                    className={`flex flex-col items-start gap-1 p-3 rounded-lg border text-left transition-all hover-elevate ${
                      analysisType === type.value
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-analysis-type-${type.value}`}
                  >
                    <type.icon
                      className={`h-5 w-5 ${
                        analysisType === type.value
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                    <span className="font-medium text-sm">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="dataContext"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Data Context</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Paste your business data, metrics, or describe the context you want to analyze..."
                            className="min-h-48 resize-none"
                            data-testid="input-data-context"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full gap-2"
                    disabled={analyzeMutation.isPending}
                    data-testid="button-analyze"
                  >
                    {analyzeMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <FileBarChart className="h-4 w-4" />
                        Analyze Data
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col h-full overflow-hidden">
            {result ? (
              <Tabs defaultValue="insights" className="flex-1 flex flex-col">
                <div className="px-4 pt-4 border-b">
                  <TabsList className="w-full justify-start">
                    <TabsTrigger value="insights" data-testid="tab-insights">
                      Key Insights
                    </TabsTrigger>
                    <TabsTrigger value="trends" data-testid="tab-trends">
                      Trends
                    </TabsTrigger>
                    <TabsTrigger value="actions" data-testid="tab-actions">
                      Actions
                    </TabsTrigger>
                    <TabsTrigger value="raw" data-testid="tab-raw">
                      Full Report
                    </TabsTrigger>
                  </TabsList>
                </div>

                <ScrollArea className="flex-1">
                  <TabsContent value="insights" className="p-4 m-0">
                    <div className="space-y-4">
                      {result.insights.map((insight, i) => (
                        <Card key={i} data-testid={`card-insight-${i}`}>
                          <CardContent className="flex items-start gap-3 p-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Lightbulb className="h-4 w-4 text-primary" />
                            </div>
                            <p className="text-sm leading-relaxed">{insight}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="trends" className="p-4 m-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card data-testid="card-positive-trends">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2 text-green-600 dark:text-green-400">
                            <ArrowUpRight className="h-4 w-4" />
                            Positive Trends
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {result.trends.positive.length > 0 ? (
                              result.trends.positive.map((trend, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                  <span>{trend}</span>
                                </li>
                              ))
                            ) : (
                              <li className="text-sm text-muted-foreground">
                                No positive trends identified
                              </li>
                            )}
                          </ul>
                        </CardContent>
                      </Card>

                      <Card data-testid="card-negative-trends">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2 text-red-600 dark:text-red-400">
                            <ArrowDownRight className="h-4 w-4" />
                            Areas of Concern
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {result.trends.negative.length > 0 ? (
                              result.trends.negative.map((trend, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                  <span>{trend}</span>
                                </li>
                              ))
                            ) : (
                              <li className="text-sm text-muted-foreground">
                                No concerns identified
                              </li>
                            )}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="actions" className="p-4 m-0">
                    <div className="space-y-6">
                      <Card data-testid="card-recommendations">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Target className="h-4 w-4 text-primary" />
                            Recommendations
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {result.recommendations.length > 0 ? (
                              result.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <Badge variant="outline" className="flex-shrink-0">
                                    {i + 1}
                                  </Badge>
                                  <span>{rec}</span>
                                </li>
                              ))
                            ) : (
                              <li className="text-sm text-muted-foreground">
                                View full report for recommendations
                              </li>
                            )}
                          </ul>
                        </CardContent>
                      </Card>

                      <Card data-testid="card-next-steps">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            Next Steps
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {result.nextSteps.length > 0 ? (
                              result.nextSteps.map((step, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 text-xs">
                                    {i + 1}
                                  </div>
                                  <span>{step}</span>
                                </li>
                              ))
                            ) : (
                              <li className="text-sm text-muted-foreground">
                                View full report for next steps
                              </li>
                            )}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="raw" className="p-4 m-0">
                    <Card data-testid="card-full-report">
                      <CardContent className="p-4">
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                          {result.rawContent?.split("\n").map((line, i) => (
                            <p key={i} className={line.trim() ? "" : "h-2"}>
                              {line}
                            </p>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </ScrollArea>
              </Tabs>
            ) : (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <FileBarChart className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-2" data-testid="text-analysis-empty-state">
                  No Analysis Yet
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Select an analysis type, enter your data context, and click
                  "Analyze Data" to get insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
