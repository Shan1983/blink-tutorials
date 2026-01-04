"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ChevronDownIcon, CrownIcon } from "lucide-react";
import Link from "next/link";
import { MessageList } from "../components/message-list";
import { ChatInterface } from "../components/chat-interface";
import { useState } from "react";
import Image from "next/image";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

interface Props {
  projectId: string;
}

const ProjectView = ({ projectId }: Props) => {
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);

  const trpc = useTRPC();
  const { data: project } = useQuery(
    trpc.projects.getOne.queryOptions({
      id: projectId,
    })
  );
  // get the messages
  const { data: messages } = useQuery(
    trpc.messages.getMany.queryOptions({
      projectId,
    })
  );

  return (
    <div className="h-screen w-screen flex items-center justify-center dark:bg-background/20">
      <motion.div
        key="chat"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full h-full flex flex-col bg-background"
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between bg-background gap-x-4">
          <div className="w-full">
            <Link href="/" className="flex items-center gap-x-2">
              <Image src="/logo.svg" alt="logo" width={30} height={30} />
              <h2 className="font-semibold text-lg">Blink Tutorial</h2>
            </Link>
          </div>
          <div className="w-full flex items-center justify-center gap-x-1">
            <h2 className="font-semibold text-sm max-w-xs truncate text-ellipsis">
              {project?.name || "Loading..."}
            </h2>
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" aria-label="Open menu" size="sm">
                  <ChevronDownIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-40" align="end">
                <DropdownMenuLabel>File Actions</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem onSelect={() => setShowNewDialog(true)}>
                    New File...
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setShowShareDialog(true)}>
                    Share...
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>Download</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
              <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                  <DialogTitle>Create New File</DialogTitle>
                  <DialogDescription>
                    Provide a name for your new file. Click create when
                    you&apos;re done.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup className="pb-3">
                  <Field>
                    <FieldLabel htmlFor="filename">File Name</FieldLabel>
                    <Input
                      id="filename"
                      name="filename"
                      placeholder="document.txt"
                    />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Create</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
              <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                  <DialogTitle>Share File</DialogTitle>
                  <DialogDescription>
                    Anyone with the link will be able to view this file.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup className="py-3">
                  <Field>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="shadcn@vercel.com"
                      autoComplete="off"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="message">
                      Message (Optional)
                    </FieldLabel>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Check out this file"
                    />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Send Invite</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <div className="w-full justify-end flex gap-x-2">
            <Button size="sm" variant={"ghost"}>
              <CrownIcon className="size-4 text-violet-500" />
            </Button>
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-hidden">
          <div className="max-w-5xl mx-auto h-full flex flex-col">
            <MessageList />
          </div>
        </div>

        {/* Input */}
        <div className="p-4">
          <div className="w-full">
            <ChatInterface placeholder="Answer the questions or ask for clarification..." />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectView;
