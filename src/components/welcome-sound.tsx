
"use client";

import { useEffect, useState, useRef } from 'react';
import { voiceNarration } from '@/ai/flows/voice-narration';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Play, Loader } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function WelcomeSound() {
  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('hasVisitedRudraflix');
    if (!hasVisited) {
      // Use a timeout to avoid hydration issues and potential conflicts with the intro animation
      setTimeout(() => {
        setShowDialog(true);
        sessionStorage.setItem('hasVisitedRudraflix', 'true');
      }, 4500); // Delay should be longer than intro animation
    }
  }, []);
  
  const handlePlayWelcome = async () => {
    setIsLoading(true);
    try {
      // Always fetch the audio on click to ensure a direct user-initiated action
      const result = await voiceNarration("Welcome to Rudra's Portfolio — An Original Production");
      audioRef.current = new Audio(result.media);
      
      // Play the audio. This returns a promise.
      await audioRef.current.play();

      // If we get here, play() was successful. Now we can close the dialog.
      setShowDialog(false);

    } catch (error) {
      console.error("Error generating or playing narration:", error);
      toast({
          title: "Audio Error",
          description: "Could not play the welcome message. Please try again.",
          variant: "destructive",
      });
      // Close the dialog even if it fails
      setShowDialog(false);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSkip = () => {
      setShowDialog(false);
  }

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
          <Button variant="ghost" onClick={handleSkip}>Skip</Button>
          <Button onClick={handlePlayWelcome} disabled={isLoading} className="bg-primary hover:bg-primary/90">
            {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
            {isLoading ? 'Loading...' : 'Play Welcome'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
