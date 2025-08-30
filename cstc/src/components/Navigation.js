import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './ui/sheet';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { SubjectActionModal } from './SubjectActionModal';
import { NavigationParams } from '../App';
import { 
  Menu, 
  Home, 
  BookOpen, 
  HelpCircle, 
  Settings as SettingsIcon, 
  Phone, 
  LogOut,
  Calendar,
  Sun
} from 'lucide-react';
import { User } from '../App';
import logoImage from 'figma:asset/ce8204bc678bd46214e7b6e89279526d04c08d6d.png';

interface NavigationProps {
  user: User;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onLogout: () => void;
  onNavigateToPage: (page: string, params?: NavigationParams) => void;
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  brightness: number;
  setBrightness: (brightness: number) => void;
}

export function Navigation({ 
  user, 
  currentPage, 
  setCurrentPage, 
  onLogout,
  onNavigateToPage,
  isDarkMode,
  setIsDarkMode,
  brightness,
  setBrightness
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<string>('9');

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: BookOpen },
    { id: 'studies', label: 'Studies', icon: BookOpen },
    { id: 'quizzes', label: 'Quizzes', icon: HelpCircle },
    { id: 'contact', label: 'Contact Us', icon: Phone },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
  };

  const handleGradeClick = (grade: string) => {
    setSelectedGrade(grade);
    setShowGradeModal(true);
    setIsMenuOpen(false);
  };

  const handleGradeActionSelect = (action: 'studies' | 'quizzes') => {
    onNavigateToPage(action, { grade: selectedGrade });
  };

  return (
    <>
      <nav className="bg-white dark:bg-black border-b border-black dark:border-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Menu and Logo */}
            <div className="flex items-center space-x-4">
              {/* Hamburger Menu */}
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-black dark:text-white">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 bg-white dark:bg-black">
                  <SheetHeader>
                    <SheetTitle className="text-black dark:text-white">Menu</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-4">
                    {/* Grade sections */}
                    <div>
                      <h3 className="font-semibold mb-2 text-black dark:text-white">Grades</h3>
                      <div className="space-y-2 ml-4">
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start text-black dark:text-white"
                          onClick={() => handleGradeClick('9')}
                        >
                          Grade 9
                        </Button>
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start text-black dark:text-white"
                          onClick={() => handleGradeClick('10')}
                        >
                          Grade 10
                        </Button>
                      </div>
                    </div>

                    <Separator className="bg-black dark:bg-white" />

                    {/* Events */}
                    <div>
                      <h3 className="font-semibold mb-2 text-black dark:text-white">Events</h3>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-black dark:text-white ml-4"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Upcoming Events
                      </Button>
                    </div>

                    <Separator className="bg-black dark:bg-white" />

                    {/* Settings */}
                    <div>
                      <h3 className="font-semibold mb-2 text-black dark:text-white">Settings</h3>
                      <div className="space-y-4 ml-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black dark:text-white">Dark Mode</span>
                          <Switch 
                            checked={isDarkMode} 
                            onCheckedChange={setIsDarkMode}
                          />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-black dark:text-white">Brightness</span>
                            <Sun className="w-4 h-4 text-black dark:text-white" />
                          </div>
                          <Slider
                            value={[brightness]}
                            onValueChange={(value) => setBrightness(value[0])}
                            max={150}
                            min={50}
                            step={10}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator className="bg-black dark:bg-white" />

                    {/* Contact and Logout */}
                    <div className="space-y-2">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-black dark:text-white"
                        onClick={() => handleNavClick('contact')}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Contact Us
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-red-600 dark:text-red-400"
                        onClick={onLogout}
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Log Out
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Logo and Name */}
              <div className="flex items-center space-x-2">
                <img 
                  src={logoImage} 
                  alt="CSTC Logo" 
                  className="h-8 w-8 object-contain"
                />
                <span className="font-semibold text-black dark:text-white">CSTC</span>
              </div>
            </div>

            {/* Center - Main Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black ${
                    currentPage === item.id ? 'bg-black text-white dark:bg-white dark:text-black' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              ))}
            </div>

            {/* Right side - User info */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-black dark:text-white">Welcome, {user.username}</span>
              <Button
                variant="ghost"
                size="icon"
                className="text-black dark:text-white md:hidden"
                onClick={() => setCurrentPage('settings')}
              >
                <SettingsIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Grade Action Modal */}
      <SubjectActionModal
        isOpen={showGradeModal}
        onClose={() => setShowGradeModal(false)}
        subject="All Subjects"
        grade={selectedGrade}
        onSelectAction={handleGradeActionSelect}
      />
    </>
  );
}