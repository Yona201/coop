import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { QuizInterface } from './QuizInterface';
import { subjectsData } from '../data/subjects';
import { 
  Calculator, Atom, Beaker, Heart, Globe, Clock, TrendingUp, 
  FileText, MessageSquare, Laptop, Zap, Target, Flame, Skull, BookOpen 
} from 'lucide-react';

const subjects = [
  { name: 'MATH', icon: Calculator },
  { name: 'PHYSICS', icon: Atom },
  { name: 'CHEMISTRY', icon: Beaker },
  { name: 'BIOLOGY', icon: Heart },
  { name: 'GEOGRAPHY', icon: Globe },
  { name: 'HISTORY', icon: Clock },
  { name: 'CITIZENSHIP', icon: TrendingUp },
  { name: 'ECONOMICS', icon: TrendingUp },
  { name: 'ENGLISH', icon: FileText },
  { name: 'AMHARIC', icon: MessageSquare },
  { name: 'IT', icon: Laptop },
];

const difficultyLevels = [
  { 
    id: 'easy', 
    name: 'Easy', 
    icon: Zap, 
    description: '10 questions - 10 minutes',
    color: 'bg-green-500 hover:bg-green-600',
    textColor: 'text-green-600 dark:text-green-400'
  },
  { 
    id: 'medium', 
    name: 'Medium', 
    icon: Target, 
    description: '15 questions - 15 minutes',
    color: 'bg-yellow-500 hover:bg-yellow-600',
    textColor: 'text-yellow-600 dark:text-yellow-400'
  },
  { 
    id: 'hard', 
    name: 'Hard', 
    icon: Flame, 
    description: '20 questions - 20 minutes',
    color: 'bg-orange-500 hover:bg-orange-600',
    textColor: 'text-orange-600 dark:text-orange-400'
  },
  { 
    id: 'extreme', 
    name: 'Extreme', 
    icon: Skull, 
    description: '25 questions - 25 minutes',
    color: 'bg-red-500 hover:bg-red-600',
    textColor: 'text-red-600 dark:text-red-400'
  },
];

interface QuizzesProps {
  initialGrade?: string;
  initialSubject?: string;
}

