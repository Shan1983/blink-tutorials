"use client";

import { motion } from "motion/react";
import { Bot, User, HelpCircle } from "lucide-react";

interface Question {
  id: string;
  text: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
  metadata?: {
    questions?: Question[];
    hasRequirements?: boolean;
  };
}

interface MessageListProps {
  messages?: Message[];
}

export function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto space-y-6 p-6">
      {messages?.map((message, index) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="flex gap-4"
        >
          {/* Avatar */}
          <div
            className={`size-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === "assistant"
                ? "bg-primary text-primary-foreground"
                : "bg-muted"
            }`}
          >
            {message.role === "assistant" ? (
              <Bot className="size-4" />
            ) : (
              <User className="size-4" />
            )}
          </div>

          {/* Message Content */}
          <div className="flex-1 space-y-3">
            <div className="font-semibold text-sm">
              {message.role === "assistant" ? "Captive AI" : "You"}
            </div>
            <div className="text-sm text-foreground/90 whitespace-pre-wrap">
              {message.content}
            </div>

            {/* Structured Questions (LangSmith style) */}
            {message.metadata?.questions &&
              message.metadata.questions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2 mt-4"
                >
                  {message.metadata.questions.map((question, idx) => (
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border/50 hover:border-primary/50 transition-colors"
                    >
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <HelpCircle className="size-3 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {question.text}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {question.id}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
