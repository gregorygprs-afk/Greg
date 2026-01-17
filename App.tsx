
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { AppView } from './types';
import type { ProjectData, User, SongPerformance } from './types';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import Phase1View from './components/Phase1View';
import Phase2View from './components/Phase2View';
import Phase3View from './components/Phase3View';
import PerformanceAnalysisView from './components/PerformanceAnalysisView';
import AnalysisView from './components/AnalysisView';
import MyBlockView from './components/MyBlockView';
import LoginView from './components/LoginView';
import { HamburgerIcon } from './components/icons/Icons';

const APP_STORAGE_KEY = 'gregsillva-projects-v5';
const AUTH_TOKEN_KEY = 'gregsillva-auth-token';
const USER_INFO_KEY = 'gregsillva-user-info';

const createDefaultProject = (name: string): ProjectData => ({
  id: `project-${Date.now()}`,
  projectName: name,
  mainConcept: "",
  phase1: {
    artistName: "",
    uniqueTrait: "",
    archetypes: {}, 
    pillars: { emocionabilidade: 0, sociabilidade: 0, fisicalidade: 0, intelectualidade: 0, personalidade: 0, moralidade: 0, performance: 0 },
    history: "",
    behavioralAnswers: {},
    aestheticPerception: {
      preferredPhotoSide: "", favoredColors: "",
      topSize: "", bottomSize: "", shoeSize: "",
      accessoriesUsage: "", metalPreference: "Prata", visualVibe: "",
      preferredFabrics: "", signatureItem: "", eccentricityLevel: 5
    }
  },
  phase2: {
    projectName: "", budget: "", narrative: "",
    location: { name: "", address: "", contact: "", callTime: "08:00" },
    scenarioType: [],
    wardrobe: { artistAcervo: "", stylistAcervo: "", rentals: "" },
    logistics: { allergies: "", dietaryRestrictions: "", transportType: "", dressingRoomReqs: "", scoutingDone: false, permitsRequired: false, insuranceActive: false },
    team: { director: "", dp: "", artDirector: "", stylist: "", beauty: "", producer: "", artistTeam: "" },
    tech: { camera: "", lenses: "", lighting: "" },
    creative: { scriptFinalized: false, briefing: "", synopsis: "", visualGuideRefs: "", objectives: [] },
    financial: { contingencyMargin: "15%", executionDeadlines: "", businessPlanUrl: "" },
    legal: { ancineRegistry: false, rightsContracts: false, musicLicenses: false, imageRelease: false, corporateStructure: "" },
    strategic: { audienceChannels: [] }
  },
  phase3: {
    strategicQuestions: {},
    targetAudience: { age: "", interests: "", archetype: "" }
  },
  performanceAnalyses: []
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem(AUTH_TOKEN_KEY));
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem(USER_INFO_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [activeView, setActiveView] = useState<AppView>(AppView.Dashboard);
  const [projects, setProjects] = useState<ProjectData[]>(() => {
    try {
      const storedProjects = localStorage.getItem(APP_STORAGE_KEY);
      return storedProjects ? JSON.parse(storedProjects) : [createDefaultProject("Projeto Alpha")];
    } catch (error) {
      return [createDefaultProject("Projeto Alpha")];
    }
  });

  const [activeProjectId, setActiveProjectId] = useState<string | null>(projects[0]?.id || null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('saved');
  
  const projectsRef = useRef(projects);
  useEffect(() => { projectsRef.current = projects; }, [projects]);
  
  useEffect(() => {
    const saveProjects = () => {
      setSaveStatus('saving');
      try {
        localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(projectsRef.current));
        setTimeout(() => setSaveStatus('saved'), 500);
      } catch (error) { setSaveStatus('error'); }
    };
    const interval = setInterval(saveProjects, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSuccess = () => {
    const mockUser: User = { name: 'Diretor Criativo', email: 'greg@sillva.com', picture: 'https://lh3.googleusercontent.com/a/default-user=s96-c' };
    localStorage.setItem(AUTH_TOKEN_KEY, 'simulated');
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setIsAuthenticated(false);
  };

  const activeProject = projects.find(p => p.id === activeProjectId);

  const handleProjectDataChange = useCallback((newData: Partial<ProjectData>) => {
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, ...newData } : p));
  }, [activeProjectId]);

  if (!isAuthenticated) return <LoginView onLoginSuccess={handleLoginSuccess} />;

  const renderActiveView = () => {
    if (!activeProject) return <div>Projeto não encontrado.</div>;
    switch (activeView) {
      case AppView.Dashboard: return <DashboardView project={activeProject} />;
      case AppView.Phase1: return <Phase1View projectData={activeProject} onProjectDataChange={handleProjectDataChange} />;
      case AppView.Phase2: return <Phase2View projectData={activeProject} onProjectDataChange={handleProjectDataChange} />;
      case AppView.Phase3: return <Phase3View project={activeProject} onProjectDataChange={handleProjectDataChange} />;
      case AppView.PerformanceAnalysis: return <PerformanceAnalysisView project={activeProject} onProjectDataChange={handleProjectDataChange} />;
      case AppView.Analysis: return <AnalysisView project={activeProject} />;
      case AppView.MyBlock: return <MyBlockView />;
      default: return <DashboardView project={activeProject} />;
    }
  };

  return (
    <div className="flex h-screen bg-brand-bg text-brand-text font-sans overflow-hidden">
      <Sidebar
        user={user} onLogout={handleLogout} activeView={activeView} setActiveView={setActiveView}
        projects={projects} activeProjectId={activeProjectId} onSelectProject={setActiveProjectId}
        onAddProject={() => {
          const np = createDefaultProject(`Projeto ${projects.length + 1}`);
          setProjects(p => [...p, np]);
          setActiveProjectId(np.id);
        }}
        saveStatus={saveStatus} isMobileOpen={isSidebarOpen} setMobileOpen={setIsSidebarOpen}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden p-4 bg-brand-surface/80 backdrop-blur-sm flex items-center justify-between shadow-md z-10">
          <span className="text-sm font-semibold truncate">{activeProject?.projectName}</span>
          <button onClick={() => setIsSidebarOpen(true)}><HamburgerIcon /></button>
        </header>
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">{renderActiveView()}</main>
      </div>
    </div>
  );
}

export default App;
