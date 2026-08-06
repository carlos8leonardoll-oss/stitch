import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Ticket, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const SupportView: React.FC = () => {
  const [activeSupportTab, setActiveSupportTab] = useState<'FAQ' | 'CHAT' | 'TICKET'>('FAQ');
  
  // AI Chat Assistant State
  const [messages, setMessages] = useState<{ id: string; sender: string; text: string; isAi?: boolean }[]>([
    {
      id: 'ai-1',
      sender: 'Suporte IA Leon Games',
      text: 'Olá! Sou o assistente virtual da Leon Games. Como posso ajudar você hoje com seus jogos, chave de ativação ou saldo?',
      isAi: true
    }
  ]);
  const [input, setInput] = useState('');

  // Ticket Form state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Chaves & Ativação');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketCreated, setTicketCreated] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'Você', text: input };
    setMessages(prev => [...prev, userMsg]);
    const currentQuery = input;
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = 'Obrigado por contatar o suporte Leon Games! Nossa equipe técnica verificou sua solicitação e os servidores estão 100% operacionais.';
      if (currentQuery.toLowerCase().includes('chave') || currentQuery.toLowerCase().includes('key')) {
        aiResponse = 'Suas chaves de jogo adquiridas ficam disponíveis instantaneamente no modal de confirmação de compra e na sua aba "Meus Jogos Adquiridos". Para resgatar códigos presenteados, utilize a opção "RESGATAR CÓDIGO" na página Store!';
      } else if (currentQuery.toLowerCase().includes('saldo') || currentQuery.toLowerCase().includes('dinheiro')) {
        aiResponse = 'Você pode adicionar saldo à sua Carteira Leon utilizando códigos como LEONVIP ou realizando pagamentos via Pix / Cartão.';
      } else if (currentQuery.toLowerCase().includes('fps') || currentQuery.toLowerCase().includes('lag')) {
        aiResponse = 'Para otimizar o desempenho, recomendamos atualizar os drivers da sua GPU (NVIDIA/AMD) e ativar o modo de baixa latência nas configurações do launcher!';
      }

      setMessages(prev => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'Suporte IA Leon Games', text: aiResponse, isAi: true }
      ]);
    }, 1000);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;
    setTicketCreated(true);
  };

  const faqs = [
    {
      q: 'Como funciona a entrega das chaves de jogos na Leon Games?',
      a: 'A entrega é 100% instantânea! Assim que a compra for concluída com seu saldo Leon, as CD-Keys oficiais de ativação surgem na tela e são vinculadas à sua biblioteca.'
    },
    {
      q: 'Posso rodar os jogos diretamente no meu navegador?',
      a: 'Sim! Vários dos nossos jogos principais possuem a versão DEMO ARCADE interativa que roda em HTML5 direto no navegador ao clicar no botão START.'
    },
    {
      q: 'Como faço para resgatar o código de bônus VIP?',
      a: 'Navegue até a aba STORE e digite o código LEONVIP na caixa "RESGATAR CÓDIGO". Você receberá R$ 100,00 na sua carteira imediatamente.'
    },
    {
      q: 'Quais são as formas de contato com a equipe oficial?',
      a: 'Você pode usar o Chat Inteligente 24/7 nesta página ou abrir um Ticket de Suporte com atendimento em menos de 15 minutos.'
    }
  ];

  return (
    <div className="py-8 px-4 md:px-12 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#353535] pb-4">
        <div>
          <h2 className="font-headline text-3xl font-extrabold text-white uppercase border-l-4 border-[#e60000] pl-3">
            CENTRAL DE SUPORTE LEON
          </h2>
          <p className="text-xs text-[#e9bcb5] mt-1">
            Atendimento 24/7 para dúvidas, ativação de jogos e assistência técnica.
          </p>
        </div>

        <div className="flex gap-2">
          {(['FAQ', 'CHAT', 'TICKET'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSupportTab(tab)}
              className={`font-label text-xs uppercase tracking-wider px-4 py-2 rounded transition ${
                activeSupportTab === tab
                  ? 'bg-[#e60000] text-white font-bold'
                  : 'bg-[#202020] text-[#e9bcb5] hover:text-white'
              }`}
            >
              {tab === 'FAQ' ? 'Dúvidas Frequentes' : tab === 'CHAT' ? 'Chat IA 24/7' : 'Abrir Ticket'}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ TAB */}
      {activeSupportTab === 'FAQ' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-[#1b1b1c] border border-[#353535] p-5 rounded-lg space-y-2 card-hover">
              <h4 className="font-headline text-sm font-bold text-white uppercase flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-[#e60000] shrink-0 mt-0.5" />
                {faq.q}
              </h4>
              <p className="text-xs text-[#e5e2e1] leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* CHAT IA TAB */}
      {activeSupportTab === 'CHAT' && (
        <div className="max-w-3xl mx-auto bg-[#1b1b1c] border border-[#353535] rounded-lg p-4 h-[500px] flex flex-col justify-between shadow-2xl">
          <div className="font-headline text-xs font-bold text-white uppercase pb-3 border-b border-[#353535] flex items-center justify-between">
            <span className="flex items-center gap-2"><MessageSquare className="w-4 h-4 text-[#e60000]" /> Assistente Virtual Leon AI</span>
            <span className="text-[10px] text-[#00c853] flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Resposta Instantânea</span>
          </div>

          {/* Chat log */}
          <div className="flex-grow overflow-y-auto space-y-3 py-4 pr-1 text-xs">
            {messages.map(m => (
              <div key={m.id} className={`flex flex-col ${m.isAi ? 'items-start' : 'items-end'}`}>
                <div className={`max-w-md p-3 rounded-lg ${m.isAi ? 'bg-[#202020] border border-[#e60000]/30 text-white' : 'bg-[#e60000] text-white'}`}>
                  <div className="text-[10px] font-bold mb-1 opacity-80">{m.sender}</div>
                  <p>{m.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2 pt-3 border-t border-[#353535]">
            <input
              type="text"
              placeholder="Digite sua dúvida (ex: como resgatar saldo)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-grow bg-[#131313] border border-[#353535] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e60000]"
            />
            <button type="submit" className="btn-primary-leon text-xs px-5 py-2 rounded">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* TICKET TAB */}
      {activeSupportTab === 'TICKET' && (
        <div className="max-w-xl mx-auto bg-[#1b1b1c] border border-[#353535] rounded-lg p-6 shadow-2xl">
          <h3 className="font-headline text-lg font-bold text-white uppercase mb-1 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-[#e60000]" /> Abrir Chamado Técnico
          </h3>
          <p className="text-xs text-[#e9bcb5] mb-4">
            Preencha os dados abaixo. Nossa equipe responderá em seu e-mail cadastrado.
          </p>

          {ticketCreated ? (
            <div className="bg-[#131313] border border-[#00c853] p-6 rounded text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#00c853] mx-auto animate-bounce" />
              <h4 className="font-display text-lg font-bold text-white uppercase">TICKET #LEON-4982 CRIADO!</h4>
              <p className="text-xs text-[#e9bcb5]">Você receberá atualizações sobre a resolução por e-mail.</p>
              <button onClick={() => setTicketCreated(false)} className="btn-secondary-leon text-xs px-4 py-2 rounded">
                Abrir Outro Ticket
              </button>
            </div>
          ) : (
            <form onSubmit={handleCreateTicket} className="space-y-4 text-xs">
              <div>
                <label className="block text-white font-bold mb-1 uppercase">Assunto</label>
                <input
                  type="text"
                  placeholder="Ex: Problema com chave de ativação"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full bg-[#131313] border border-[#353535] rounded p-2.5 text-white focus:outline-none focus:border-[#e60000]"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-bold mb-1 uppercase">Categoria</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="w-full bg-[#131313] border border-[#353535] rounded p-2.5 text-white focus:outline-none focus:border-[#e60000]"
                >
                  <option>Chaves & Ativação</option>
                  <option>Carteira & Pagamentos</option>
                  <option>Problemas Técnicos no Jogo</option>
                  <option>Denúncia de Jogador na Comunidade</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-bold mb-1 uppercase">Descrição Detalhada</label>
                <textarea
                  placeholder="Descreva o que ocorreu..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full bg-[#131313] border border-[#353535] rounded p-2.5 text-white focus:outline-none focus:border-[#e60000] h-28"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary-leon text-xs py-3 rounded uppercase font-bold w-full">
                ENVIAR TICKET
              </button>
            </form>
          )}
        </div>
      )}

    </div>
  );
};
