
import React, { useState } from 'react';
import Card from './common/Card';
import TextAreaField from './common/TextAreaField';
import Button from './common/Button';
import Tag from './common/Tag';

const MyBlockView = () => {
    const quickTags = ["#Emoção", "#IdeiaBruta", "#Bloqueio", "#ConexãoFã", "#Referência"];
    const [diaryText, setDiaryText] = useState('');

    const handleTagClick = (tag: string) => {
        setDiaryText(prevText => `${prevText}${prevText.length > 0 && !prevText.endsWith(' ') ? ' ' : ''}${tag} `);
    };

    return (
        <div>
            <h2 className="text-4xl font-bold text-brand-accent mb-8">Meu Bloco Criativo</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Diário de Reflexões (Conversa)">
                        <TextAreaField
                            label="Anotações"
                            name="diary"
                            rows={12}
                            placeholder="Anote aqui suas ideias, intuições e insights que surgem na hora com o artista..."
                            value={diaryText}
                            onChange={(e) => setDiaryText(e.target.value)}
                        />
                        <div className="flex flex-wrap gap-2 my-4">
                            {quickTags.map(tag => (
                                <button key={tag} onClick={() => handleTagClick(tag)} className="focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-full">
                                    <Tag>{tag}</Tag>
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <TextAreaField name="nextSteps" label="Próximos Passos Pessoais" placeholder="O que você precisa pesquisar ou desenvolver?" />
                            <TextAreaField name="questions" label="Perguntas para o Artista" placeholder="Dúvidas que surgiram e precisam ser respondidas." />
                        </div>
                    </Card>
                    <Card title="Seu Manifesto 'Big Block'">
                        <p className="italic">"Meu trabalho é encontrar a verdade visual que já existe dentro da música e do artista, e traduzi-la em uma linguagem que o mundo possa sentir e entender. Eu construo pontes entre som e imagem, emoção e estratégia."</p>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card title="Plano de Ação da Mentoria">
                        <ul className="space-y-3 list-disc list-inside">
                            <li className="font-semibold">Estruturação do seu Método Autoral</li>
                            <li className="font-semibold">Construção da sua Marca Pessoal</li>
                            <li className="font-semibold">Imersão Estratégica</li>
                        </ul>
                    </Card>
                    <Card title="Banco de Referências Pessoal">
                         <Button variant="secondary" className="w-full">Acessar Banco de Inspirações</Button>
                    </Card>
                    <Card title="Metas de Carreira">
                        <ul className="space-y-2 list-disc list-inside">
                            <li>Reposicionamento como especialista em neuro-branding</li>
                            <li>Palestra no RMC 2025</li>
                            <li>Dobrar faturamento</li>
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default MyBlockView;