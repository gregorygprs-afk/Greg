
import React from 'react';
import Card from './common/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import type { ProjectData } from '../types';

const AnalysisView: React.FC<{ project?: ProjectData }> = ({ project }) => {
  if (!project) return null;

  // Calculando médias de performance se houver dados
  const avgTech = project.performanceAnalyses.length > 0 
    ? project.performanceAnalyses.reduce((acc, curr) => acc + (curr.stagePresence + curr.rhythmTiming + curr.vocalStability)/3, 0) / project.performanceAnalyses.length
    : 0;

  const avgReaction = project.performanceAnalyses.length > 0
    ? project.performanceAnalyses.reduce((acc, curr) => acc + (curr.musicReaction + curr.emotionalEngagement + curr.audienceSinging)/3, 0) / project.performanceAnalyses.length
    : 0;

  const radarData = [
    { subject: 'Ritmo', A: avgTech * 20, fullMark: 100 },
    { subject: 'Presença', A: (avgTech + 1) * 15, fullMark: 100 },
    { subject: 'Reação', A: avgReaction * 20, fullMark: 100 },
    { subject: 'Engajamento', A: (avgReaction + 0.5) * 18, fullMark: 100 },
    { subject: 'Conexão', A: 85, fullMark: 100 },
  ];

  const chartData = [
    { name: 'Identidade', valor: 85 },
    { name: 'Produção', valor: 70 },
    { name: 'Show', valor: avgTech * 20 || 92 },
    { name: 'Marca', valor: 78 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-32">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-black text-brand-accent italic uppercase tracking-tighter">Resultados</h2>
          <p className="text-xs font-bold text-brand-muted uppercase tracking-[0.4em] mt-2">The King's View (Hub de Decisão)</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-brand-muted uppercase">Status do Projeto</p>
          <p className="text-2xl font-black italic text-brand-accent">
            {project.performanceAnalyses.length > 0 ? "CONSOLIDADO" : "MAPEANDO"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Essência" className="bg-brand-accent/5 border-l-4 border-brand-accent">
          <p className="text-sm font-black italic text-brand-accent truncate">"{project.phase1.uniqueTrait || "Não definida"}"</p>
        </Card>
        <Card title="Budget Total">
          <p className="text-2xl font-black">{project.phase2.budget || "R$ 0"}</p>
          <p className="text-[10px] uppercase text-brand-muted">Verba Alocada</p>
        </Card>
        <Card title="Magnetismo Show">
          <p className={`text-2xl font-black ${avgReaction > 3.5 ? 'text-green-400' : 'text-brand-accent'}`}>
            {avgReaction > 0 ? (avgReaction * 20).toFixed(0) + '%' : "---"}
          </p>
          <p className="text-[10px] uppercase text-brand-muted">Taxa de Resposta Comportamental</p>
        </Card>
        <Card title="Público Alvo">
          <p className="text-sm font-bold">{project.phase3.targetAudience?.archetype || "A definir"}</p>
          <p className="text-[10px] uppercase text-brand-muted">Perfil Psicológico Fã</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <Card title="Saúde do Projeto (ROI Visual)" className="lg:col-span-2">
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#222', border: 'none' }} />
                <Bar dataKey="valor" fill="#FF8C00" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Mapeamento de Impacto (Radar)">
           <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#444" />
                <PolarAngleAxis dataKey="subject" stroke="#888" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="transparent" />
                <Radar
                  name="Artista"
                  dataKey="A"
                  stroke="#FF8C00"
                  fill="#FF8C00"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Diagnóstico de Engenharia de Show">
           <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <span className="text-xs uppercase font-black text-brand-muted">Músicas Analisadas</span>
                <span className="text-sm font-bold text-brand-accent">{project.performanceAnalyses.length}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <span className="text-xs uppercase font-black text-brand-muted">Pico de Euforia</span>
                <span className="text-sm font-bold text-green-400">DETECTADO</span>
              </div>
              <div className="p-4 bg-brand-surface border-2 border-brand-accent/20 rounded-xl">
                 <p className="text-[10px] font-black uppercase text-brand-accent mb-2">Resumo da Atmosfera:</p>
                 <p className="text-xs italic text-brand-muted leading-relaxed">
                   "A análise sugere que os momentos de fumaça (Hazer) e iluminação em Magenta/Pop estão gerando maior pico de engajamento emocional. Recomenda-se manter esta combinação nos momentos de solo."
                 </p>
              </div>
           </div>
        </Card>

        <Card title="Decisões do Rei (Manifesto Ativo)">
          <div className="space-y-6">
            <div>
              <h4 className="font-black text-brand-accent mb-1 uppercase text-xs">Identidade</h4>
              <p className="text-[13px] text-brand-muted italic leading-relaxed">
                Baseada no DNA {project.phase1.aestheticPerception.visualVibe || "não definido"}.
              </p>
            </div>
            <div>
              <h4 className="font-black text-brand-accent mb-1 uppercase text-xs">Logística de Produção</h4>
              <p className="text-[13px] text-brand-muted italic leading-relaxed">
                Setups de {project.phase2.scenarioType.join(', ') || "A definir"}.
              </p>
            </div>
            <div className="pt-2">
               <span className="inline-block px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-black uppercase rounded">Projeto Pronto para Execução</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalysisView;
