import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, LifeBuoy, Server, MessageSquare, Send, CheckCircle2, Sparkles, Bot } from 'lucide-react';

export const SupportView: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Geral');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  // AI Chat Assistant state
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiMessages, setAiMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'Olá, Gamer! Sou a IA de Suporte Técnico da Leon Games. Como posso te ajudar hoje? (Dúvidas sobre erros de jogo, otimização de FPS, chaves de ativação ou requisitos)' }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  const faqs = [
    {
      q: 'Como resgatar uma chave de jogo (Key) na Leon Games?',
      a: 'Vá até a guia "Store" no menu superior, localize a caixa "Resgatar Código" e digite sua chave promocional (ex: LEONVIP). O saldo ou jogo será adicionado instantaneamente à sua conta.'
    },
    {
      q: 'Quais as formas de pagamento aceitas?',
      a: 'Aceitamos Pix instantâneo, Cartões de Crédito (até 12x), Boleto Bancário e Saldo da Carteira Leon Games.'
    },
    {
      q: 'Posso jogar os demos diretamente pelo navegador?',
      a: 'Sim! Os jogos marcados com a tag "DEMO INTERATIVO" possuem um simulador em tempo real que roda diretamente no navegador via Leon Cloud Streaming Engine sem necessidade de download.'
    },
    {
      q: 'Como solicitar suporte para problemas de desempenho ou bugs?',
      a: 'Você pode abrir um ticket de suporte nesta mesma página ou conversar diretamente com nossa Inteligência Artificial no chat abaixo para soluções imediatas.'
    }
  ];

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;
    setTicketSent(true);
    setTimeout(() => {
      setTicketSubject('');
      setTicketMessage('');
      setTicketSent(false);
    }, 4000);
  };

  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiChatInput.trim()) return;

    const userText = aiChatInput;
    setAiMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setAiChatInput('');
    setIsAiThinking(true);

    // AI Gaming response logic
    setTimeout(() => {
      let aiResponse = 'Entendido! Para otimizar o desempenho do seu jogo na Leon Games, certifique-se de atualizar os drivers da sua placa de vídeo e ativar a Aceleração de Hardware. Se o problema persistir, nosso ticket técnico pode verificar o log do sistema!';
      
      const lower = userText.toLowerCase();
      if (lower.includes('fps') || lower.includes('lento') || lower.includes('lag')) {
        aiResponse = 'Para aumentar seu FPS: 1) Abra as configurações de gráficos do jogo e reduza as Sombras para Médio; 2) Ative o DLSS/FSR; 3) Certifique-se de fechar programas pesados em segundo plano. Os jogos da Leon Games são otimizados para Direct3D/Vulkan!';
      } else if (lower.includes('key') || lower.includes('resgatar') || lower.includes('código')) {
        aiResponse = 'Para resgatar chaves: Acesse a aba Store no topo do site e insira o código "LEONVIP" na caixa de resgate à direita para ganhar R$ 100,00 de saldo promocional!';
      } else if (lower.includes('requisito') || lower.includes('pc') || lower.includes('rodar')) {
        aiResponse = 'Cada jogo possui a aba "REQUISITOS" detalhada na página de detalhes. Cybernetic Fury exige no mínimo uma GTX 2060 e 16GB de RAM para rodar a 60 FPS cravados!';
      }

      setAiMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsAiThinking(false);
    }, 1200);
  };

  return (
    <div className="py-8 px-4 md:px-12 max-w-7xl mx-auto space-y-10">
      
      {/* Title & Server Status Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#353535] pb-4">
        <div>
          <h2 className="font-headline text-3xl font-extrabold text-white uppercase border-l-4 border-[#e60000] pl-3">
            CENTRAL DE SUPORTE LEON
          </h2>
          <p className="text-xs text-[#e9bcb5] mt-1">FAQ, Suporte Técnico 24/7 e Assistente IA para Gamers.</p>
        </div>

        {/* Server Health Badge */}
        <div className="bg-[#1b1b1c] border border-[#353535] p-3 rounded-lg flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#00c853] rounded-full animate-pulse"></span>
            <span className="font-bold text-white uppercase">Servidores SP-East:</span>
            <span className="text-[#00c853] font-mono">14 ms (OPERACIONAL)</span>
          </div>
          <div className="text-[#e9bcb5]/60">Store API: 99.9%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: FAQ Accordion */}
        <div className="space-y-4">
          <h3 className="font-headline text-lg font-bold text-white uppercase flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#e60000]" /> Perguntas Frequentes (FAQ)
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#1b1b1c] border border-[#353535] rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex justify-between items-center font-bold text-sm text-white hover:text-[#e60000] transition"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="w-4 h-4 text-[#e60000]" /> : <ChevronDown className="w-4 h-4 text-[#e9bcb5]" />}
                </button>

                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-[#e9bcb5] leading-relaxed border-t border-[#353535]/50 pt-3 bg-[#202020]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Ticket Submission Box */}
          <div className="bg-[#1b1b1c] border border-[#353535] p-5 rounded-lg space-y-3 mt-6">
            <h4 className="font-headline text-sm font-bold text-white uppercase flex items-center gap-2">
              <LifeBuoy className="w-4 h-4 text-[#e60000]" /> Abrir Ticket de Suporte
            </h4>

            {ticketSent ? (
              <div className="bg-[#00c853]/20 border border-[#00c853] p-4 rounded text-xs text-[#00c853] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Ticket enviado com sucesso! Nosso suporte responderá em até 15 minutos.</span>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Assunto do problema"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="bg-[#131313] border border-[#353535] rounded p-2 text-xs text-white focus:outline-none focus:border-[#e60000]"
                    required
                  />
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="bg-[#131313] border border-[#353535] rounded p-2 text-xs text-white focus:outline-none focus:border-[#e60000]"
                  >
                    <option value="Geral">Assunto Geral</option>
                    <option value="Pagamento">Pagamentos e Chaves</option>
                    <option value="Desempenho">Erros de Jogo & FPS</option>
                    <option value="Conta">Conta e VIP Pass</option>
                  </select>
                </div>

                <textarea
                  placeholder="Descreva detalhadamente o seu problema..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full bg-[#131313] border border-[#353535] rounded p-2 text-xs text-white focus:outline-none focus:border-[#e60000] h-24"
                  required
                ></textarea>

                <button type="submit" className="btn-primary-leon text-xs px-5 py-2 rounded w-full">
                  Enviar Ticket de Atendimento
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: AI Chat Technical Assistant */}
        <div className="bg-[#1b1b1c] border border-[#353535] rounded-lg p-5 flex flex-col h-[600px] shadow-2xl">
          <div className="flex items-center gap-3 pb-3 border-b border-[#353535]">
            <div className="p-2 bg-[#e60000] rounded-lg text-white">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-base font-bold text-white uppercase flex items-center gap-1.5">
                LEON AI GAMING ASSISTANT <Sparkles className="w-4 h-4 text-[#e60000]" />
              </h3>
              <p className="text-[11px] text-[#e9bcb5]">Suporte técnico em tempo real para otimizações e ajuda.</p>
            </div>
          </div>

          {/* Messages list */}
          <div className="flex-grow overflow-y-auto space-y-3 py-4 pr-1 text-xs">
            {aiMessages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg max-w-[85%] ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#e60000] text-white font-medium'
                    : 'mr-auto bg-[#202020] border border-[#353535] text-[#e5e2e1]'
                }`}
              >
                {m.text}
              </div>
            ))}
            {isAiThinking && (
              <div className="mr-auto bg-[#202020] border border-[#353535] p-3 rounded-lg text-xs text-[#e60000] animate-pulse">
                Assistente Leon IA digitando resposta...
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleAiSend} className="flex gap-2 pt-3 border-t border-[#353535]">
            <input
              type="text"
              placeholder="Pergunte algo sobre seu jogo ou placa de vídeo..."
              value={aiChatInput}
              onChange={(e) => setAiChatInput(e.target.value)}
              className="flex-grow bg-[#131313] border border-[#353535] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e60000]"
            />
            <button type="submit" className="btn-primary-leon px-4 py-2 rounded flex items-center gap-1">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
