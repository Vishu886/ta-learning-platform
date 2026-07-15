"use client";

import { ExternalLink, Mail, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function ContactView() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const mailto = () => {
    const body = [
      name ? `From: ${name}` : null,
      "",
      message || "(Write your message here)",
    ]
      .filter((line) => line !== null)
      .join("\n");
    const params = new URLSearchParams({
      subject: subject || `Hello ${siteConfig.author}`,
      body,
    });
    window.location.href = `mailto:${siteConfig.email}?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Contact
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Let&apos;s talk craft
        </h2>
        <p className="max-w-xl text-sm text-muted-foreground md:text-base">
          Open to technical art conversations, collaboration, and feedback on
          real-time work. This form opens your email client — no backend required.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-medium">Direct links</p>
            <div className="flex flex-col gap-2">
              <a
                href={siteConfig.social.email}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "justify-start gap-2",
                )}
              >
                <Mail className="size-4" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.social.itch}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "justify-start gap-2",
                )}
              >
                itch.io — d3d-studios
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" />
            {siteConfig.location}
          </p>
        </div>

        <form
          className="space-y-4 rounded-2xl border bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            mailto();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-subject">Subject</Label>
            <Input
              id="contact-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Project, question, or intro"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell me what you're working on..."
              rows={6}
            />
          </div>
          <button type="submit" className={cn(buttonVariants(), "w-full gap-2")}>
            <Mail className="size-4" />
            Open email draft
          </button>
        </form>
      </div>
    </div>
  );
}
