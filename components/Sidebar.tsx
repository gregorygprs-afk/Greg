
import React, { useState, useEffect } from 'react';
import { AppView, ProjectData, User } from '../types';
import { DashboardIcon, Phase1Icon, Phase2Icon, Phase3Icon, AnalysisIcon, MyBlockIcon, LogoIcon, PerformanceIcon, PlusIcon, LogoutIcon, CloseIcon, CheckIcon } from './icons/Icons';
import Spinner from './common/Spinner';

interface SidebarProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  projects: ProjectData[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onAddProject: () => void;
  user: User | null;
  onLogout: () => void;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  isMobileOpen: boolean;
  setMobileOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, projects, activeProjectId, onSelectProject, onAddProject, user, onLogout, saveStatus, isMobileOpen, setMobileOpen }) => {
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    if (saveStatus === 'saving' || saveStatus === 'error') {
      setShowStatus(true);
    } else if (saveStatus === 'saved') {
      setShowStatus(true);
      const timer = setTimeout(() => setShowStatus(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [saveStatus]);

  const navItems = [
    { view: AppView.Dashboard, label: 'Resumo Geral', icon: <DashboardIcon /> },
    { view: AppView.Phase1, label: 'Identidade & Estilo', icon: <Phase1Icon /> },
    { view: AppView.Phase2, label: 'Visual & Produção', icon: <Phase2Icon /> },
    { view: AppView.Phase3, label: 'Estratégia de Marca', icon: <Phase3Icon /> },
    { view: AppView.PerformanceAnalysis, label: 'Análise de Show', icon: <PerformanceIcon /> },
    { view: AppView.Analysis, label: 'Resultados', icon: <AnalysisIcon /> },
    { view: AppView.MyBlock, label: 'Meu Bloco de Ideias', icon: <MyBlockIcon /> },
  ];

  const handleNavClick = (view: AppView) => {
    setActiveView(view);
    setMobileOpen(false);
  };

  const renderSaveStatus = () => {
    let content = null;
    let colorClass = 'text-brand-muted';

    switch (saveStatus) {
      case 'saving': content = <><Spinner /> Salvando...</>; break;
      case 'saved': content = <><CheckIcon /> Salvo.</>; colorClass = 'text-green-400'; break;
      case 'error': content = <>Erro ao salvar.</>; colorClass = 'text-red-400'; break;
      default: return null;
    }
    return (
      <div className={`flex items-center justify-center gap-2 text-xs transition-opacity duration-500 ${showStatus ? 'opacity-100' : 'opacity-0'} ${colorClass}`}>
        {content}
      </div>
    );
  };


  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-30 transition-opacity lg:hidden ${
          isMobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside className={`w-72 bg-brand-surface p-6 flex flex-col h-full shadow-lg fixed top-0 left-0 z-40 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-4 lg:hidden text-brand-muted hover:text-brand-accent" aria-label="Fechar menu">
            <CloseIcon />
        </button>
        
        <div>
          <div className="flex items-center gap-3 mb-8">
            <LogoIcon />
            <h1 className="text-2xl font-bold text-brand-accent">Greg Sillva</h1>
          </div>
          
          <div className="mb-8 space-y-4">
            <label htmlFor="project-select" className="block text-sm font-medium text-brand-muted">
              Projeto Ativo
            </label>
            {projects.length > 0 ? (
              <select
                id="project-select"
                value={activeProjectId || ''}
                onChange={(e) => onSelectProject(e.target.value)}
                className="w-full bg-brand-bg border border-gray-600 rounded-md px-3 py-2 text-brand-text focus:ring-brand-accent focus:border-brand-accent"
              >
                {projects.map(project => (
                  <option key={project.id} value={project.id}>{project.projectName}</option>
                ))}
              </select>
            ) : (
              <p className="text-sm text-brand-muted text-center py-2">Crie um projeto.</p>
            )}

            <button 
              onClick={onAddProject}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-brand-accent/20 text-brand-accent rounded-lg hover:bg-brand-accent/30 transition-colors"
            >
              <PlusIcon />
              Novo Projeto
            </button>
          </div>
          
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                  activeView === item.view
                    ? 'bg-brand-accent text-brand-bg font-semibold shadow-md'
                    : 'hover:bg-gray-700/50'
                }`}
                disabled={!activeProjectId}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto">
           <div className="h-6 mb-2 flex items-center justify-center">
             {renderSaveStatus()}
          </div>
          {user && (
            <div className="p-3 mb-4 bg-brand-bg rounded-lg">
              <div className="flex items-center gap-3">
                <img src={user.picture} alt="User profile" className="w-10 h-10 rounded-full"/>
                <div>
                  <p className="text-sm font-semibold text-brand-text truncate">{user.name}</p>
                  <p className="text-xs text-brand-muted truncate">{user.email}</p>
                </div>
              </div>
              <button onClick={onLogout} className="w-full mt-3 flex items-center justify-center gap-2 text-sm text-brand-muted hover:text-brand-accent transition-colors">
                <LogoutIcon />
                Sair
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
