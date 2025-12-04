import { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { LogOut, Moon, Sun } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import logoLightMode from 'figma:asset/7d87694cd2ad405bd923abc02337a3dcdff1425d.png';
import logoDarkMode from 'figma:asset/65671f4230f85d8a1993990d2cc7985092a3adba.png';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {WEMANAGE_ROUTES } from './router/Routes';
import { AIAssistant } from './components/AIAssistant';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState<'sme' | 'bank' | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // Check localStorage for auth state
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const name = localStorage.getItem('userName');
    const role = localStorage.getItem('userRole') as 'sme' | 'bank' | null;
    
    if (token && name && role) {
      setAccessToken(token);
      setUserName(name);
      setUserRole(role);
    }
  }, []);

  const handleLogout = () => {
    setAccessToken(null);
    setUserName('');
    setUserRole(null);
    localStorage.clear();
    window.location.href = '/';
  };

  const routes = createBrowserRouter([
    ...WEMANAGE_ROUTES,
  ]);

  const showHeader = userRole !== null;
  const showAI = accessToken && userRole !== null;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      
      {/* Dark Mode & Logout - Always Visible */}
      {!showHeader && (
        <div className="fixed top-4 right-4 z-50 flex gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 w-9 md:h-10 md:w-10 bg-background/80 backdrop-blur-sm border shadow-md"
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          
          {accessToken && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleLogout}
              className="h-9 w-9 md:h-10 md:w-10 bg-background/80 backdrop-blur-sm border shadow-md"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      )}
      
      {/* HEADER */}
      {showHeader && (
        <header className="sticky top-0 z-10 border-b bg-background overflow-x-hidden">
          <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between max-w-full">
            <div className="flex items-center gap-2 md:gap-3 min-w-0">
              <img src={logoLightMode} alt="WeManage" className="h-6 md:h-8 w-auto dark:hidden flex-shrink-0" />
              <img src={logoDarkMode} alt="WeManage" className="h-6 md:h-8 w-auto hidden dark:block flex-shrink-0" />

              <div className="min-w-0">
                <h1 className="text-primary text-base md:text-2xl truncate">WeManage</h1>
                <p className="text-muted-foreground text-xs md:text-sm hidden sm:block">
                  {userRole === 'bank' ? 'Bank Portal' : 'SME Lending'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs md:text-sm text-muted-foreground hidden lg:inline">Welcome, {userName}</span>

              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setDarkMode(!darkMode)}
                className="h-8 w-8 md:h-9 md:w-9"
                title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {darkMode ? <Sun className="h-4 w-4 md:h-5 md:w-5" /> : <Moon className="h-4 w-4 md:h-5 md:w-5" />}
              </Button>

              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="h-8 md:h-9 px-2 md:px-3"
              >
                <LogOut className="h-3 w-3 md:h-4 md:w-4 md:mr-2" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>
      )}

      {/* ROUTER RENDERING HERE */}
      <RouterProvider router={routes} />

      {showAI && <AIAssistant />}
      <Toaster />
    </div>
  );
}
