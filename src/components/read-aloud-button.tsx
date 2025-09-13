'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Play, Square, Volume2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { textToSpeech } from '@/ai/flows/text-to-speech';

export function ReadAloudButton({ textToRead }: { textToRead: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (audioSrc) {
      const newAudio = new Audio(audioSrc);
      newAudio.onended = () => setIsPlaying(false);
      audioRef.current = newAudio;
      playAudio();
    }
    
    // Cleanup function to stop audio when component unmounts
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [audioSrc]);

  const getAudio = async () => {
    if (!textToRead) return;

    setIsLoading(true);
    try {
      const response = await textToSpeech({ text: textToRead });
      if (response.audio) {
        setAudioSrc(response.audio);
      } else {
        throw new Error('No audio data received.');
      }
    } catch (error) {
      console.error('Failed to get audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate audio. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
          console.error("Audio play failed:", err);
          toast({
              variant: 'destructive',
              title: 'Audio Error',
              description: 'Could not play audio.',
          });
      });
      setIsPlaying(true);
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleButtonClick = () => {
    if (isPlaying) {
      stopAudio();
    } else if (audioSrc) {
      playAudio();
    } else {
      getAudio();
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleButtonClick} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isPlaying ? (
        <Square className="h-4 w-4" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
      <span className="sr-only">Read aloud</span>
    </Button>
  );
}