export function Quizzes({ initialGrade, initialSubject }: QuizzesProps) {
  const [selectedGrade, setSelectedGrade] = useState(initialGrade || '9');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(initialSubject || null);
  const [selectedUnit, setSelectedUnit] = useState<{id: number, name: string} | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [isQuizActive, setIsQuizActive] = useState(false);

  // Reset selections when initial props change
  useEffect(() => {
    if (initialGrade) setSelectedGrade(initialGrade);
    if (initialSubject) setSelectedSubject(initialSubject);
  }, [initialGrade, initialSubject]);

  const handleSubjectClick = (subjectName: string) => {
    setSelectedSubject(subjectName);
    setSelectedUnit(null);
    setSelectedDifficulty(null);
  };

  const handleUnitClick = (unit: {id: number, name: string}) => {
    setSelectedUnit(unit);
    setSelectedDifficulty(null);
  };

  const handleDifficultyClick = (difficulty: string) => {
    setSelectedDifficulty(difficulty);
    setIsQuizActive(true);
  };

  const handleQuizComplete = (score: number) => {
    // Save quiz result to localStorage for tracking
    const results = JSON.parse(localStorage.getItem('quiz_results') || '[]');
    results.push({
      grade: selectedGrade,
      subject: selectedSubject,
      unit: selectedUnit?.name,
      difficulty: selectedDifficulty,
      score: score,
      date: new Date().toISOString()
    });
    localStorage.setItem('quiz_results', JSON.stringify(results));
  };

  const handleBackToQuizzes = () => {
    setIsQuizActive(false);
    setSelectedDifficulty(null);
    setSelectedUnit(null);
    setSelectedSubject(null);
  };

  // If quiz is active, show quiz interface
  if (isQuizActive && selectedSubject && selectedUnit && selectedDifficulty) {
    return (
      <QuizInterface
        grade={selectedGrade}
        subject={selectedSubject}
        unit={selectedUnit.name}
        difficulty={selectedDifficulty}
        onBack={handleBackToQuizzes}
        onComplete={handleQuizComplete}
      />
    );
  }

  // If difficulty is selected, show difficulty levels
  if (selectedSubject && selectedUnit) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedUnit(null)}
            className="mb-4 border-black dark:border-white text-black dark:text-white"
          >
            ← Back to Units
          </Button>
          <div className="flex items-center space-x-2 mb-4">
            <h1 className="text-2xl text-black dark:text-white">{selectedSubject} Quiz</h1>
            <Badge variant="outline" className="border-black dark:border-white text-black dark:text-white">
              Grade {selectedGrade}
            </Badge>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">Unit: {selectedUnit.name}</p>
          <p className="text-gray-600 dark:text-gray-400">Choose your difficulty level:</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {difficultyLevels.map((level) => {
            const IconComponent = level.icon;
            return (
              <Card 
                key={level.id} 
                className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleDifficultyClick(level.name)}
              >
                <CardHeader>
                  <CardTitle className={`flex items-center ${level.textColor}`}>
                    <IconComponent className="w-5 h-5 mr-2" />
                    {level.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {level.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className={`w-full text-white ${level.color}`}>
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // If subject is selected, show units
  if (selectedSubject) {
    const subjectData = subjectsData[selectedGrade][selectedSubject];
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedSubject(null)}
            className="mb-4 border-black dark:border-white text-black dark:text-white"
          >
            ← Back to Subjects
          </Button>
          <div className="flex items-center space-x-2 mb-4">
            <h1 className="text-2xl text-black dark:text-white">{selectedSubject}</h1>
            <Badge variant="outline" className="border-black dark:border-white text-black dark:text-white">
              Grade {selectedGrade}
            </Badge>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Select a unit/chapter:</p>
        </div>

        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Units/Chapters
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Choose the unit you want to be quizzed on
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {subjectData.units.map((unit) => (
                <Button
                  key={unit.id}
                  variant="outline"
                  className="h-auto p-4 text-left justify-start border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                  onClick={() => handleUnitClick(unit)}
                >
                  <div>
                    <div className="font-medium">Unit {unit.id}</div>
                    <div className="text-sm opacity-70">{unit.name}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Default view - show grade tabs and subjects
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-4 text-black dark:text-white">Quizzes</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Test your knowledge with our comprehensive quiz system
        </p>
      </div>

      <Tabs value={selectedGrade} onValueChange={setSelectedGrade} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8 bg-gray-100 dark:bg-gray-800">
          <TabsTrigger 
            value="9" 
            className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
          >
            Grade 9
          </TabsTrigger>
          <TabsTrigger 
            value="10"
            className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
          >
            Grade 10
          </TabsTrigger>
        </TabsList>

        <TabsContent value="9">
          <Card className="border-black dark:border-white bg-white dark:bg-black">
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Grade 9 Quizzes</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Select a subject to take a quiz
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {subjects.map((subject) => {
                  const IconComponent = subject.icon;
                  return (
                    <Button
                      key={`grade9-${subject.name}`}
                      variant="outline"
                      className="h-24 flex flex-col items-center justify-center space-y-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                      onClick={() => handleSubjectClick(subject.name)}
                    >
                      <IconComponent className="w-6 h-6" />
                      <span className="text-sm">{subject.name}</span>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="10">
          <Card className="border-black dark:border-white bg-white dark:bg-black">
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Grade 10 Quizzes</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Select a subject to take a quiz
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {subjects.map((subject) => {
                  const IconComponent = subject.icon;
                  return (
                    <Button
                      key={`grade10-${subject.name}`}
                      variant="outline"
                      className="h-24 flex flex-col items-center justify-center space-y-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                      onClick={() => handleSubjectClick(subject.name)}
                    >
                      <IconComponent className="w-6 h-6" />
                      <span className="text-sm">{subject.name}</span>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}