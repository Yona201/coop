import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { QuizTimer } from './QuizTimer';
import { difficultyTimers } from '../data/subjects';
import { getQuestionsByDifficultyAndUnit, QuizQuestion } from '../data/quizQuestions';
import { CheckCircle, XCircle, ArrowLeft, ArrowRight, Lightbulb, Trophy, BookOpen, Target } from 'lucide-react';

interface QuizInterfaceProps {
  grade: string;
  subject: string;
  unit: string;
  difficulty: string;
  onBack: () => void;
  onComplete: (score: number) => void;
}

const getQuestionCount = (difficulty: string): number => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 10;
    case 'medium': return 15;
    case 'hard': return 20;
    case 'extreme': return 25;
    default: return 10;
  }
};

export function QuizInterface({ grade, subject, unit, difficulty, onBack, onComplete }: QuizInterfaceProps) {
  const questionCount = getQuestionCount(difficulty);
  const questions = getQuestionsByDifficultyAndUnit(grade, subject, unit, difficulty.toLowerCase(), questionCount);
  const timerDuration = difficultyTimers[difficulty.toLowerCase() as keyof typeof difficultyTimers];
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Add keyboard event listener for Enter key
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !isCompleted) {
        const currentQ = questions[currentQuestion];
        const hasAnswered = selectedAnswers[currentQ.id] !== undefined;
        
        if (hasAnswered) {
          handleNext();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [currentQuestion, selectedAnswers, isCompleted, questions]);

  // If no questions available, show error
  if (questions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">No Questions Available</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Questions for {subject} - {unit} - {difficulty} difficulty are not available yet.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={onBack}
              className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Selection
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    } else {
      // This was the last question, complete the quiz
      const score = calculateScore();
      setIsCompleted(true);
      onComplete(score);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowExplanation(false);
    }
  };

  const handleTimeUp = () => {
    setTimeUp(true);
    const score = calculateScore();
    setIsCompleted(true);
    onComplete(score);
  };

  const calculateScore = (): number => {
    let correct = 0;
    questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const getProgressPercentage = (): number => {
    return ((currentQuestion + 1) / questions.length) * 100;
  };

  const getDifficultyColor = (diff: string): string => {
    switch (diff.toLowerCase()) {
      case 'easy': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'hard': return 'bg-orange-500';
      case 'extreme': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPersonalizedSuggestions = (score: number): string[] => {
    const suggestions = [];
    
    if (score >= 90) {
      suggestions.push("🏆 Outstanding! Try a harder difficulty level to challenge yourself further");
      suggestions.push("📚 Consider exploring advanced topics in " + subject.toLowerCase());
      suggestions.push("🎯 You're ready to help other students - consider peer tutoring");
    } else if (score >= 80) {
      suggestions.push("🎉 Great work! Review the questions you missed to perfect your understanding");
      suggestions.push("📈 Try the next difficulty level when you're ready");
      suggestions.push("📝 Practice similar questions to build confidence");
    } else if (score >= 70) {
      suggestions.push("👍 Good progress! Focus on the topics where you struggled");
      suggestions.push("📖 Review your study materials for " + unit.toLowerCase());
      suggestions.push("🔄 Retake this quiz after studying to track improvement");
    } else if (score >= 60) {
      suggestions.push("📚 Keep studying! Focus on understanding concepts rather than memorizing");
      suggestions.push("👥 Consider forming a study group with classmates");
      suggestions.push("🎯 Break down " + unit.toLowerCase() + " into smaller study sessions");
    } else {
      suggestions.push("💪 Don't give up! Review the study materials thoroughly");
      suggestions.push("🤝 Ask your teacher or tutor for help with challenging concepts");
      suggestions.push("📝 Create summary notes for " + unit.toLowerCase() + " to aid understanding");
    }

    // Add general suggestions
    suggestions.push("🔍 Check out our Studies section for comprehensive notes on " + subject.toLowerCase());
    
    return suggestions.slice(0, 3); // Return top 3 suggestions
  };

  if (isCompleted) {
    const score = calculateScore();
    const correctAnswers = questions.filter(q => selectedAnswers[q.id] === q.correctAnswer).length;
    const suggestions = getPersonalizedSuggestions(score);
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              {score >= 70 ? (
                <CheckCircle className="w-16 h-16 text-green-500" />
              ) : (
                <XCircle className="w-16 h-16 text-red-500" />
              )}
            </div>
            <CardTitle className="text-black dark:text-white">
              {timeUp ? 'Time\'s Up!' : 'Quiz Completed!'}
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              {subject} - Grade {grade} - {unit}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="text-4xl font-bold text-black dark:text-white mb-2">
                {score}%
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                You answered {correctAnswers} out of {questions.length} questions correctly
              </p>
              <div className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                {score >= 90 ? "🏆 Excellent work!" : 
                 score >= 80 ? "🎉 Great job!" :
                 score >= 70 ? "👍 Good work!" :
                 score >= 60 ? "📚 Keep studying!" :
                 "💪 Don't give up, practice more!"}
              </div>
            </div>

            {/* Personalized Suggestions */}
            <div className="text-left">
              <h3 className="text-lg font-medium text-black dark:text-white mb-4 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 mr-2" />
                Suggestions for You
              </h3>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                    <div className="flex-shrink-0 mt-0.5">
                      {index === 0 && <Trophy className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                      {index === 1 && <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                      {index === 2 && <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                    </div>
                    <p className="text-sm text-blue-700 dark:text-blue-300">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <Button 
                onClick={onBack}
                variant="outline"
                className="border-black dark:border-white text-black dark:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Quizzes
              </Button>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Retake Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const currentAnswer = selectedAnswers[currentQ.id];
  const hasAnswered = currentAnswer !== undefined;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Timer */}
      <QuizTimer 
        duration={timerDuration} 
        onTimeUp={handleTimeUp}
        isPaused={isCompleted}
      />

      {/* Quiz Header */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-black dark:text-white">{subject} Quiz</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Grade {grade} • {unit}
              </CardDescription>
            </div>
            <Badge className={`${getDifficultyColor(difficulty)} text-white`}>
              {difficulty.toUpperCase()}
            </Badge>
          </div>
          
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-gray-600 dark:text-gray-400">
                {Math.round(getProgressPercentage())}% Complete
              </span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      {/* Question */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">
            {currentQ.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              const isSelected = currentAnswer === index;
              
              let buttonClass = "w-full p-4 h-auto text-left justify-start border-black dark:border-white ";
              
              if (isSelected) {
                buttonClass += "bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
              } else {
                buttonClass += "text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black";
              }

              return (
                <Button
                  key={index}
                  variant="outline"
                  className={buttonClass}
                  onClick={() => handleAnswerSelect(currentQ.id, index)}
                >
                  <span className="font-medium mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </Button>
              );
            })}
          </div>

          {/* Remove explanation until quiz is complete */}
          {/* Keyboard hint */}
          {hasAnswered && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs">Enter</kbd> or click Next to continue
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="border-black dark:border-white text-black dark:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {hasAnswered ? 'Answer recorded' : 'Select an answer first'}
              </p>
            </div>

            <Button
              onClick={handleNext}
              disabled={!hasAnswered}
              className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}