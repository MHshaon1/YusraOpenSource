import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { MessageBubble, TypingIndicator } from "@/components/message-bubble";
import { VoiceVisualizer, StatusIndicator } from "@/components/voice-visualizer";
import { LanguageSelector } from "@/components/language-selector";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Mic,
  MicOff,
  Send,
  Trash2,
  Volume2,
  VolumeX,
  Settings2,
} from "lucide-react";
import type { Message, Conversation } from "@shared/schema";

type VoiceStatus = "idle" | "listening" | "thinking" | "speaking";

export default function Chat() {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("en");
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle");
  const [showSettings, setShowSettings] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const { data: conversation } = useQuery<Conversation>({
    queryKey: ["/api/conversations/current"],
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages", conversation?.id],
    enabled: !!conversation?.id,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      setVoiceStatus("thinking");
      const response = await apiRequest("POST", "/api/yusra/query", {
        query: content,
        language,
        conversationId: conversation?.id,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages", conversation?.id] });
      setVoiceStatus("idle");
    },
    onError: (error: Error) => {
      setVoiceStatus("idle");
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const clearHistoryMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/conversations/${conversation?.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({
        title: "History Cleared",
        description: "Your conversation history has been cleared.",
      });
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || sendMessageMutation.isPending) return;
    sendMessageMutation.mutate(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      setVoiceStatus("idle");
      toast({
        title: "Voice Recording Stopped",
        description: "Recording saved. Transcribing...",
      });
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsRecording(true);
        setVoiceStatus("listening");
        toast({
          title: "Voice Recording Active",
          description: "Speaking... Click again to stop.",
        });
        
        // Store stream for recording
        const mediaRecorder = new MediaRecorder(stream);
        const audioChunks: BlobPart[] = [];
        
        mediaRecorder.ondataavailable = (event) => {
          audioChunks.push(event.data);
        };
        
        mediaRecorder.onstop = async () => {
          stream.getTracks().forEach(track => track.stop());
          const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
          const formData = new FormData();
          formData.append("audio", audioBlob);
          formData.append("language", language);
          
          try {
            setVoiceStatus("thinking");
            const response = await fetch("/api/yusra/transcribe", {
              method: "POST",
              body: formData,
            });
            const data = await response.json();
            if (data.text) {
              setInput(data.text);
              toast({
                title: "Transcription Complete",
                description: data.text.substring(0, 50) + "...",
              });
            }
          } catch (error) {
            toast({
              title: "Transcription Failed",
              description: "Voice processing requires Whisper.cpp to be running locally.",
              variant: "destructive",
            });
          }
          setVoiceStatus("idle");
        };
        
        mediaRecorder.start();
        (window as any).currentMediaRecorder = mediaRecorder;
      } catch (error) {
        toast({
          title: "Microphone Access Denied",
          description: "Please allow microphone access to use voice input.",
          variant: "destructive",
        });
        setIsRecording(false);
        setVoiceStatus("idle");
      }
    }
  };
  
  const stopRecording = () => {
    if ((window as any).currentMediaRecorder) {
      (window as any).currentMediaRecorder.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <h1 className="font-semibold text-lg" data-testid="text-chat-title">Yusra - The EAY Engineering AI</h1>
          <StatusIndicator status={voiceStatus} />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector
            value={language}
            onChange={setLanguage}
            className="w-40"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            data-testid="button-toggle-mute"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(!showSettings)}
            data-testid="button-settings"
          >
            <Settings2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => clearHistoryMutation.mutate()}
            disabled={clearHistoryMutation.isPending || messages.length === 0}
            data-testid="button-clear-history"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
          {messagesLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-muted-foreground">Loading messages...</div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-600/20 flex items-center justify-center mb-6">
                <Mic className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2" data-testid="text-empty-state-title">
                Start a Conversation
              </h2>
              <p className="text-muted-foreground max-w-md mb-6">
                Ask Yusra about business strategy, get help with planning, or
                analyze your data. Type a message or use voice input.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "What's a good marketing strategy?",
                  "Help me with financial planning",
                  "Analyze market trends",
                ].map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    onClick={() => setInput(suggestion)}
                    data-testid={`button-suggestion-${suggestion.split(" ").slice(0, 2).join("-").toLowerCase()}`}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {sendMessageMutation.isPending && <TypingIndicator />}
            </>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t bg-background/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto">
          {isRecording && (
            <div className="flex items-center justify-center mb-4">
              <Card className="px-6 py-3 bg-primary/5 border-primary/20">
                <VoiceVisualizer isActive={isRecording} />
              </Card>
            </div>
          )}
          <div className="flex items-end gap-2">
            <Button
              variant={isRecording ? "destructive" : "outline"}
              size="icon"
              className="flex-shrink-0 h-10 w-10 rounded-full"
              onClick={isRecording ? stopRecording : toggleRecording}
              data-testid="button-voice-input"
            >
              {isRecording ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </Button>
            <Textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message or click the microphone to speak..."
              className="min-h-10 max-h-32 resize-none"
              rows={1}
              data-testid="input-message"
            />
            <Button
              size="icon"
              className="flex-shrink-0 h-10 w-10 rounded-full"
              onClick={handleSend}
              disabled={!input.trim() || sendMessageMutation.isPending}
              data-testid="button-send-message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}
