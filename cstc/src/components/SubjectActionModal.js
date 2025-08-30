import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BookOpen, HelpCircle, X } from 'lucide-react';

interface SubjectActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  subject: string;
  grade: string;
  onSelectAction: (action: 'studies' | 'quizzes') => void;
}

export function SubjectActionModal({ 
  isOpen, 
  onClose, 
  subject, 
  grade, 
  onSelectAction 
}: SubjectActionModalProps) {
  const handleActionSelect = (action: 'studies' | 'quizzes') => {
    onSelectAction(action);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-black border-black dark:border-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-black dark:text-white">
                {subject} - Grade {grade}
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400">
                What would you like to do?
              </DialogDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <Card 
            className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-all hover:scale-105"
            onClick={() => handleActionSelect('studies')}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-blue-600 dark:text-blue-400">
                <BookOpen className="w-5 h-5 mr-2" />
                Studies
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Access study materials, notes, flashcards, and textbooks
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button 
                className="w-full bg-blue-600 text-white hover:bg-blue-700"
                onClick={(e) => {
                  e.stopPropagation();
                  handleActionSelect('studies');
                }}
              >
                Go to Studies
              </Button>
            </CardContent>
          </Card>

          <Card 
            className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-all hover:scale-105"
            onClick={() => handleActionSelect('quizzes')}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-green-600 dark:text-green-400">
                <HelpCircle className="w-5 h-5 mr-2" />
                Quizzes
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Test your knowledge with chapter-based quizzes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button 
                className="w-full bg-green-600 text-white hover:bg-green-700"
                onClick={(e) => {
                  e.stopPropagation();
                  handleActionSelect('quizzes');
                }}
              >
                Take Quizzes
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center pt-2">
          <Button 
            variant="outline"
            onClick={onClose}
            className="border-black dark:border-white text-black dark:text-white"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}