
import { GoogleGenAI, Type } from "@google/genai";
import type { Phase1Data, Phase2Data, Phase3Data } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateOD = async (p1: Phase1Data, p2: Phase2Data): Promise<string> => {
    const prompt = `
        Aja como um Produtor Executivo e Diretor de Produção Senior. Gere uma Ordem do Dia (OD) completa para cinema/publicidade.
        ARTISTA: ${p1.artistName}
        PROJETO: ${p2.projectName}
        NARRATIVA: ${p2.narrative}
        BRIEFING CRIATIVO: ${p2.creative.briefing}
        STATUS ROTEIRO: ${p2.creative.scriptFinalized ? 'FINALIZADO' : 'EM DESENVOLVIMENTO'}
        OBJETIVOS: ${p2.creative.objectives.join(', ')}
        
        LOGÍSTICA EXECUTIVA: 
        Alergias: ${p2.logistics.allergies}, Dieta: ${p2.logistics.dietaryRestrictions}, Camarim: ${p2.logistics.dressingRoomReqs}
        Scouting Locação: ${p2.logistics.scoutingDone ? 'OK' : 'PENDENTE'}, Seguros: ${p2.logistics.insuranceActive ? 'ATIVO' : 'NÃO'}
        
        WARDROBE: Artista traz: ${p2.wardrobe.artistAcervo}, Stylist traz: ${p2.wardrobe.stylistAcervo}
        EQUIPE: ${JSON.stringify(p2.team)}
        LOCAÇÃO: ${p2.location.name} (${p2.location.address}) - Início: ${p2.location.callTime}
        
        CRONOGRAMA DE EXECUÇÃO: ${p2.financial.executionDeadlines}
        
        ESTRUTURA DA OD:
        1. Call Times (Equipe, Elenco, Artista)
        2. Cronograma de Filmagem por Horário (Catering, Troca de Looks, Setups de Luz)
        3. Contatos de Emergência e Hospital Próximo
        4. Avisos Importantes (Jurídico/Logístico)
        
        A OD deve ser profissional, organizada e encorajadora.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
    });
    return response.text || "Falha ao gerar OD.";
};

export const generateBrandAnalysis = async (p3: Phase3Data): Promise<string> => {
    const prompt = `
        Aja como um Estrategista de Marca. Analise estas 20+ respostas estratégicas e crie um Manifesto de Marca e Plano de Marketing:
        RESPOSTAS: ${JSON.stringify(p3.strategicQuestions)}
        PÚBLICO-ALVO: ${JSON.stringify(p3.targetAudience)}
        O relatório deve ser dividido em: 1. Essência, 2. Território Visual, 3. Tom de Voz, 4. Estratégia de Diferenciação.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt
    });
    return response.text || "Falha ao gerar análise.";
};

export const generatePersonalityProfile = async (p1: Phase1Data): Promise<string> => {
    const prompt = `
        Aja como um Psicólogo Analítico e Estrategista de Imagem. Analise o perfil do artista ${p1.artistName}.
        Diferencial Único: ${p1.uniqueTrait}
        Respostas Comportamentais: ${JSON.stringify(p1.behavioralAnswers)}
        Percepção Estética: ${JSON.stringify(p1.aestheticPerception)}
        Gere um relatório sobre a psique artística e como isso deve ser traduzido em marca e imagem.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt
    });
    return response.text || "Falha ao gerar perfil.";
};

export const generateStyleMoodboard = async (p1: Phase1Data): Promise<string> => {
    const prompt = `
        Gere um guia de estilo e moodboard descritivo para o artista ${p1.artistName}.
        Vibe Visual: ${p1.aestheticPerception.visualVibe}
        Metais: ${p1.aestheticPerception.metalPreference}
        Item de Assinatura: ${p1.aestheticPerception.signatureItem}
        Inclua sugestões de cores, texturas e referências de acessórios.
    `;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
    });
    return response.text || "Falha ao gerar moodboard.";
};
