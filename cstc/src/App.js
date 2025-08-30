import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';
import { AuthModal } from './components/AuthModal';
import { Studies } from './components/Studies';
import { Quizzes } from './components/Quizzes';
import { Settings } from './components/Settings';
import { Contact } from './components/Contact';
import { About } from './components/About';

export interface User {
  id: string;
  username: string;
  email: string;
}

export interface NavigationParams {
  grade?: string;
  subject?: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('landing');
  const [navigationParams, setNavigationParams] = useState<NavigationParams>({});
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [brightness, setBrightness] = useState(100);

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('tutoring_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('home');
    }

    // Check for saved theme preferences
    const savedDarkMode = localStorage.getItem('dark_mode') === 'true';
    const savedBrightness = localStorage.getItem('brightness') || '100';
    setIsDarkMode(savedDarkMode);
    setBrightness(parseInt(savedBrightness));
  }, []);

  useEffect(() => {
    // Apply dark mode
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('dark_mode', isDarkMode.toString());
  }, [isDarkMode]);

  useEffect(() => {
    // Apply brightness
    document.documentElement.style.filter = `brightness(${brightness}%)`;
    localStorage.setItem('brightness', brightness.toString());
  }, [brightness]);

  const handleLogin = (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('tutoring_users') || '[]');
    const user = users.find((u: any) => u.username === username && u.password === password);
    
    if (user) {
      const userSession = { id: user.id, username: user.username, email: user.email };
      setUser(userSession);
      localStorage.setItem('tutoring_user', JSON.stringify(userSession));
      setShowAuthModal(false);
      setCurrentPage('home');
      return true;
    }
    return false;
  };

  const handleRegister = (email: string, username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('tutoring_users') || '[]');
    
    // Check if username or email already exists
    if (users.some((u: any) => u.username === username || u.email === email)) {
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      username,
      password
    };
    
    users.push(newUser);
    localStorage.setItem('tutoring_users', JSON.stringify(users));
    
    const userSession = { id: newUser.id, username: newUser.username, email: newUser.email };
    setUser(userSession);
    localStorage.setItem('tutoring_user', JSON.stringify(userSession));
    setShowAuthModal(false);
    setCurrentPage('home');
    return true;
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tutoring_user');
    setCurrentPage('landing');
  };

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const navigateToPage = (page: string, params?: NavigationParams) => {
    setCurrentPage(page);
    setNavigationParams(params || {});
  };

  const renderCurrentPage = () => {
    if (!user && currentPage !== 'landing') {
      return <LandingPage onOpenAuth={openAuthModal} />;
    }

    switch (currentPage) {
      case 'landing':
        return <LandingPage onOpenAuth={openAuthModal} />;
      case 'home':
        return <Dashboard onNavigateToPage={navigateToPage} />;
      case 'about':
        return <About />;
      case 'studies':
        return <Studies initialGrade={navigationParams.grade} initialSubject={navigationParams.subject} />;
      case 'quizzes':
        return <Quizzes initialGrade={navigationParams.grade} initialSubject={navigationParams.subject} />;
      case 'settings':
        return <Settings 
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          brightness={brightness}
          setBrightness={setBrightness}
          onLogout={handleLogout}
        />;
      case 'contact':
        return <Contact />;
      default:
        return <Dashboard onNavigateToPage={navigateToPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {user && (
        <Navigation 
          user={user}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          onLogout={handleLogout}
          onNavigateToPage={navigateToPage}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          brightness={brightness}
          setBrightness={setBrightness}
        />
      )}
      
      {renderCurrentPage()}
      
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}
    </div>
  );
}