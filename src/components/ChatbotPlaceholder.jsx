import { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const RESPONSES = {
  admission: 'Admissions for 2025–26 are open! Fill the form on this page or call +91 98765 43210.',
  fees:      'Fee details vary by class. Please call our office at +91 98765 43210 (Mon–Sat, 7 AM – 2:30 PM).',
  classes:   'We offer classes from Nursery to Class 10 with a CBSE-oriented curriculum.',
  contact:   'Reach us at +91 98765 43210 or info@apspemhs.edu.in. Office: Mon–Sat, 7 AM – 2:30 PM.',
  default:   'Thanks for your message! Our team will contact you shortly. Urgent? Call +91 98765 43210.',
};

function getReply(text) {
  const t = text.toLowerCase();
  if (/admiss|apply|enrol/.test(t)) return RESPONSES.admission;
  if (/fee|cost|price|charge/.test(t))  return RESPONSES.fees;
  if (/class|grade|standard|syllabus/.test(t)) return RESPONSES.classes;
  if (/contact|phone|address|email/.test(t)) return RESPONSES.contact;
  return RESPONSES.default;
}

export default function ChatbotPlaceholder() {
  const [open, setOpen]         = useState(false);
  const [input, setInput]       = useState('');
  const [msgs, setMsgs]         = useState([
    { from:'bot', text:"Hi! 👋 I'm the school assistant. Ask about admissions, fees, classes, or contact info." },
  ]);

  const send = () => {
    if (!input.trim()) return;
    const u = { from:'user', text: input.trim() };
    setMsgs(m => [...m, u]);
    setInput('');
    setTimeout(() => setMsgs(m => [...m, { from:'bot', text: getReply(u.text) }]), 600);
  };

  return (
    <>
      {/* Chat window */}
      <div id="chatbot-window"
        style={{
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.97)',
          pointerEvents: open ? 'auto' : 'none',
          transition: 'all 0.25s ease',
        }}>
        <div className="rounded-2xl overflow-hidden flex flex-col"
          style={{ background:'white', border:'1px solid #e5e7eb', boxShadow:'0 20px 60px rgba(0,0,0,0.15)', height:'380px' }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3"
            style={{ background:'linear-gradient(135deg, #052e16, #064e3b)', flexShrink:0 }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background:'rgba(251,191,36,0.2)' }}>
              <Bot size={16} style={{ color:'#fbbf24' }}/>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">School Assistant</p>
              <p className="text-[10px]" style={{ color:'rgba(255,255,255,0.4)' }}>● Online</p>
            </div>
            <button onClick={() => setOpen(false)}
              className="text-white/40 hover:text-white transition-colors">
              <X size={16}/>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
            style={{ background:'#f9fafb' }}>
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[82%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                  m.from === 'user'
                    ? 'text-white rounded-br-sm'
                    : 'rounded-bl-sm'
                }`}
                  style={m.from === 'user'
                    ? { background:'#064e3b' }
                    : { background:'white', border:'1px solid #e5e7eb', color:'#111827', boxShadow:'0 1px 3px rgba(0,0,0,0.05)' }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2 p-3" style={{ borderTop:'1px solid #f3f4f6', background:'white', flexShrink:0 }}>
            <input type="text" value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask a question..."
              className="flex-1 text-xs px-3 py-2 rounded-lg outline-none"
              style={{ background:'#f9fafb', border:'1px solid #e5e7eb', color:'#111827', fontFamily:'Inter, sans-serif' }}/>
            <button onClick={send}
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110"
              style={{ background:'linear-gradient(135deg, #d97706, #fbbf24)' }}>
              <Send size={13} style={{ color:'#1c1204' }}/>
            </button>
          </div>
        </div>
      </div>

      {/* Toggle button (bottom-left of floating cluster, above Apply) */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat"
        style={{
          position:'fixed', bottom:'114px', right:'24px', zIndex:890,
          width:'44px', height:'44px', borderRadius:'12px',
          background: open ? '#064e3b' : 'white',
          border:'1px solid #e5e7eb',
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer', transition:'all 0.3s ease',
          boxShadow:'0 4px 12px rgba(0,0,0,0.1)',
          color: open ? '#fbbf24' : '#064e3b',
        }}
        onMouseEnter={e => { e.currentTarget.style.background='#064e3b'; e.currentTarget.style.color='#fbbf24'; }}
        onMouseLeave={e => { if (!open) { e.currentTarget.style.background='white'; e.currentTarget.style.color='#064e3b'; } }}>
        {open ? <X size={18}/> : <MessageCircle size={18}/>}
      </button>
    </>
  );
}
