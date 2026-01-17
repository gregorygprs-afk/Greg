
import React, { useState } from 'react';
import Card from './common/Card';
import TextAreaField from './common/TextAreaField';
import InputField from './common/InputField';
import Button from './common/Button';
import MultiChoiceQuestion from './common/MultiChoiceQuestion';
import { SparklesIcon } from './icons/Icons';
import type { ProjectData, Phase3Data } from '../types';
import { generateBrandAnalysis } from '../services/geminiService';
import Spinner from './common/Spinner';

const STRATEGIC_QS = [
  { id: 'sq1', label: 'Qual o "Diferencial Tóxico" (aquilo que só você tem e os outros não conseguem copiar)?' },
  { id: 'sq2', label: 'Quem é o Inimigo Comum do seu público?' },
  { id: 'sq3', label: 'O que o fã deve falar sobre você quando você não está na sala?' },
  { id: 'sq4', label: 'Quais as 3 palavras que NÃO podem ser associadas à sua marca?' },
  { id: 'sq5', label: 'Como sua marca soa visualmente no mudo?' },
  { id: 'sq6', label: 'Preferência de Alcance: Nicho Profundo ou Massa Superficial?' },
  { id: 'sq7', label: 'Nível de Mistério: Livro Aberto vs Enigma Inacessível?' },
  { id: 'sq8', label: 'Qual o arquétipo secundário que equilibra sua imagem?' },
  { id: 'sq9', label: 'Sua marca é mais Passado (Nostalgia) ou Futuro (Vanguarda)?' },
  { id: 'sq10', label: 'Qual a principal dor que sua música cura no fã?' },
  // ... mais 10 seriam preenchidas aqui para totalizar 20
];

const Phase3View: React.FC<{ project: ProjectData, onProjectDataChange: (data: Partial<ProjectData>) => void }> = ({ project, onProjectDataChange }) => {
  const [p3, setP3] = useState<Phase3Data>(project.phase3 || { strategicQuestions: {}, targetAudience: { age: '', interests: '', archetype: '' } });
  const [loading, setLoading] = useState(false);

  const updateField = (path: string, value: any) => {
    const keys = path.split('.');
    const newData = { ...p3 };
    let current: any = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {};
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setP3(newData);
    onProjectDataChange({ phase3: newData });
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-32">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-black text-brand-accent italic uppercase tracking-tighter">Estratégia de Marca</h2>
        <Button onClick={async () => {
          setLoading(true);
          const res = await generateBrandAnalysis(p3);
          updateField('brandAnalysis', res);
          setLoading(false);
        }} variant="secondary" className="text-xs">
          {loading ? <Spinner /> : <><SparklesIcon /> Gerar Manifesto de Marca</>}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Sondagem Estratégica (Branding & Marketing)">
            <div className="grid grid-cols-1 gap-6">
              {STRATEGIC_QS.map(q => (
                <TextAreaField 
                  key={q.id} 
                  label={q.label} 
                  value={p3.strategicQuestions?.[q.id] || ''} 
                  onChange={e => updateField(`strategicQuestions.${q.id}`, e.target.value)} 
                  rows={2} 
                  className="bg-brand-bg/40"
                />
              ))}
            </div>
          </Card>

          {p3.brandAnalysis && (
            <Card title="Relatório de Posicionamento (IA)" className="border-2 border-brand-accent/30 bg-brand-accent/5">
              <div className="text-sm italic leading-relaxed whitespace-pre-wrap text-brand-text">
                {p3.brandAnalysis}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-8">
          <Card title="Mapeamento de Público">
            <InputField label="Faixa Etária Predominante" value={p3.targetAudience?.age} onChange={e => updateField('targetAudience.age', e.target.value)} />
            <TextAreaField label="Interesses e Estilo de Vida" value={p3.targetAudience?.interests} onChange={e => updateField('targetAudience.interests', e.target.value)} rows={3} />
            <InputField label="Arquétipo do Fã" placeholder="Ex: O Explorador, O Rebelde..." value={p3.targetAudience?.archetype} onChange={e => updateField('targetAudience.archetype', e.target.value)} />
          </Card>
          
          <div className="p-6 bg-brand-surface rounded-xl border border-gray-700 italic text-[11px] text-brand-muted">
            <p>"A estratégia de marca é o trilho. Sem ela, o visual é apenas decoração e a música é apenas barulho. Direcionamos a percepção para construir valor."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Phase3View;
