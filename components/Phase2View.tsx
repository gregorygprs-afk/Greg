
import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import InputField from './common/InputField';
import TextAreaField from './common/TextAreaField';
import Button from './common/Button';
import MultiChoiceQuestion from './common/MultiChoiceQuestion';
import { SparklesIcon, InfoIcon, CheckIcon, CloseIcon } from './icons/Icons';
import type { ProjectData, Phase2Data } from '../types';
import { generateOD } from '../services/geminiService';
import Spinner from './common/Spinner';

const SCENARIO_OPTIONS = [
  { label: 'Estúdio (Fundo Infinito)', value: 'Estudio' },
  { label: 'Locação Externa', value: 'Externa' },
  { label: 'Locação Interna', value: 'Interna' },
  { label: 'Virtual Set (LED)', value: 'Virtual' },
  { label: 'Cenografia Construída', value: 'Construida' },
  { label: 'Urbano/Guerrilha', value: 'Urbano' },
];

const OBJECTIVE_OPTIONS = [
  { label: 'Awareness (Alcance)', value: 'Alcance' },
  { label: 'Engajamento (Fãs)', value: 'Engajamento' },
  { label: 'Reposicionamento Imagem', value: 'Posicionamento' },
  { label: 'Venda/Conversão', value: 'Venda' },
  { label: 'Lançamento Álbum/EP', value: 'Lancamento' },
  { label: 'Performance Pura', value: 'Performance' },
];

const CHANNEL_OPTIONS = [
  { label: 'YouTube (Clipe)', value: 'YouTube' },
  { label: 'Instagram (Reels)', value: 'Instagram' },
  { label: 'TikTok', value: 'TikTok' },
  { label: 'Streaming (TV/Filme)', value: 'Streaming' },
  { label: 'Cinema/Festivais', value: 'Cinema' },
  { label: 'Site Oficial/Portfólio', value: 'Site' },
];

