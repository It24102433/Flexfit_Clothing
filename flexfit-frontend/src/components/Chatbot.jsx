import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

const mockResponses = [
    { keywords: ['shipping', 'delivery', 'time', 'track'], response: "Standard shipping takes 3-5 business days. Express shipping is available for next-day delivery. You can track your order in the 'My Orders' section!" },
    { keywords: ['return', 'refund', 'exchange'], response: "You can return any unworn item within 30 days of purchase. Visit the Returns page to initiate the process." },
    { keywords: ['payment', 'payhere', 'card', 'cash', 'cod'], response: "We accept Visa, Mastercard, AMEX, and Cash on Delivery (COD) at checkout." },
    { keywords: ['hello', 'hi', 'hey', 'help'], response: "Hello! I'm your FlexFit AI Assistant ✨ How can I help you today?" },
    { keywords: ['size', 'fit', 'chart', 'measure'], response: "We have a detailed size chart on every product page. Our clothes generally fit true to size!" },
    { keywords: ['product', 'clothes', 'items', 'have', 'sell'], response: "We sell a wide variety of premium athletic wear, including t-shirts, joggers, hoodies, and accessories. You can browse them on our Products page!" },
    { keywords: ['shoes', 'sneakers', 'footwear'], response: "Currently, we focus on athletic apparel and do not carry shoes. But stay tuned, we might add footwear to our catalog in the future!" },
    { keywords: ['discount', 'promo', 'sale', 'offer'], response: "We frequently run sales! Keep an eye on our homepage banner for the latest discount codes." }
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm the FlexFit AI Assistant ✨ How can I help you?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;
        
        const userMessage = input.trim();
        setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
        setInput('');
        setIsTyping(true);

        // Simple Rule-Based AI Logic Simulation
        setTimeout(() => {
            const lowerInput = userMessage.toLowerCase();
            let botResponse = "I'm sorry, I couldn't understand that. Could you try rephrasing? For complex issues, please contact our support team.";
            
            for (let rule of mockResponses) {
                if (rule.keywords.some(keyword => lowerInput.includes(keyword))) {
                    botResponse = rule.response;
                    break;
                }
            }

            setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
            setIsTyping(false);
        }, 1200); // 1.2s typing delay
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl transition-all duration-300 z-[100] flex items-center justify-center ${isOpen ? 'bg-gray-800 hover:bg-gray-900 rotate-90 text-white' : 'bg-brand-600 hover:bg-brand-700 hover:scale-110 text-white'}`}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[340px] md:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden z-[100] transform transition-all duration-300">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-brand-600 to-brand-800 p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Sparkles className="text-white" size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-white leading-tight">FlexFit AI</h3>
                            <p className="text-xs text-brand-100">Always online to help you</p>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 h-[400px] overflow-y-auto bg-slate-50 flex flex-col gap-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-brand-100 text-brand-700' : 'bg-brand-600 text-white'}`}>
                                    {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>
                                <div className={`p-3 rounded-2xl text-sm shadow-sm ${msg.sender === 'user' ? 'bg-brand-600 text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2 max-w-[85%] self-start">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white">
                                    <Bot size={16} />
                                </div>
                                <div className="p-4 rounded-2xl bg-white border border-gray-100 rounded-tl-sm shadow-sm flex gap-1 items-center">
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <form 
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="flex items-center gap-2"
                        >
                            <input 
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything..."
                                className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                            />
                            <button 
                                type="submit"
                                disabled={!input.trim() || isTyping}
                                className="w-10 h-10 rounded-full bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                            >
                                <Send size={16} className="ml-1" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
