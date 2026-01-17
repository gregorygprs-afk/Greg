
import React from 'react';
import type { ProjectData } from '../types';
import Card from './common/Card';

const DashboardView: React.FC<{ project: ProjectData }> = ({ project }) => {
  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-4xl font-bold text-brand-accent">Resumo Geral</h2>
          <p className="text-brand-muted">Visão do projeto: {project.projectName}</p>
        </div>
        <div className="text-right">
          <span className="text-xs uppercase tracking-widest text-brand-muted">Conceito Central Ativo</span>
          <p className="text-2xl font-black italic text-brand-accent">{project.mainConcept || "A definir"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="O que torna o artista único" className="bg-brand-surface border-l-4 border-brand-accent">
          <p className="text-sm italic">"{project.phase1.uniqueTrait || "Descreva aqui o diferencial..."}"</p>
        </Card>
        
        <Card title="Perfil de Personalidade">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center font-bold text-brand-bg">
              {Object.keys(project.phase1.archetypes).length > 0 ? "✓" : "?"}
            </div>
            <p className="font-bold">Mapeamento em curso</p>
          </div>
        </Card>

        <Card title="Eficiência do Show">
          <div className="flex gap-2">
            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
               <div className="h-full bg-brand-accent" style={{width: '65%'}}></div>
            </div>
            <span className="text-xs font-mono">65%</span>
          </div>
          <p className="text-[10px] text-brand-muted uppercase mt-2">Conexão com o público detectada</p>
        </Card>

        <Card title="Próximas Tarefas" className="md:col-span-2">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {['Definição Estratégica', 'Sessão de Fotos', 'Ajuste de Setlist'].map(item => (
              <div key={item} className="flex-shrink-0 px-4 py-2 bg-brand-bg border border-gray-700 rounded-lg text-xs font-semibold">
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card title="Mensagem da Marca" className="bg-brand-accent text-brand-bg">
            <p className="font-black text-xl italic tracking-tight">
              "{project.mainConcept ? `MANIFESTO: ${project.mainConcept}` : 'Defina a essência do artista na Identidade.'}"
            </p>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
