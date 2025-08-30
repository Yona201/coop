import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Moon, Sun, Monitor, LogOut, User, Bell, Shield } from 'lucide-react';

interface SettingsProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  brightness: number;
  setBrightness: (brightness: number) => void;
  onLogout: () => void;
}

export function Settings({ 
  isDarkMode, 
  setIsDarkMode, 
  brightness, 
  setBrightness, 
  onLogout 
}: SettingsProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-4 text-black dark:text-white">Settings</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Customize your experience
        </p>
      </div>

      {/* Appearance Settings */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white flex items-center">
            <Monitor className="w-5 h-5 mr-2" />
            Appearance
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Customize how the application looks
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-black dark:text-white" />
              ) : (
                <Sun className="w-5 h-5 text-black dark:text-white" />
              )}
              <div>
                <p className="text-black dark:text-white">Dark Mode</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Toggle between light and dark themes
                </p>
              </div>
            </div>
            <Switch 
              checked={isDarkMode} 
              onCheckedChange={setIsDarkMode}
            />
          </div>

          <Separator className="bg-gray-300 dark:bg-gray-600" />

          {/* Brightness Control */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Sun className="w-5 h-5 text-black dark:text-white" />
                <div>
                  <p className="text-black dark:text-white">Brightness</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Adjust screen brightness
                  </p>
                </div>
              </div>
              <span className="text-sm text-black dark:text-white">{brightness}%</span>
            </div>
            <Slider
              value={[brightness]}
              onValueChange={(value) => setBrightness(value[0])}
              max={150}
              min={50}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>50%</span>
              <span>100%</span>
              <span>150%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Settings */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white flex items-center">
            <User className="w-5 h-5 mr-2" />
            Account
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Manage your account preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-black dark:text-white" />
              <div>
                <p className="text-black dark:text-white">Notifications</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Receive quiz reminders and updates
                </p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="bg-gray-300 dark:bg-gray-600" />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-black dark:text-white" />
              <div>
                <p className="text-black dark:text-white">Privacy Mode</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Hide your progress from other users
                </p>
              </div>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="border-black dark:border-white bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Data Management</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Manage your study data and progress
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            variant="outline" 
            className="w-full border-black dark:border-white text-black dark:text-white"
          >
            Export Study Progress
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
          >
            Reset All Progress
          </Button>
        </CardContent>
      </Card>

      {/* Logout Section */}
      <Card className="border-red-500 bg-white dark:bg-black">
        <CardHeader>
          <CardTitle className="text-red-600 dark:text-red-400 flex items-center">
            <LogOut className="w-5 h-5 mr-2" />
            Sign Out
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Sign out of your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="destructive" 
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                Sign Out
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white dark:bg-black border-black dark:border-white">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-black dark:text-white">
                  Are you sure you want to sign out?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-gray-600 dark:text-gray-400">
                  You will be redirected to the login page and will need to sign in again to access your account.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-black dark:border-white text-black dark:text-white">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction 
                  onClick={onLogout}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Sign Out
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}