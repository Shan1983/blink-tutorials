"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Paperclip,
  Send,
  FileText,
  Globe,
  Code,
  ArrowUpIcon,
} from "lucide-react";

interface ChatInterfaceProps {
  onSend?: (message: string, attachments: string[]) => void;
  placeholder?: string;
}

export function ChatInterface({
  onSend,
  placeholder = "Ask, search, or make anything...",
}: ChatInterfaceProps) {
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);

  const handleSubmit = () => {
    if (!message.trim()) return;
    onSend?.(message, attachments);
    setMessage("");
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const addAttachment = (type: string) => {
    setAttachments([...attachments, type]);
  };

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto bg-background">
      {/* Attachment Pills */}
      {attachments.length > 0 && (
        <div className="flex gap-2 mb-2 flex-wrap">
          {attachments.map((attachment, idx) => (
            <div
              key={idx}
              className="bg-muted px-3 py-1 rounded-full text-sm flex items-center gap-2"
            >
              <FileText className="size-3" />
              {attachment}
              <button
                onClick={() =>
                  setAttachments(attachments.filter((_, i) => i !== idx))
                }
                className="hover:text-destructive"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Input Area */}
      <div className="relative bg-card border border-border rounded-lg shadow-sm p-2">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="min-h-16 border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 pr-24 bg-transparent shadow-none"
        />
        {/* Bottom Bar */}
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            {/* Attachment Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Paperclip className="size-4" />
                  Auto
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => addAttachment("Document")}>
                  <FileText className="size-4 mr-2" />
                  Document
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addAttachment("URL")}>
                  <Globe className="size-4 mr-2" />
                  URL
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addAttachment("Code")}>
                  <Code className="size-4 mr-2" />
                  Code
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sources Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="size-4" />
                  All Sources
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>All Sources</DropdownMenuItem>
                <DropdownMenuItem>Documents Only</DropdownMenuItem>
                <DropdownMenuItem>Web Only</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Send Button */}
          <Button
            onClick={handleSubmit}
            disabled={!message.trim()}
            size="icon"
            className="rounded-full"
          >
            <ArrowUpIcon className="size-4" />
          </Button>
        </div>
      </div>
      <p className="mx-auto text-xs font-light pt-2">
        BlinkTutorial can make mistakes, please double check it
      </p>
    </div>
  );
}
