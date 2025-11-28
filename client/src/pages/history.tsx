import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Search,
  MessageSquare,
  Target,
  BarChart3,
  Trash2,
  Clock,
  Calendar,
  ArrowRight,
} from "lucide-react";
import type { Conversation } from "@shared/schema";

const typeConfig = {
  chat: {
    icon: MessageSquare,
    label: "Chat",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  planning: {
    icon: Target,
    label: "Planning",
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  analysis: {
    icon: BarChart3,
    label: "Analysis",
    color: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
};

const languageLabels: Record<string, string> = {
  en: "English",
  ar: "العربية",
  bn: "বাংলা",
};

export default function History() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: conversations = [], isLoading } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const deleteConversationMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/conversations/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      toast({
        title: "Conversation Deleted",
        description: "The conversation has been removed from history.",
      });
    },
    onError: () => {
      toast({
        title: "Delete Failed",
        description: "Failed to delete the conversation.",
        variant: "destructive",
      });
    },
  });

  const clearAllMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", "/api/conversations");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      toast({
        title: "History Cleared",
        description: "All conversations have been removed.",
      });
    },
  });

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch = conv.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesType = !selectedType || conv.type === selectedType;
    return matchesSearch && matchesType;
  });

  const groupByDate = (items: Conversation[]) => {
    const groups: Record<string, Conversation[]> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    for (const item of items) {
      const itemDate = new Date(item.createdAt);
      itemDate.setHours(0, 0, 0, 0);

      let group: string;
      if (itemDate.getTime() === today.getTime()) {
        group = "Today";
      } else if (itemDate.getTime() === yesterday.getTime()) {
        group = "Yesterday";
      } else if (itemDate >= weekAgo) {
        group = "This Week";
      } else {
        group = itemDate.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        });
      }

      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(item);
    }

    return groups;
  };

  const groupedConversations = groupByDate(filteredConversations);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center">
            <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h1 className="font-semibold text-lg" data-testid="text-history-title">Conversation History</h1>
            <p className="text-sm text-muted-foreground">
              {conversations.length} conversation{conversations.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        {conversations.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" data-testid="button-clear-all">
                <Trash2 className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear all history?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your conversation history. This
                  action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => clearAllMutation.mutate()}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Clear All
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      <div className="p-4 border-b space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-history"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={selectedType === null ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setSelectedType(null)}
            data-testid="button-filter-all"
          >
            All
          </Button>
          {Object.entries(typeConfig).map(([type, config]) => (
            <Button
              key={type}
              variant={selectedType === type ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedType(type)}
              data-testid={`button-filter-${type}`}
            >
              <config.icon className="h-3.5 w-3.5 mr-1" />
              {config.label}
            </Button>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading history...</div>
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium mb-2" data-testid="text-history-empty-state">
              {searchQuery || selectedType ? "No matches found" : "No History Yet"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              {searchQuery || selectedType
                ? "Try adjusting your search or filters."
                : "Start a conversation with Yusra to see your history here."}
            </p>
            {!searchQuery && !selectedType && (
              <Link href="/chat">
                <Button data-testid="button-start-chatting">
                  Start Chatting
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-6">
            {Object.entries(groupedConversations).map(([group, items]) => (
              <div key={group}>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">
                    {group}
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((conv) => {
                    const config = typeConfig[conv.type as keyof typeof typeConfig] || typeConfig.chat;
                    return (
                      <Card
                        key={conv.id}
                        className="hover-elevate transition-all"
                        data-testid={`card-conversation-${conv.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-lg ${config.color} flex items-center justify-center flex-shrink-0`}
                              >
                                <config.icon className="h-4 w-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-medium truncate">
                                    {conv.title}
                                  </h3>
                                  <Badge variant="outline" className="flex-shrink-0 text-xs">
                                    {languageLabels[conv.language] || conv.language}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(conv.createdAt).toLocaleString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Link href={`/chat?id=${conv.id}`}>
                                <Button variant="ghost" size="sm" data-testid={`button-continue-${conv.id}`}>
                                  Continue
                                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                                </Button>
                              </Link>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-muted-foreground hover:text-destructive"
                                    data-testid={`button-delete-${conv.id}`}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete conversation?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete this conversation and all
                                      its messages.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => deleteConversationMutation.mutate(conv.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
