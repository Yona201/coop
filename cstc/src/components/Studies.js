import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { 
  Calculator, Atom, Beaker, Heart, Globe, Clock, TrendingUp, 
  FileText, MessageSquare, Laptop, BookOpen, FileText as NotesIcon, 
  CreditCard, Book, User 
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

const studyMethods = [
  { 
    id: 'notes', 
    name: 'Notes', 
    icon: NotesIcon, 
    description: 'Comprehensive study notes and summaries',
    color: 'bg-blue-500 hover:bg-blue-600' 
  },
  { 
    id: 'flashcards', 
    name: 'Flashcards', 
    icon: CreditCard, 
    description: 'Interactive flashcards for quick review',
    color: 'bg-green-500 hover:bg-green-600' 
  },
  { 
    id: 'textbook', 
    name: 'Original Textbook', 
    icon: Book, 
    description: 'Access to original curriculum textbooks',
    color: 'bg-purple-500 hover:bg-purple-600' 
  },
  { 
    id: 'custom', 
    name: 'Custom Way', 
    icon: User, 
    description: 'Personalized study materials and methods',
    color: 'bg-orange-500 hover:bg-orange-600' 
  },
];

interface StudiesProps {
  initialGrade?: string;
  initialSubject?: string;
}

export function Studies({ initialGrade, initialSubject }: StudiesProps) {
  const [selectedGrade, setSelectedGrade] = useState(initialGrade || '9');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(initialSubject || null);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  // Reset selections when initial props change
  useEffect(() => {
    if (initialGrade) setSelectedGrade(initialGrade);
    if (initialSubject) setSelectedSubject(initialSubject);
  }, [initialGrade, initialSubject]);

  const handleSubjectClick = (subjectName: string) => {
    setSelectedSubject(subjectName);
    setSelectedMethod(null);
  };

  const handleMethodClick = (method: string) => {
    setSelectedMethod(method);
    // In a real implementation, this would open the specific study material
    alert(`Opening ${method} for ${selectedSubject} - Grade ${selectedGrade}`);
  };

  // If method is selected, show study interface (placeholder)
  if (selectedSubject && selectedMethod) {
    const method = studyMethods.find(m => m.id === selectedMethod);
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedMethod(null)}
            className="mb-4 border-black dark:border-white text-black dark:text-white"
          >
            ← Back to Study Methods
          </Button>
          <div className="flex items-center space-x-2 mb-4">
            <h1 className="text-2xl text-black dark:text-white">{selectedSubject} - {method?.name}</h1>
            <Badge variant="outline" className="border-black dark:border-white text-black dark:text-white">
              Grade {selectedGrade}
            </Badge>
          </div>
        </div>

        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">
              {method?.name} Content
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              {selectedSubject} study materials for Grade {selectedGrade}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                Study content for {method?.name} will be loaded here
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                This is where students would access their {method?.name.toLowerCase()} for {selectedSubject}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If subject is selected, show study methods
  if (selectedSubject) {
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
          <p className="text-gray-600 dark:text-gray-400">Choose your preferred study method:</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {studyMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <Card 
                key={method.id} 
                className="border-black dark:border-white bg-white dark:bg-black cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleMethodClick(method.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center text-black dark:text-white">
                    <IconComponent className="w-5 h-5 mr-2" />
                    {method.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {method.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className={`w-full text-white ${method.color}`}>
                    Access {method.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Default view - show grade tabs and subjects
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-4 text-black dark:text-white">Studies</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Access comprehensive study materials with multiple learning methods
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
              <CardTitle className="text-black dark:text-white">Grade 9 Studies</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Select a subject to access study materials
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
              <CardTitle className="text-black dark:text-white">Grade 10 Studies</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Select a subject to access study materials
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