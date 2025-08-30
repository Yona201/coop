import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { FileText, Eye } from 'lucide-react';
import quizImage from 'figma:asset/6a6d724c1bae169ed941709c34d465e45ec5bc2e.png';

interface QuizReferenceProps {
  grade: string;
  subject: string;
  unit: string;
}

export function QuizReference({ grade, subject, unit }: QuizReferenceProps) {
  if (grade !== "10" || subject !== "BIOLOGY" || unit !== "Sub-fields of Biology") {
    return null;
  }

  return (
    <Card className="border-black dark:border-white bg-white dark:bg-black mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-black dark:text-white flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Quiz Reference Material
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Official quiz questions for {subject} - {unit}
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Badge variant="outline" className="border-green-500 text-green-600">
              Grade {grade}
            </Badge>
            <Badge variant="outline" className="border-blue-500 text-blue-600">
              {subject}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Eye className="w-4 h-4" />
            <span>Reference: Official Biology Quiz Questions</span>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <img 
              src={quizImage} 
              alt="Grade 10 Biology Quiz Questions" 
              className="w-full h-auto rounded-lg shadow-sm"
            />
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-500">
            <p className="mb-2">
              <strong>Question Distribution:</strong>
            </p>
            <ul className="space-y-1 ml-4">
              <li>• Easy: 7 questions covering basic biology concepts</li>
              <li>• Medium: 7 questions on specialized branches and applications</li>
              <li>• Hard: 2 questions on complex biological interactions</li>
            </ul>
            <p className="mt-3">
              <strong>Topics Covered:</strong> Sub-fields of Biology, Zoology, Botany, Microbiology, 
              Taxonomy, Applied Biology, Histology, Cytology, Molecular Biology, Anatomy, 
              Morphology, Biotechnology, Ecology, Embryology
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}