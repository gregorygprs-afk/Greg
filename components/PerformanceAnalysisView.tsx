
import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import RatingScale from './common/RatingScale';
import TextAreaField from './common/TextAreaField';
import InputField from './common/InputField';
import MultiChoiceQuestion from './common/MultiChoiceQuestion';
import { PlusIcon, SparklesIcon, InfoIcon } from './icons/Icons';
import type { SongPerformance, ProjectData } from '../types';

const AUDIENCE_STRUCTURES = [
  { label: 'Solo', value: 'Solo' },
  { label: 'Casais', value: 'Casais' },
  { label: 'Grupos (Amigos)', value: 'Grupos' },
  { label: 'Famílias', value: 'Familias' },
];

const LIGHTING_TYPES = [
  { label: 'Wash (Banho)', value: 'Wash' },
  { label: 'Spot (Foco)', value: 'Spot' },
  { label: 'Beam (Feixe)', value: 'Beam' },
  { label: 'Strobo', value: 'Strobo' },
  { label: 'Blackout', value: 'Blackout' },
  { label: 'Luz Lateral', value: 'Lateral' },
];

const VJ_STYLES = [
  { label: 'Abstrato/Textura', value: 'Abstrato' },
  { label: 'Narrativo/Cinematográfico', value: 'Narrativo' },
  { label: 'Lyric Video', value: 'Lyric' },
  { label: 'Minimalista/Geométrico', value: 'Minimalista' },
  { label: 'Glitch Art', value: 'Glitch' },
];

const FX_OPTIONS = [
  { label: 'Fumaça (Hazer)', value: 'Smoke' },
  { label: 'CO2 (Jatos)', value: 'CO2' },
  { label: 'Sparkular (Faíscas)', value: 'Sparkular' },
  { label: 'Papel Picado', value: 'Confetti' },
  { label: 'Laser', value: 'Laser' },
];

const COLOR_OPTIONS = [
  { label: 'Branco Frio', value: 'BrancoFrio' },
  { label: 'Ambar/Quente', value: 'Quente' },
  { label: 'Vermelho/Paixão', value: 'Vermelho' },
  { label: 'Azul/Melancolia', value: 'Azul' },
  { label: 'Verde/Psicodélico', value: 'Verde' },
  { label: 'Magenta/Pop', value: 'Magenta' },
];

