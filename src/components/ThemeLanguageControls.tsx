import React from 'react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Moon, Sun, Languages } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { toast } from 'sonner@2.0.3';

export function ThemeLanguageControls() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: Language; flag: string }[] = [
    { code: 'en', flag: '🇺🇸' },
    { code: 'es', flag: '🇪🇸' },
    { code: 'fr', flag: '🇫🇷' },
    { code: 'de', flag: '🇩🇪' },
    { code: 'zh', flag: '🇨🇳' },
    { code: 'ja', flag: '🇯🇵' },
    { code: 'pt', flag: '🇵🇹' },
    { code: 'ar', flag: '🇸🇦' }
  ];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    toast.success(`Language changed to ${t(`lang.${lang}`)}`);
  };

  const handleThemeToggle = () => {
    toggleTheme();
    toast.success(
      isDarkMode 
        ? 'Switched to Light Mode' 
        : 'Switched to Deep Ocean Mode 🌊',
      {
        description: isDarkMode 
          ? 'Welcome back to the surface' 
          : 'Diving into the abyss...'
      }
    );
  };

  return (
    <div className="flex items-center gap-2">
      {/* Language Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            size="sm"
            className="border-cyan-300 text-cyan-700 dark:border-cyan-500 dark:text-cyan-300"
          >
            <Languages className="w-4 h-4 mr-2" />
            {languages.find(l => l.code === language)?.flag}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={language === lang.code ? 'bg-cyan-50 dark:bg-cyan-900/20' : ''}
            >
              <span className="mr-2">{lang.flag}</span>
              {t(`lang.${lang.code}`)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Theme Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={handleThemeToggle}
        className="border-cyan-300 text-cyan-700 dark:border-cyan-500 dark:text-cyan-300"
      >
        {isDarkMode ? (
          <>
            <Sun className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )}
      </Button>
    </div>
  );
}