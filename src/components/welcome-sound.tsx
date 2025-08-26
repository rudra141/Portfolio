
"use client";

import { useEffect, useState, useRef } from 'react';
import { voiceNarration } from '@/ai/flows/voice-narration';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Play, Loader } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function WelcomeSound() {
  const [showDialog, setShowDialog] = useState(false);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('hasVisitedRudraflix');
    if (!hasVisited) {
      setShowDialog(true);
      sessionStorage.setItem('hasVisitedRudraflix', 'true');
    }
  }, []);
  
  const handlePlayWelcome = async () => {
    setIsLoading(true);
    if (!audioSrc) {
      try {
        const result = await voiceNarration("Welcome to Rudra's Portfolio — An Original Production");
        setAudioSrc(result.media);
      } catch (error) {
        console.error("Error generating welcome narration:", error);
        toast({
            title: "Narration Error",
            description: "Failed to generate welcome message.",
            variant: "destructive",
        })
        setIsLoading(false);
        setShowDialog(false);
        return;
      }
    }
    setShowDialog(false);
  };
  
  useEffect(() => {
    if (audioSrc && !isLoading) {
      audioRef.current = new Audio(audioSrc);
      audioRef.current.play().catch(e => {
        console.error("Audio play failed:", e);
        toast({
            title: "Audio Error",
            description: "Could not play welcome message.",
            variant: "destructive",
        });
      });
    }
  }, [audioSrc, isLoading, toast]);

  if (!showDialog) return null;

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogContent className="sm:max-w-[425px] bg-background border-primary text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-primary">An Original Production</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Experience this portfolio with a cinematic voiceover.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setShowDialog(false)}>Skip</Button>
          <Button onClick={handlePlayWelcome} disabled={isLoading} className="bg-primary hover:bg-primary/90">
            {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
            {isLoading ? 'Loading...' : 'Play Welcome'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
