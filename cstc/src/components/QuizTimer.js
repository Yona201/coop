import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { AlertTriangle, Clock } from 'lucide-react';

interface QuizTimerProps {
  duration: number; // in seconds
  onTimeUp: () => void;
  isPaused?: boolean;
}

export function QuizTimer({ duration, onTimeUp, isPaused = false }: QuizTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          onTimeUp();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimeUp, isPaused]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = (): number => {
    return ((duration - timeLeft) / duration) * 100;
  };

  const getColorClass = (): string => {
    const percentage = (timeLeft / duration) * 100;
    if (percentage <= 10) return 'text-red-600 dark:text-red-400';
    if (percentage <= 25) return 'text-orange-600 dark:text-orange-400';
    return 'text-black dark:text-white';
  };

  const getBorderColorClass = (): string => {
    const percentage = (timeLeft / duration) * 100;
    if (percentage <= 10) return 'border-red-500';
    if (percentage <= 25) return 'border-orange-500';
    return 'border-black dark:border-white';
  };

  return (
    <Card className={`${getBorderColorClass()} bg-white dark:bg-black sticky top-20 z-40`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className={`w-5 h-5 ${getColorClass()}`} />
            <span className="text-sm text-gray-600 dark:text-gray-400">Time Remaining</span>
          </div>
          
          <div className="flex items-center space-x-2">
            {timeLeft <= duration * 0.1 && (
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 animate-pulse" />
            )}
            <span className={`text-lg font-mono ${getColorClass()}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ${
              timeLeft <= duration * 0.1 
                ? 'bg-red-500' 
                : timeLeft <= duration * 0.25 
                ? 'bg-orange-500' 
                : 'bg-green-500'
            }`}
            style={{ width: `${Math.max(0, 100 - getProgressPercentage())}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}