const PerformanceAnalysisView: React.FC<{ project?: ProjectData, onProjectDataChange?: (data: Partial<ProjectData>) => void }> = ({ project, onProjectDataChange }) => {
  const [songs, setSongs] = useState<SongPerformance[]>(project?.performanceAnalyses || []);
  const [activeId, setActiveId] = useState(songs[0]?.id || '');
  const activeSong = songs.find(s => s.id === activeId);

  useEffect(() => {
    if (project?.performanceAnalyses) {
      setSongs(project.performanceAnalyses);
      if (!activeId && project.performanceAnalyses.length > 0) {
        setActiveId(project.performanceAnalyses[0].id);
      }
    }
  }, [project?.performanceAnalyses]);

  const updateActive = (updates: Partial<SongPerformance>) => {
    const newSongs = songs.map(s => s.id === activeId ? { ...s, ...updates } : s);
    setSongs(newSongs);
    onProjectDataChange?.({ performanceAnalyses: newSongs });
  };

  const handleAddSong = () => {
    const newSong: SongPerformance = { 
      id: `s-${Date.now()}`, 
      title: 'Nova Música', 
      vocalStability: 3, 
      micManagement: 3,
      visualConnection: 3,
      posturePrecision: 3,
      textMemory: 3,
      rhythmTiming: 3,
      stagePresence: 3,
      spaceUsage: 3,
      audienceSinging: 3, 
      phoneUsage: 3,
      euphoriaPeaks: 3,
      absoluteSilence: 3,
      musicReaction: 3,
      emotionalEngagement: 3,
      genreAcceptance: '',
      lightingType: [],
      vjStyle: 'Abstrato',
      fxEffects: [],
      lightingEnergy: 3,
      mainColors: [],
      audienceStructure: 'Solo',
      stagePosition: ''
    };
    const updatedSongs = [...songs, newSong];
    setSongs(updatedSongs);
    setActiveId(newSong.id);
    onProjectDataChange?.({ performanceAnalyses: updatedSongs });
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-32">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-black text-brand-accent italic uppercase tracking-tighter">Análise de Show</h2>
          <p className="text-xs text-brand-muted font-bold uppercase tracking-widest">Mapeamento de Reação e Atmosfera</p>
        </div>
        <Button onClick={handleAddSong} className="text-xs font-black uppercase"><PlusIcon /> Adicionar Música</Button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-800 pb-2">
        {songs.map(s => (
          <button 
            key={s.id} 
            onClick={() => setActiveId(s.id)} 
            className={`px-4 py-2 text-[10px] font-black italic rounded whitespace-nowrap transition-all ${activeId === s.id ? 'bg-brand-accent text-brand-bg shadow-lg scale-105' : 'bg-brand-surface text-brand-muted hover:bg-gray-700'}`}
          >
            {s.title.toUpperCase()}
          </button>
        ))}
      </div>

      {activeSong && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* COLUNA 1: TÉCNICA */}
          <Card title="Técnica & Interpretação" className="border-l-4 border-brand-accent">
            <RatingScale label="Estabilidade Vocal" description="Controle de fôlego/afinação" value={activeSong.vocalStability} onChange={v => updateActive({ vocalStability: v })} name="vocal" />
            <RatingScale label="Gestão de Microfone" description="Distância e manuseio técnico" value={activeSong.micManagement} onChange={v => updateActive({ micManagement: v })} name="mic" />
            <RatingScale label="Ritmo / Timing" description="Sincronia e precisão métrica" value={activeSong.rhythmTiming} onChange={v => updateActive({ rhythmTiming: v })} name="rhythm" />
            <RatingScale label="Presença de Palco" description="Magnetismo e domínio da cena" value={activeSong.stagePresence} onChange={v => updateActive({ stagePresence: v })} name="presence" />
            <RatingScale label="Uso do Espaço" description="Exploração física do palco" value={activeSong.spaceUsage} onChange={v => updateActive({ spaceUsage: v })} name="space" />
            <RatingScale label="Conexão Visual" description="Foco no público/câmera" value={activeSong.visualConnection} onChange={v => updateActive({ visualConnection: v })} name="visual" />
          </Card>

          {/* COLUNA 2: COMPORTAMENTAL */}
          <Card title="Impacto Comportamental">
            <RatingScale label="Reação à Música" description="Dança, gritos, resposta física" value={activeSong.musicReaction} onChange={v => updateActive({ musicReaction: v })} name="reaction" />
            <RatingScale label="Engajamento Emocional" description="Aplausos, silêncio contemplativo" value={activeSong.emotionalEngagement} onChange={v => updateActive({ emotionalEngagement: v })} name="emotional" />
            <RatingScale label="Canto Coletivo" description="Público cantando letra" value={activeSong.audienceSinging} onChange={v => updateActive({ audienceSinging: v })} name="sing" />
            <RatingScale label="Uso de Celulares" description="Gravação e registros" value={activeSong.phoneUsage} onChange={v => updateActive({ phoneUsage: v })} name="phone" />
            <RatingScale label="Picos de Euforia" description="Picos de adrenalina no set" value={activeSong.euphoriaPeaks} onChange={v => updateActive({ euphoriaPeaks: v })} name="euphoria" />
            
            <div className="mt-8">
              <MultiChoiceQuestion 
                label="Estrutura do Público" 
                options={AUDIENCE_STRUCTURES} 
                type="radio" 
                selectedValues={activeSong.audienceStructure} 
                onChange={(val) => updateActive({ audienceStructure: val as string })} 
                name="audience_struct" 
              />
            </div>
          </Card>

          {/* COLUNA 3: ENGENHARIA DE EFEITOS */}
          <div className="space-y-8">
            <Card title="Atmosfera & Efeitos (VFX)" className="bg-brand-accent/5 border-brand-accent/20">
              <MultiChoiceQuestion 
                label="Engenharia de Luz" 
                options={LIGHTING_TYPES} 
                type="checkbox" 
                selectedValues={activeSong.lightingType || []} 
                onChange={(vals) => updateActive({ lightingType: vals as string[] })} 
                name="light_type" 
              />
              
              <div className="my-6">
                <RatingScale label="Energia da Luz" description="Intensidade e velocidade de troca" value={activeSong.lightingEnergy} onChange={v => updateActive({ lightingEnergy: v })} name="light_energy" />
              </div>

              <MultiChoiceQuestion 
                label="Estilo de VJ / Telão" 
                options={VJ_STYLES} 
                type="radio" 
                selectedValues={activeSong.vjStyle} 
                onChange={(val) => updateActive({ vjStyle: val as string })} 
                name="vj_style" 
              />

              <div className="mt-6">
                <MultiChoiceQuestion 
                  label="Efeitos Especiais (FX)" 
                  options={FX_OPTIONS} 
                  type="checkbox" 
                  selectedValues={activeSong.fxEffects || []} 
                  onChange={(vals) => updateActive({ fxEffects: vals as string[] })} 
                  name="fx_effects" 
                />
              </div>

              <div className="mt-6">
                <MultiChoiceQuestion 
                  label="Paleta de Cores" 
                  options={COLOR_OPTIONS} 
                  type="checkbox" 
                  selectedValues={activeSong.mainColors || []} 
                  onChange={(vals) => updateActive({ mainColors: vals as string[] })} 
                  name="colors" 
                />
              </div>
            </Card>

            <Card title="Observações de Direção">
              <TextAreaField 
                label="Insight do Rei" 
                placeholder="Ex: O fumo deve ser ativado antes do refrão..." 
                value={activeSong.stagePosition} 
                onChange={e => updateActive({ stagePosition: e.target.value })} 
                rows={4}
                className="bg-brand-bg/60"
              />
            </Card>
          </div>

        </div>
      )}
    </div>
  );
};

export default PerformanceAnalysisView;