const Phase2View: React.FC<{ projectData: ProjectData, onProjectDataChange: (data: Partial<ProjectData>) => void }> = ({ projectData, onProjectDataChange }) => {
    const [p2, setP2] = useState<Phase2Data>(projectData.phase2);
    const [loadingOD, setLoadingOD] = useState(false);

    useEffect(() => { setP2(projectData.phase2); }, [projectData]);

    const updateField = (path: string, value: any) => {
        const keys = path.split('.');
        const newData = { ...p2 };
        let current: any = newData;
        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) current[keys[i]] = {};
            current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;
        setP2(newData);
        onProjectDataChange({ phase2: newData });
    };

    const QuickToggle = ({ label, value, onToggle, tooltip }: { label: string, value: boolean, onToggle: (v: boolean) => void, tooltip?: string }) => (
      <div className="flex items-center justify-between p-3 bg-brand-bg rounded-lg border border-gray-700 hover:border-brand-accent/40 transition-all group relative">
        <span className="text-xs font-bold text-brand-text">{label}</span>
        <button 
          onClick={() => onToggle(!value)}
          className={`w-10 h-5 rounded-full relative transition-colors ${value ? 'bg-brand-accent' : 'bg-gray-600'}`}
        >
          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-transform ${value ? 'left-6' : 'left-1'}`} />
        </button>
        {tooltip && (
          <div className="invisible group-hover:visible absolute z-50 bottom-full mb-2 left-0 w-48 p-2 bg-brand-surface text-[10px] text-brand-muted rounded shadow-xl border border-gray-700 pointer-events-none">
            {tooltip}
          </div>
        )}
      </div>
    );

    return (
        <div className="animate-fadeIn space-y-10 pb-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <h2 className="text-5xl font-black text-brand-accent italic uppercase tracking-tighter">Produção Audiovisual</h2>
                  <p className="text-xs text-brand-muted font-bold uppercase tracking-[0.2em] mt-1">Engenharia de Set e Estratégia Executiva</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={async () => {
                    setLoadingOD(true);
                    const res = await generateOD(projectData.phase1, p2);
                    updateField('odResult', res);
                    setLoadingOD(false);
                  }} variant="secondary" className="text-xs font-black uppercase tracking-widest px-6 border-2 border-brand-accent/30 bg-transparent hover:bg-brand-accent/10">
                    {loadingOD ? <Spinner /> : <><SparklesIcon /> Gerar Ordem do Dia (OD)</>}
                  </Button>
                  <Button onClick={() => onProjectDataChange({ phase2: p2 })} className="text-xs font-black uppercase tracking-widest px-8 shadow-2xl">SALVAR PROJETO</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* COLUNA 1: CRIATIVO E CONTEÚDO */}
                <div className="space-y-8">
                    <Card title="1. Criativo & Conteúdo">
                        <div className="grid grid-cols-1 gap-4 mb-6">
                          <QuickToggle 
                            label="Roteiro Finalizado?" 
                            value={p2.creative.scriptFinalized} 
                            onToggle={(v) => updateField('creative.scriptFinalized', v)} 
                            tooltip="Define a escala absoluta da produção."
                          />
                        </div>
                        <TextAreaField 
                          label="Briefing e Objetivos Principais" 
                          placeholder="O que o vídeo espera alcançar?" 
                          value={p2.creative.briefing} 
                          onChange={e => updateField('creative.briefing', e.target.value)} 
                          rows={3} 
                        />
                        <MultiChoiceQuestion 
                          label="Estratégia de Abordagem" 
                          options={OBJECTIVE_OPTIONS} 
                          type="checkbox" 
                          selectedValues={p2.creative.objectives || []} 
                          onChange={(vals) => updateField('creative.objectives', vals)} 
                          name="creative_obj" 
                        />
                        <TextAreaField 
                          label="Sinopse e Estrutura" 
                          placeholder="Indicação do objeto principal e arco narrativo..." 
                          value={p2.creative.synopsis} 
                          onChange={e => updateField('creative.synopsis', e.target.value)} 
                          rows={3} 
                        />
                        <TextAreaField 
                          label="Visual Guide (Storyboards & Refs)" 
                          placeholder="Tom, Estilo e Cinematografia..." 
                          value={p2.creative.visualGuideRefs} 
                          onChange={e => updateField('creative.visualGuideRefs', e.target.value)} 
                          rows={3} 
                        />
                    </Card>

                    <Card title="3. Estratégico & Jurídico">
                        <div className="grid grid-cols-1 gap-3 mb-6">
                          <QuickToggle label="Obra na ANCINE?" value={p2.legal.ancineRegistry} onToggle={v => updateField('legal.ancineRegistry', v)} />
                          <QuickToggle label="Contratos de Cessão?" value={p2.legal.rightsContracts} onToggle={v => updateField('legal.rightsContracts', v)} />
                          <QuickToggle label="Licenças de Trilha?" value={p2.legal.musicLicenses} onToggle={v => updateField('legal.musicLicenses', v)} />
                          <QuickToggle label="Uso de Imagem?" value={p2.legal.imageRelease} onToggle={v => updateField('legal.imageRelease', v)} />
                        </div>
                        <InputField label="Constituição Legal Produtora" placeholder="CNPJ, LLC, Corp..." value={p2.legal.corporateStructure} onChange={e => updateField('legal.corporateStructure', e.target.value)} />
                        <div className="mt-6">
                           <MultiChoiceQuestion 
                            label="Canais de Distribuição" 
                            options={CHANNEL_OPTIONS} 
                            type="checkbox" 
                            selectedValues={p2.strategic.audienceChannels || []} 
                            onChange={(vals) => updateField('strategic.audienceChannels', vals)} 
                            name="dist_channels" 
                          />
                        </div>
                    </Card>
                </div>

                {/* COLUNA 2: FINANCEIRO E LOGÍSTICA */}
                <div className="space-y-8">
                    <Card title="2. Financeiro & Logística">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label="Budget Total" placeholder="R$ 0,00" value={p2.budget} onChange={e => updateField('budget', e.target.value)} />
                            <InputField label="Contingência (10-15%)" placeholder="Ex: R$ 5k" value={p2.financial.contingencyMargin} onChange={e => updateField('financial.contingencyMargin', e.target.value)} />
                        </div>
                        <TextAreaField 
                          label="Cronograma de Execução" 
                          placeholder="Prazos para Pré, Filmagem e Post..." 
                          value={p2.financial.executionDeadlines} 
                          onChange={e => updateField('financial.executionDeadlines', e.target.value)} 
                          rows={3} 
                        />
                        <div className="grid grid-cols-1 gap-3 mt-4">
                           <QuickToggle label="Locação Autorizada?" value={p2.logistics.scoutingDone} onToggle={v => updateField('logistics.scoutingDone', v)} />
                           <QuickToggle label="Alvarás Requeridos?" value={p2.logistics.permitsRequired} onToggle={v => updateField('logistics.permitsRequired', v)} />
                           <QuickToggle label="Seguro de Produção?" value={p2.logistics.insuranceActive} onToggle={v => updateField('logistics.insuranceActive', v)} />
                        </div>
                        <InputField label="Business Plan (Link)" placeholder="URL para o PDF/Drive..." value={p2.financial.businessPlanUrl} onChange={e => updateField('financial.businessPlanUrl', e.target.value)} className="mt-4" />
                    </Card>

                    <Card title="Bem-Estar & Camarim">
                        <div className="space-y-4">
                            <TextAreaField label="Restrições Alimentares" placeholder="Alergias, Dietas Especiais..." value={p2.logistics.dietaryRestrictions} onChange={e => updateField('logistics.dietaryRestrictions', e.target.value)} rows={2} />
                            <InputField label="Necessidades de Camarim" placeholder="Luz, Espelho, Ar Condicionado..." value={p2.logistics.dressingRoomReqs} onChange={e => updateField('logistics.dressingRoomReqs', e.target.value)} />
                        </div>
                    </Card>

                    <Card title="Cenografia & Looks">
                        <MultiChoiceQuestion 
                          label="Tipo de Set/Cenário" 
                          options={SCENARIO_OPTIONS} 
                          type="checkbox" 
                          selectedValues={p2.scenarioType || []} 
                          onChange={(vals) => updateField('scenarioType', vals)} 
                          name="scenarios_v2" 
                        />
                        <TextAreaField label="Acervo do Artista" value={p2.wardrobe.artistAcervo} onChange={e => updateField('wardrobe.artistAcervo', e.target.value)} rows={2} className="mt-4" />
                        <TextAreaField label="Acervo do Stylist" value={p2.wardrobe.stylistAcervo} onChange={e => updateField('wardrobe.stylistAcervo', e.target.value)} rows={2} />
                    </Card>
                </div>

                {/* COLUNA 3: EQUIPE E RESULTADO OD */}
                <div className="space-y-8">
                    <Card title="Staff de Key Professionals">
                        <InputField label="Direção" value={p2.team.director} onChange={e => updateField('team.director', e.target.value)} />
                        <InputField label="Dir. Fotografia" value={p2.team.dp} onChange={e => updateField('team.dp', e.target.value)} />
                        <InputField label="Produção Executiva" value={p2.team.producer} onChange={e => updateField('team.producer', e.target.value)} />
                        <InputField label="Stylist" value={p2.team.stylist} onChange={e => updateField('team.stylist', e.target.value)} />
                        <TextAreaField label="Equipe do Artista" placeholder="Empresário, Seguranças, Assessoria..." value={p2.team.artistTeam} onChange={e => updateField('team.artistTeam', e.target.value)} rows={2} />
                    </Card>

                    <Card title="Tech Specs">
                        <InputField label="Câmera" placeholder="Arri, Red, Sony..." value={p2.tech.camera} onChange={e => updateField('tech.camera', e.target.value)} />
                        <InputField label="Lentes" placeholder="Primes, Anamorphic..." value={p2.tech.lenses} onChange={e => updateField('tech.lenses', e.target.value)} />
                    </Card>

                    {p2.odResult && (
                      <Card title="Call Sheet (Ordem do Dia)" className="bg-brand-bg/50 border-brand-accent/40 shadow-brand-accent/10 shadow-2xl">
                        <div className="text-[10px] font-mono whitespace-pre-wrap text-brand-muted leading-relaxed max-h-96 overflow-y-auto p-2 scrollbar-thin">
                          {p2.odResult}
                        </div>
                        <Button variant="secondary" className="w-full text-[10px] mt-4 uppercase font-black" onClick={() => {
                          const blob = new Blob([p2.odResult || ''], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `CALL_SHEET_${p2.projectName.toUpperCase()}.txt`;
                          a.click();
                        }}>Exportar OD (.txt)</Button>
                      </Card>
                    )}

                    <div className="p-6 bg-brand-surface border-2 border-brand-accent/10 rounded-2xl italic text-[11px] text-brand-muted relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:rotate-12 transition-transform"><InfoIcon /></div>
                        <p className="font-bold text-brand-accent uppercase mb-2">Visão do Rei:</p>
                        "A produção não é sobre o que acontece na frente da câmera, é sobre a ordem que garante que nada atrapalhe o que acontece na frente dela."
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Phase2View;
