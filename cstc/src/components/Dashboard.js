import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { SubjectActionModal } from './SubjectActionModal';
import { NavigationParams } from '../App';
import { 
  Calculator, Atom, Beaker, Heart, Globe, Clock, TrendingUp, 
  FileText, MessageSquare, Laptop, BookOpen, HelpCircle, Trophy, Target 
} from 'lucide-react';

const subjects = [
  { name: 'MATH', icon: Calculator, color: 'bg-blue-100 dark:bg-blue-900' },
  { name: 'PHYSICS', icon: Atom, color: 'bg-purple-100 dark:bg-purple-900' },
  { name: 'CHEMISTRY', icon: Beaker, color: 'bg-green-100 dark:bg-green-900' },
  { name: 'BIOLOGY', icon: Heart, color: 'bg-red-100 dark:bg-red-900' },
  { name: 'GEOGRAPHY', icon: Globe, color: 'bg-teal-100 dark:bg-teal-900' },
  { name: 'HISTORY', icon: Clock, color: 'bg-amber-100 dark:bg-amber-900' },
  { name: 'CITIZENSHIP', icon: TrendingUp, color: 'bg-indigo-100 dark:bg-indigo-900' },
  { name: 'ECONOMICS', icon: TrendingUp, color: 'bg-emerald-100 dark:bg-emerald-900' },
  { name: 'ENGLISH', icon: FileText, color: 'bg-cyan-100 dark:bg-cyan-900' },
  { name: 'AMHARIC', icon: MessageSquare, color: 'bg-rose-100 dark:bg-rose-900' },
  { name: 'IT', icon: Laptop, color: 'bg-gray-100 dark:bg-gray-900' },
];

interface DashboardProps {
  onNavigateToPage: (page: string, params?: NavigationParams) => void;
}

export function Dashboard({ onNavigateToPage }: DashboardProps) {
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('9');

  const handleSubjectClick = (subjectName: string, grade: string = '9') => {
    setSelectedSubject(subjectName);
    setSelectedGrade(grade);
    setShowSubjectModal(true);
  };

  const handleActionSelect = (action: 'studies' | 'quizzes') => {
    onNavigateToPage(action, {
      grade: selectedGrade,
      subject: selectedSubject
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Welcome Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4 text-black dark:text-white">
          Welcome to CSTC Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your comprehensive learning platform for Grade 9 and 10 students. 
          Choose your subjects below to start your learning journey.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardContent className="p-4">
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
            <div className="text-2xl text-black dark:text-white">11</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Subjects</p>
          </CardContent>
        </Card>
        
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardContent className="p-4">
            <HelpCircle className="w-8 h-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
            <div className="text-2xl text-black dark:text-white">4</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Difficulty Levels</p>
          </CardContent>
        </Card>
        
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardContent className="p-4">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-600 dark:text-yellow-400" />
            <div className="text-2xl text-black dark:text-white">2</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Grade Levels</p>
          </CardContent>
        </Card>
        
        <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
          <CardContent className="p-4">
            <Target className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
            <div className="text-2xl text-black dark:text-white">4</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Study Methods</p>
          </CardContent>
        </Card>
      </div>

      {/* Grade 9 Subjects */}
      <Card className="border-black dark:border-white bg-white dark:bg-black mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-black dark:text-white">Grade 9 Subjects</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Click on any subject to access studies or take quizzes
              </CardDescription>
            </div>
            <Badge variant="outline" className="border-black dark:border-white text-black dark:text-white">
              Grade 9
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((subject) => {
              const IconComponent = subject.icon;
              return (
                <Card 
                  key={`grade9-${subject.name}`}
                  className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-all hover:scale-105"
                  onClick={() => handleSubjectClick(subject.name, '9')}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-full ${subject.color} flex items-center justify-center mx-auto mb-3`}>
                      <IconComponent className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                    </div>
                    <h3 className="text-sm text-black dark:text-white">{subject.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Grade 10 Subjects */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-black dark:text-white">Grade 10 Subjects</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Click on any subject to access studies or take quizzes
              </CardDescription>
            </div>
            <Badge variant="outline" className="border-black dark:border-white text-black dark:text-white">
              Grade 10
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((subject) => {
              const IconComponent = subject.icon;
              return (
                <Card 
                  key={`grade10-${subject.name}`}
                  className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-all hover:scale-105"
                  onClick={() => handleSubjectClick(subject.name, '10')}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-full ${subject.color} flex items-center justify-center mx-auto mb-3`}>
                      <IconComponent className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                    </div>
                    <h3 className="text-sm text-black dark:text-white">{subject.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Subject Action Modal */}
      <SubjectActionModal
        isOpen={showSubjectModal}
        onClose={() => setShowSubjectModal(false)}
        subject={selectedSubject}
        grade={selectedGrade}
        onSelectAction={handleActionSelect}
      />
    </div>
  );
}