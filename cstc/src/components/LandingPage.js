import React from 'react';
import { Button } from './ui/button';
import logoImage from 'figma:asset/ce8204bc678bd46214e7b6e89279526d04c08d6d.png';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-8">
      <div className="text-center max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="CSTC Logo" 
            className="w-24 h-24 mx-auto mb-4 object-contain"
          />
        </div>
        
        {/* Club Name */}
        <h1 className="text-4xl md:text-6xl mb-6 tracking-wide uppercase">
          Cooperative Student Tutoring Club
        </h1>
        
        {/* Motto */}
        <p className="text-xl md:text-2xl mb-12 italic text-gray-700">
          "Master Today, Shape Tomorrow"
        </p>
        
        {/* Authentication Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={() => onOpenAuth('register')}
            className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-lg min-w-48"
          >
            Create Your Account
          </Button>
          
          <Button 
            onClick={() => onOpenAuth('login')}
            variant="outline"
            className="border-black text-black hover:bg-black hover:text-white px-8 py-3 text-lg min-w-48"
          >
            Sign In
          </Button>
        </div>
        
        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <h3 className="text-lg mb-2">Grade 9 Students</h3>
            <p className="text-gray-600">Get your grade 9 study tools and quizzes here</p>
          </div>
          <div className="text-center">
            <h3 className="text-lg mb-2">Grade 10 Students</h3>
            <p className="text-gray-600">Get your grade 10 study tools and quizzes here</p>
          </div>
        </div>
      </div>
    </div>
  );
}