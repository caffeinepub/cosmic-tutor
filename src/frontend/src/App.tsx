import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Rocket, Moon, Sparkles, Trophy, MessageSquare } from 'lucide-react';
import LearnSection from './features/learn/LearnSection';
import TutorChat from './features/tutor/TutorChat';
import ProgressView from './features/progress/ProgressView';
import LoginButton from './features/auth/LoginButton';
import ProfileSetupDialog from './features/auth/ProfileSetupDialog';
import { cosmicKnowledge } from './content/cosmicKnowledge';

export default function App() {
  const [activeTab, setActiveTab] = useState('solar-system');
  const [showTutor, setShowTutor] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <ProfileSetupDialog />
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/cosmic-tutor-logo.dim_512x512.png" 
              alt="Cosmic Tutor" 
              className="h-10 w-10"
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight">Cosmic Tutor</h1>
              <p className="text-xs text-muted-foreground">Explore the Universe</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTutor(!showTutor)}
              className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
            >
              <MessageSquare className="h-4 w-4" />
              AI Tutor
            </button>
            <LoginButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/assets/generated/cosmic-hero-bg.dim_1920x1080.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="container relative py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Journey Through the Cosmos
            </h2>
            <p className="text-lg text-muted-foreground md:text-xl">
              Learn about the Solar System, Black Holes, and Stars with interactive lessons, quizzes, and an AI tutor
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="solar-system" className="gap-2">
              <Rocket className="h-4 w-4" />
              <span className="hidden sm:inline">Solar System</span>
            </TabsTrigger>
            <TabsTrigger value="black-holes" className="gap-2">
              <Moon className="h-4 w-4" />
              <span className="hidden sm:inline">Black Holes</span>
            </TabsTrigger>
            <TabsTrigger value="stars" className="gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Stars</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="gap-2">
              <Trophy className="h-4 w-4" />
              <span className="hidden sm:inline">Progress</span>
            </TabsTrigger>
          </TabsList>

          <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
            <div>
              <TabsContent value="solar-system" className="mt-0">
                <LearnSection topic="solar-system" content={cosmicKnowledge.solarSystem} />
              </TabsContent>

              <TabsContent value="black-holes" className="mt-0">
                <LearnSection topic="black-holes" content={cosmicKnowledge.blackHoles} />
              </TabsContent>

              <TabsContent value="stars" className="mt-0">
                <LearnSection topic="stars" content={cosmicKnowledge.stars} />
              </TabsContent>

              <TabsContent value="progress" className="mt-0">
                <ProgressView />
              </TabsContent>
            </div>

            {/* AI Tutor Sidebar */}
            {showTutor && (
              <div className="hidden lg:block">
                <div className="sticky top-24">
                  <TutorChat />
                </div>
              </div>
            )}
          </div>
        </Tabs>

        {/* Mobile Tutor */}
        {showTutor && (
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background lg:hidden">
            <div className="container max-h-[60vh] overflow-hidden py-4">
              <TutorChat />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 mt-16">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2026. Built with ❤️ using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">caffeine.ai</a></p>
        </div>
      </footer>
    </div>
  );
}
