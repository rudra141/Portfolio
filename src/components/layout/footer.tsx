
"use client";

import { useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const socialLinks = [
  { icon: Github, href: "https://github.com/rudra141", name: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/rudraranjan/", name: "LinkedIn" },
  { icon: Twitter, href: "#", name: "Twitter" },
];

export default function Footer() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const recipientEmail = "rudraranjan26@gmail.com";

  const createMailtoLink = () => {
    const subject = `Portfolio Contact - From ${name}`;
    const body = `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`;
    return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer id="contact" className="bg-black/50 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-start">
            <Logo />
            <p className="mt-4 text-muted-foreground">
              Data Analyst | Agentic AI Builder | SaaS Innovator
            </p>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <link.icon className="w-6 h-6" />
                  <span className="sr-only">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-3xl text-white mb-6">Get In Touch</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="text"
                  placeholder="Your Name"
                  className="bg-gray-800 border-gray-700 focus:ring-primary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="bg-gray-800 border-gray-700 focus:ring-primary"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>
              <Textarea
                placeholder="Your Message"
                rows={5}
                className="bg-gray-800 border-gray-700 focus:ring-primary"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div className="flex justify-between items-center flex-wrap gap-4">
                <Button asChild className="bg-primary hover:bg-primary/90 px-8">
                  <a href={createMailtoLink()}>Send Message</a>
                </Button>
                <div className="flex items-center gap-4">
                  <p className="text-muted-foreground text-sm">Download CV:</p>
                  <Image
                    src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://example.com/rudra-cv.pdf&bgcolor=141414&color=ffffff"
                    width={80}
                    height={80}
                    alt="CV QR Code"
                    className="rounded-md"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Rudra Ranjan. All Rights Reserved.</p>
          <p className="mt-1">Inspired by Netflix. Built with Next.js and AI.</p>
        </div>
      </div>
    </footer>
  );
}
