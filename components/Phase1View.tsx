
import React, { useState, useEffect } from 'react';
import type { ProjectData, Phase1Data, SevenPillars } from '../types';
import Card from './common/Card';
import InputField from './common/InputField';
import TextAreaField from './common/TextAreaField';
import Button from './common/Button';
import MultiChoiceQuestion from './common/MultiChoiceQuestion';
import { InfoIcon, SparklesIcon, CloseIcon, CheckIcon } from './icons/Icons';
import { generateStyleMoodboard, generatePersonalityProfile } from '../services/geminiService';
import Spinner from './common/Spinner';

const behavioralQuestions = [
  { id: 'q1', label: 'Em uma frase, qual o seu "porquê" mais profundo?' },
  { id: 'q2', label: 'Como você quer que o público se sinta após seu show?' },
  { id: 'q3', label: 'Qual seu maior medo artístico atualmente?' },
  { id: 'q4', label: 'O que é absolutamente inegociável na sua carreira?' },
  { id: 'q5', label: 'Se sua música fosse um cheiro, qual seria?' },
  { id: 'q6', label: 'Preferência: Silêncio contemplativo ou caos criativo?' },
  { id: 'q7', label: 'Como você lida com a vulnerabilidade no palco?' },
  { id: 'q8', label: 'Qual legado você deseja deixar para a próxima geração?' },
  { id: 'q9', label: 'Qual artista "lado B" é sua maior inspiração secreta?' },
  { id: 'q10', label: 'Sua criatividade é solar (manhã) ou lunar (noite)?' },
  { id: 'q11', label: 'O que te faz sentir "em casa" visualmente?' },
  { id: 'q12', label: 'Uma cor que define sua sombra (seu lado não revelado)?' },
  { id: 'q13', label: 'Qual palavra você mais detesta que usem para te descrever?' },
  { id: 'q14', label: 'Onde você se vê daqui a exatos 10 anos?' },
  { id: 'q15', label: 'Se você fosse uma marca de luxo, qual seria e por quê?' },
];

const METAL_OPTIONS = [
  { label: 'Dourado (Ouro)', value: 'Ouro' },
  { label: 'Prateado', value: 'Prata' },
  { label: 'Pérolas', value: 'Perolas' },
  { label: 'Grafite/Fume', value: 'Grafite' },
  { label: 'Cobre/Rose', value: 'Rose' },
  { label: 'Mix de Metais', value: 'Mix' },
];

const Phase1View: React.FC<{ projectData: ProjectData, onProjectDataChange: (data: Partial<ProjectData>) => void }> = ({ projectData, onProjectDataChange }) => {
  const [p1, setP1] = useState<Phase1Data>(projectData.phase1);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingMoodboard, setLoadingMoodboard] = useState(false);

  useEffect(() => { setP1(projectData.phase1); }, [projectData]);

  const updateField = (path: string, value: any) => {
    const keys = path.split('.');
    const newData = { ...p1 };
    let current: any = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {};
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setP1(newData);
    onProjectDataChange({ phase1: newData });
  };

  const handleGenerateProfile = async () => {
    setLoadingProfile(true);
    try {
      const analysis = await generatePersonalityProfile(p1);
      updateField('personalityAnalysis', analysis);
    } catch (e) { console.error(e); }
    finally { setLoadingProfile(false); }
  };

  return (
    <div className="space-y-10 animate-fadeIn pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-5xl font-black text-brand-accent italic uppercase tracking-tighter">Identidade & Estratégia</h2>
          <p className="text-brand-muted text-xs font-bold uppercase tracking-[0.4em] mt-2">Dossiê Comportamental e Estético</p>
        </div>
        <div className="flex gap-3">
            <Button onClick={handleGenerateProfile} disabled={loadingProfile} variant="secondary" className="border-2 border-brand-accent/30 text-xs">
                {loadingProfile ? <Spinner /> : <><SparklesIcon /> Analisar Perfil IA</>}
            </Button>
            <Button onClick={() => onProjectDataChange({ phase1: p1 })} className="shadow-2xl font-black italic px-8">
                SALVAR ESTRATÉGIA
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          
          <Card title="Sondagem Comportamental (15 Questões)">
            <p className="text-[10px] text-brand-muted uppercase font-bold mb-6">Mapeamento de Psique Artística</p>
            <div className="grid grid-cols-1 gap-6">
              {behavioralQuestions.map((q) => (
                <TextAreaField 
                  key={q.id}
                  label={q.label}
                  placeholder="Resposta do artista..."
                  value={p1.behavioralAnswers?.[q.id] || ''}
                  onChange={(e) => updateField(`behavioralAnswers.${q.id}`, e.target.value)}
                  rows={2}
                  className="bg-brand-bg/40"
                />
              ))}
            </div>
          </Card>

          {p1.personalityAnalysis && (
            <Card title="Análise de Perfil Artístico (IA)" className="border-2 border-brand-accent/50 bg-brand-accent/5">
              <div className="prose prose-invert max-w-none text-sm leading-relaxed italic text-brand-text">
                {p1.personalityAnalysis.split('\n').map((para, i) => <p key={i} className="mb-4">{para}</p>)}
              </div>
            </Card>
          )}

          <Card title="DNA Visual: Metais e Acabamentos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <MultiChoiceQuestion 
                label="Preferência de Metais/Joalheria"
                options={METAL_OPTIONS}
                type="radio"
                selectedValues={p1.aestheticPerception?.metalPreference || ''}
                onChange={(val) => updateField('aestheticPerception.metalPreference', val)}
                name="metals"
                tooltip="A escolha do metal altera a temperatura visual e o status da imagem."
              />
              <TextAreaField 
                label="Uso de Pedrarias e Pérolas"
                placeholder="Ex: Diamantes cravejados, pérolas clássicas, cristais coloridos..."
                value={p1.aestheticPerception?.accessoriesUsage}
                onChange={(e) => updateField('aestheticPerception.accessoriesUsage', e.target.value)}
                rows={4}
              />
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card title="Pilhares de Atuação">
             {Object.keys(p1.pillars).map((key) => (
                <div key={key} className="mb-6">
                  <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                    <span className="text-brand-muted">{key}</span>
                    <span className="text-brand-accent">{p1.pillars[key as keyof SevenPillars]}/10</span>
                  </div>
                  <input 
                    type="range" min="0" max="10" 
                    value={p1.pillars[key as keyof SevenPillars]}
                    onChange={(e) => updateField(`pillars.${key}`, parseInt(e.target.value))}
                    className="w-full accent-brand-accent h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
             ))}
          </Card>

          <Card title="Atributos Técnicos" className="bg-brand-surface/40">
             <InputField label="Item de Assinatura" value={p1.aestheticPerception?.signatureItem} onChange={e => updateField('aestheticPerception.signatureItem', e.target.value)} />
             <InputField label="Vibe Visual" value={p1.aestheticPerception?.visualVibe} onChange={e => updateField('aestheticPerception.visualVibe', e.target.value)} />
             <div className="mt-4">
                <label className="text-[10px] font-black text-brand-muted uppercase mb-2 block">Nível de Excentricidade</label>
                <input type="range" min="1" max="10" value={p1.aestheticPerception?.eccentricityLevel || 5} onChange={e => updateField('aestheticPerception.eccentricityLevel', parseInt(e.target.value))} className="w-full accent-brand-accent h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer" />
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Phase1View;
