import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Users, BookOpen, Target, Award, Clock } from 'lucide-react';
import logoImage from 'figma:asset/ce8204bc678bd46214e7b6e89279526d04c08d6d.png';

export function About() {
  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Study Materials',
      description: 'Access notes, flashcards, textbooks, and custom study methods for all subjects.'
    },
    {
      icon: Target,
      title: 'Progressive Quiz System',
      description: 'Test your knowledge with four difficulty levels: Easy, Medium, Hard, and Extreme.'
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Join a community of students helping each other achieve academic excellence.'
    },
    {
      icon: Award,
      title: 'Track Your Progress',
      description: 'Monitor your improvement across all subjects with detailed progress tracking.'
    }
  ];

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Geography',
    'History', 'Citizenship', 'Economics', 'English', 'Amharic', 'IT'
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <img 
          src={logoImage} 
          alt="CSTC Logo" 
          className="w-20 h-20 mx-auto mb-6 object-contain"
        />
        <h1 className="text-4xl mb-4 text-black dark:text-white">
          Cooperative Student Tutoring Club
        </h1>
        <p className="text-xl italic text-gray-600 dark:text-gray-400 mb-6">
          "Master Today, Shape Tomorrow"
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Our tutoring club is dedicated to helping Grade 9 and 10 students excel in their academic journey. 
          We provide comprehensive study materials, interactive quizzes, and a supportive learning environment 
          to ensure every student reaches their full potential.
        </p>
      </div>

      {/* Mission and Vision */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300">
              To provide accessible, high-quality educational support that empowers students to achieve 
              academic excellence through collaborative learning, comprehensive study materials, and 
              innovative teaching methods.
            </p>
          </CardContent>
        </Card>

        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300">
              To become the leading educational support platform that transforms how students learn, 
              creating a future where every student has the tools and confidence to succeed in their 
              academic pursuits and beyond.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Features */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">What We Offer</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Comprehensive tools and resources for effective learning
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="flex space-x-4">
                  <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2 text-black dark:text-white">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Subjects */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Subjects We Cover</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Complete coverage of Grade 9 and 10 curriculum
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((subject, index) => (
              <div 
                key={index}
                className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg text-center"
              >
                <span className="text-black dark:text-white">{subject}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Our Impact</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Making a difference in student education
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl text-black dark:text-white mb-2">11</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Subjects Covered</p>
            </div>
            <div>
              <div className="text-3xl text-black dark:text-white mb-2">2</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Grade Levels</p>
            </div>
            <div>
              <div className="text-3xl text-black dark:text-white mb-2">4</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Study Methods</p>
            </div>
            <div>
              <div className="text-3xl text-black dark:text-white mb-2">4</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quiz Difficulty Levels</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Call to Action */}
      <Card className="border-black dark:border-white bg-white dark:bg-black text-center">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Ready to Start Learning?</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Join our community of dedicated students and achieve your academic goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Whether you need help with specific subjects or want to improve your overall academic performance, 
            our tutoring club is here to support you every step of the way.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>Available Monday - Saturday • Responsive support team</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}