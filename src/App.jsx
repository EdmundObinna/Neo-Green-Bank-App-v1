import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Wallet, CreditCard, Settings, Bell, Menu, ChevronDown, 
  X, User, Send, FileText, HelpCircle, LogOut, Eye, EyeOff, 
  ArrowUpRight, Plus, Sparkles, RefreshCw, Share2, AlertCircle, CheckCircle2, Copy,
  Shield, Smartphone, Globe, Lock, ChevronRight, Key, Zap, Award
} from 'lucide-react';

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Gemini AI State
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [userApiKey, setUserApiKey] = useState(''); 
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Mock Data
  const [transactions, setTransactions] = useState([
    { id: 1, name: 'Netflix Subscription', date: 'Today, 9:41 AM', amount: -4500, type: 'debit', icon: 'N', category: 'Entertainment', ref: 'REF-883920' },
    { id: 2, name: 'Salary Deposit', date: 'Yesterday, 5:30 PM', amount: 850000, type: 'credit', icon: 'S', category: 'Income', ref: 'REF-992011' },
    { id: 3, name: 'Uber Ride', date: 'Yesterday, 2:15 PM', amount: -3200, type: 'debit', icon: 'U', category: 'Transport', ref: 'REF-772819' },
    { id: 4, name: 'Grocery Store', date: 'Nov 24, 11:00 AM', amount: -15400, type: 'debit', icon: 'G', category: 'Food', ref: 'REF-112233' },
  ]);

  useEffect(() => {
    simulateRefresh();
  }, []);

  const simulateRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      animateBalance();
    }, 2000);
  };

  const animateBalance = () => {
    let start = 0;
    const end = 2450000;
    const duration = 1000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setBalance(end);
        clearInterval(timer);
      } else {
        setBalance(Math.floor(start));
      }
    }, 16);
  };

  const handleTransfer = (amount) => {
    setShowTransferModal(false);
    setShowSuccess(true);
    setTimeout(() => {
        const newTx = {
          id: Date.now(),
          name: 'Transfer to Friend',
          date: 'Just now',
          amount: -amount,
          type: 'debit',
          icon: 'T',
          category: 'Transfer',
          ref: `REF-${Math.floor(Math.random()*100000)}`
        };
        setTransactions([newTx, ...transactions]);
        setBalance(prev => prev - amount);
        setTimeout(() => setShowSuccess(false), 2500);
    }, 500);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount).replace('NGN', '').trim();
  };

  // --- SAFE AI SIMULATION ---
  const callGeminiAPI = async (prompt) => {
    await new Promise(r => setTimeout(r, 1500)); // Fake delay
    if (!userApiKey) return "I am currently in Demo Mode. Connect your API Key for real responses!";
    return `AI Response to: "${prompt}" (Real API connection logic is ready but disabled for safety in this demo).`;
  };

  const handleAiSubmit = async (e) => {
    e?.preventDefault();
    if (!aiInput.trim()) return;
    const userMsg = { role: 'user', text: aiInput };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput('');
    setIsAiLoading(true);
    const result = await callGeminiAPI(aiInput);
    setAiMessages(prev => [...prev, { role: 'ai', text: result }]);
    setIsAiLoading(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, showApiKeyInput]);


  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center p-0 md:p-4 font-sans select-none">
      <div className="w-full h-[100dvh] md:h-[850px] md:max-w-[400px] bg-gray-50 md:rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col md:border-[8px] md:border-gray-900">
        
        {/* Notch */}
        <div className="hidden md:flex absolute top-0 left-0 right-0 h-7 bg-gray-900 z-50 justify-center">
             <div className="w-32 h-5 bg-black rounded-b-xl"></div>
        </div>

        {/* --- OVERLAYS --- */}

        {/* 1. SUCCESS CELEBRATION */}
        {showSuccess && (
            <div className="absolute inset-0 z-[70] bg-[#1a5f45] flex flex-col items-center justify-center animate-in fade-in duration-300">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 animate-bounce-custom shadow-2xl">
                    <CheckCircle2 className="w-12 h-12 text-[#1a5f45] animate-draw-check" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Success!</h2>
                <p className="text-green-200">Transfer completed successfully</p>
                <div className="absolute bottom-10 w-full px-10">
                   <button onClick={() => setShowSuccess(false)} className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl backdrop-blur-sm transition-all">
                      Dismiss
                   </button>
                </div>
            </div>
        )}

        {/* 2. TRANSACTION DETAILS */}
        {selectedTransaction && (
           <div className="absolute inset-0 z-[60] flex flex-col justify-end">
               <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedTransaction(null)}></div>
               <div className="bg-white rounded-t-[2rem] p-6 pb-10 relative animate-slide-up shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
                   <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
                   <div className="text-center mb-8">
                       <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-xl font-bold text-white mb-4 shadow-lg ${selectedTransaction.type === 'credit' ? 'bg-green-500' : 'bg-gray-800'}`}>
                           {selectedTransaction.icon}
                       </div>
                       <h3 className="text-lg font-bold text-gray-800">{selectedTransaction.amount < 0 ? 'Debit' : 'Credit'}</h3>
                       <p className="text-3xl font-bold mt-1 text-gray-900">₦{Math.abs(selectedTransaction.amount).toLocaleString()}</p>
                       <p className="text-gray-400 text-sm mt-1">{selectedTransaction.date}</p>
                   </div>
                   <div className="space-y-4">
                       <DetailRow label="Transaction Type" value={selectedTransaction.category} />
                       <DetailRow label="Reference" value={selectedTransaction.ref} copy />
                       <DetailRow label="Status" value="Successful" success />
                   </div>
                   <div className="flex gap-4 mt-8">
                       <button className="flex-1 py-3 flex items-center justify-center gap-2 bg-gray-100 rounded-xl font-semibold text-gray-700 active:scale-95 transition-transform">
                          <AlertCircle className="w-4 h-4" /> Report
                       </button>
                       <button className="flex-1 py-3 flex items-center justify-center gap-2 bg-[#1a5f45] text-white rounded-xl font-semibold active:scale-95 transition-transform shadow-lg shadow-green-900/20">
                          <Share2 className="w-4 h-4" /> Share
                       </button>
                   </div>
               </div>
           </div>
        )}

        {/* 3. GEMINI AI MODAL (WITH KEY INPUT) */}
        {showAiModal && (
          <div className="absolute inset-0 z-[60] flex flex-col bg-white animate-in slide-in-from-bottom duration-300">
             <div className="bg-[#1a5f45] p-6 pb-8 rounded-b-[2rem] shadow-lg relative shrink-0">
                <div className="flex justify-between items-center text-white">
                   <div className="flex items-center gap-2">
                      <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                        <Sparkles className="w-5 h-5 text-yellow-300" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Gemini Advisor</h3>
                        <p className="text-xs text-green-200">Powered by Google AI</p>
                      </div>
                   </div>
                   <div className="flex gap-2">
                     <button onClick={() => setShowApiKeyInput(!showApiKeyInput)} className={`p-2 rounded-full transition-colors ${showApiKeyInput ? 'bg-white/30' : 'hover:bg-white/10'}`}>
                        <Settings className="w-6 h-6" />
                     </button>
                     <button onClick={() => setShowAiModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                   </div>
                </div>
                
                {showApiKeyInput && (
                  <div className="mt-4 bg-black/20 p-3 rounded-xl animate-in fade-in slide-in-from-top-2">
                    <label className="text-[10px] text-green-200 uppercase tracking-wider font-bold mb-1 block">Google API Key</label>
                    <input 
                      type="password" 
                      value={userApiKey}
                      onChange={(e) => setUserApiKey(e.target.value)}
                      placeholder="Paste your Gemini API Key here..."
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/20"
                    />
                    <p className="text-[10px] text-green-200 mt-2 leading-tight">Key is only stored in your browser session.</p>
                  </div>
                )}
             </div>

             <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 scroll-smooth">
                {aiMessages.map((msg, idx) => (
                   <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#1a5f45] text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}`}>{msg.text}</div>
                   </div>
                ))}
                {isAiLoading && <div className="text-xs text-gray-400 p-2 flex items-center gap-2"><RefreshCw className="w-3 h-3 animate-spin"/> Analyzing...</div>}
                <div ref={messagesEndRef} />
             </div>
             <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleAiSubmit} className="flex gap-2 relative">
                   <input type="text" value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask Gemini..." className="flex-1 bg-gray-100 border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1a5f45] outline-none" />
                   <button type="submit" disabled={isAiLoading || !aiInput.trim()} className="bg-[#1a5f45] text-white p-3 rounded-xl"><Send className="w-5 h-5" /></button>
                </form>
             </div>
          </div>
        )}

        {/* 4. TRANSFER MODAL */}
        {showTransferModal && (
          <div className="absolute inset-0 z-50 flex items-end md:items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowTransferModal(false)}></div>
             <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 animate-slide-up shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Quick Transfer</h3>
                  <button onClick={() => setShowTransferModal(false)} className="p-2 bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <div className="space-y-4">
                   <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex justify-between items-center">
                      <div>
                         <p className="text-sm text-green-700 mb-1">To</p>
                         <p className="font-semibold text-gray-800">Alex Johnson</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-bold">A</div>
                   </div>
                   <div className="flex gap-2">
                        {[5000, 10000, 20000].map(amt => (
                          <button key={amt} onClick={() => handleTransfer(amt)} className="flex-1 py-3 bg-gray-100 rounded-xl font-semibold text-gray-700 hover:bg-[#1a5f45] hover:text-white transition-colors active:scale-95 transform">₦{amt.toLocaleString()}</button>
                        ))}
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* 5. SIDE DRAWER */}
        <div className={`absolute inset-0 z-40 transition-visibility duration-300 ${isMenuOpen ? 'visible' : 'invisible delay-300'}`}>
          <div className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)}></div>
          <div className={`absolute left-0 top-0 bottom-0 w-[85%] max-w-xs bg-[#0a2f23] shadow-2xl text-white flex flex-col transition-transform duration-300 ease-out overflow-hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
             <div className="p-6 pb-4 bg-[#1a5f45]">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 text-xl font-bold">JD</div>
                    <button onClick={() => setIsMenuOpen(false)} className="p-1 hover:bg-white/10 rounded-full"><X className="w-6 h-6"/></button>
                </div>
                <h2 className="text-xl font-bold">John Doe</h2>
                <p className="text-sm text-green-200">Account ID: 88299100</p>
                <div className="flex gap-2 mt-4">
                    <span className="text-[10px] bg-black/20 px-2 py-1 rounded border border-white/10">Tier 3 Verified</span>
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded border border-yellow-500/30">Pro Member</span>
                </div>
             </div>
             <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2 mb-2">Account</p>
                    <DrawerItem icon={<User />} label="Profile Details" />
                    <DrawerItem icon={<FileText />} label="Statements & Reports" />
                    <DrawerItem icon={<Zap />} label="Upgrade Plan" />
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2 mb-2">Payments</p>
                    <DrawerItem icon={<Globe />} label="Beneficiaries" />
                    <DrawerItem icon={<Smartphone />} label="Airtime & Data" />
                    <DrawerItem icon={<CreditCard />} label="Card Management" />
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2 mb-2">Security</p>
                    <DrawerItem icon={<Shield />} label="Security Settings" />
                    <DrawerItem icon={<Key />} label="Change PIN" />
                    <DrawerItem icon={<Lock />} label="Biometrics" />
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2 mb-2">Support</p>
                    <DrawerItem icon={<HelpCircle />} label="Live Chat" />
                    <DrawerItem icon={<AlertCircle />} label="Report an Issue" />
                </div>
             </div>
             <div className="p-4 border-t border-white/10 bg-[#0a2f23]">
                <button className="flex items-center gap-3 text-red-300 w-full p-2 hover:bg-white/5 rounded-lg transition-colors">
                    <LogOut className="w-5 h-5"/> 
                    <span className="font-medium">Log Out</span>
                </button>
             </div>
          </div>
        </div>

        {/* --- MAIN UI --- */}
        <div className="bg-[#1a5f45] pt-12 md:pt-12 pb-6 px-6 text-white rounded-b-[2.5rem] shadow-lg relative z-10 shrink-0">
          <div className="flex justify-between items-center mb-6">
            <button onClick={() => setIsMenuOpen(true)} className="p-2 -ml-2 hover:bg-white/10 rounded-full active:scale-90 duration-200"><Menu className="w-6 h-6" /></button>
            <div className="flex items-center gap-2 bg-[#2d7a5d] px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform shadow-inner">
               <span>Main Account</span>
               <ChevronDown className="w-3 h-3" />
            </div>
            <button onClick={simulateRefresh} className="p-2 -mr-2 hover:bg-white/10 rounded-full active:scale-90 duration-200 active:rotate-180">
               {isLoading ? <RefreshCw className="w-6 h-6 animate-spin" /> : <RefreshCw className="w-6 h-6" />}
            </button>
          </div>
          <h1 className="text-2xl font-bold tracking-wide text-center mb-2 opacity-95">Banking</h1>
        </div>

        <div className="flex-1 bg-gray-50 px-6 pt-6 overflow-y-auto no-scrollbar pb-24">
          
          {activeTab === 'home' && (
            <div className="space-y-6">
              {isLoading ? (
                  <SkeletonLoader />
              ) : (
                  <div className="animate-fade-in space-y-6">
                      <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden relative p-6 h-[380px] flex flex-col justify-between transform transition-all hover:shadow-2xl">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-green-400/20 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-300/20 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-center">
                                <h2 className="text-gray-400 text-xs font-bold tracking-widest uppercase">Mobile Balance</h2>
                                <button onClick={() => setShowBalance(!showBalance)} className="text-gray-400 hover:text-green-700 transition-colors">
                                {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                </button>
                            </div>
                            <div className="h-40 w-full mt-4 relative group">
                                <svg viewBox="0 0 100 50" className="w-full h-full pl-6 overflow-visible">
                                    <defs>
                                    <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                                    </linearGradient>
                                    </defs>
                                    <path d="M0,45 Q15,42 25,25 T50,20 T75,12 T100,5 L100,50 L0,50 Z" fill="url(#gradient)" className="animate-draw-area origin-bottom scale-y-0" style={{ animationFillMode: 'forwards', animationDuration: '1s' }}/>
                                    <path d="M0,45 Q15,42 25,25 T50,20 T75,12 T100,5" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" className="drop-shadow-sm"/>
                                    <circle cx="100" cy="5" r="3" fill="#16a34a" className="animate-pulse" />
                                </svg>
                            </div>
                        </div>
                        <div className="relative z-10 mt-2 text-center">
                            <h3 className="text-2xl font-extrabold text-[#1a5f45] mb-2 tracking-tight">GOAL ACHIEVED</h3>
                            <div className="w-full h-1 bg-gray-100 rounded-full mb-4 overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-green-500 to-[#1a5f45] w-[85%] rounded-full animate-grow-width"></div>
                            </div>
                            <div className="text-right border-t border-gray-100 pt-3">
                                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Total Balance</p>
                                <p className="text-3xl font-bold text-gray-800 tracking-tighter">
                                    <span className="text-lg mr-1 text-gray-500 font-medium">₦</span>
                                    {showBalance ? formatCurrency(balance) : '****'}
                                </p>
                            </div>
                        </div>
                      </div>

                      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                        <QuickAction icon={<Sparkles className="text-yellow-500 animate-pulse" />} label="Insights ✨" onClick={() => setShowAiModal(true)} className="bg-yellow-50 hover:bg-yellow-100 border-yellow-200"/>
                        <QuickAction icon={<Plus />} label="Add Money" />
                        <QuickAction icon={<Send />} label="Transfer" onClick={() => setShowTransferModal(true)} />
                        <QuickAction icon={<FileText />} label="Bills" />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
                            <button className="text-xs font-semibold text-[#1a5f45]">See All</button>
                        </div>
                        <div className="space-y-3">
                            {transactions.map((tx) => (
                                <div key={tx.id} onClick={() => setSelectedTransaction(tx)} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 active:bg-gray-50 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-md ${tx.type === 'credit' ? 'bg-green-500' : 'bg-gray-800'}`}>{tx.icon}</div>
                                        <div>
                                            <p className="font-bold text-gray-800 text-sm">{tx.name}</p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-xs text-gray-400">{tx.date}</p>
                                                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{tx.category}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className={`font-bold text-sm ${tx.type === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>{tx.type === 'credit' ? '+' : '-'}₦{Math.abs(tx.amount).toLocaleString()}</span>
                                        <span className="text-[10px] text-gray-300">Tap for info</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                      </div>
                  </div>
              )}
            </div>
          )}

          {activeTab === 'gust' && (
             <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in p-8 perspective-1000">
                <div 
                  className={`relative w-80 h-48 cursor-pointer transition-transform duration-700 transform-style-3d ${isCardFlipped ? 'rotate-y-180' : ''}`}
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a5f45] to-[#0f3a2a] rounded-2xl p-6 text-white shadow-2xl backface-hidden flex flex-col justify-between border border-green-800/50">
                        <div className="flex justify-between items-start">
                            <Wallet className="w-8 h-8 opacity-80" />
                            <span className="text-xs font-mono opacity-60">DEBIT</span>
                        </div>
                        <div>
                            <p className="font-mono text-lg tracking-widest mb-1">**** **** **** 4288</p>
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-[9px] opacity-60 uppercase">Card Holder</p>
                                    <p className="text-sm font-medium">JOHN DOE</p>
                                </div>
                                <div>
                                    <p className="text-[9px] opacity-60 uppercase">Expires</p>
                                    <p className="text-sm font-medium">12/28</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            <div className="w-4 h-4 bg-red-500 rounded-full opacity-80 -mr-2"></div>
                            <div className="w-4 h-4 bg-yellow-500 rounded-full opacity-80"></div>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-gray-800 rounded-2xl p-6 text-white shadow-2xl backface-hidden rotate-y-180 flex flex-col justify-center transform border border-gray-700">
                        <div className="w-full h-10 bg-black mb-4 -mx-6 translate-x-6"></div>
                        <div className="bg-white w-full h-8 flex items-center justify-end px-2">
                             <span className="text-black font-mono font-bold italic transform -skew-x-12">882</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-4 text-center">Tap to see front</p>
                    </div>
                </div>
                <p className="mt-8 text-gray-500 text-sm">Tap the card to reveal CVV</p>
                <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                    <button className="bg-white p-4 rounded-xl shadow-sm text-gray-600 font-medium active:scale-95 transition-transform">Freeze Card</button>
                    <button className="bg-white p-4 rounded-xl shadow-sm text-gray-600 font-medium active:scale-95 transition-transform">Settings</button>
                </div>
             </div>
          )}

          {activeTab === 'rewards' && <StitchLoyaltyCard />}

           {activeTab === 'settings' && (
             <div className="animate-fade-in space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Settings</h2>
                {['Personal Info', 'Security', 'Notifications', 'Help & Support'].map((item, i) => (
                  <button key={i} className="w-full bg-white p-4 rounded-xl flex justify-between items-center shadow-sm active:bg-gray-50 active:scale-[0.98] transition-all">
                     <span className="font-medium text-gray-700">{item}</span>
                     <ArrowUpRight className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
             </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 px-6 py-4 pb-6 md:pb-6 rounded-b-[2.5rem]">
          <div className="flex justify-between items-center">
            <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home />} label="Home" />
            <NavButton active={activeTab === 'gust'} onClick={() => setActiveTab('gust')} icon={<Wallet />} label="Gust" />
            <div className="w-12 h-12 bg-[#1a5f45] rounded-full -mt-8 shadow-lg shadow-green-900/20 flex items-center justify-center text-white cursor-pointer active:scale-90 transition-transform hover:bg-[#154d38] animate-bounce-slight" onClick={() => setShowTransferModal(true)}>
               <ArrowUpRight className="w-6 h-6" />
            </div>
            <NavButton active={activeTab === 'rewards'} onClick={() => setActiveTab('rewards')} icon={<CreditCard />} label="Rewards" />
            <NavButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings />} label="Settings" />
          </div>
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        @keyframes draw-area { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        .animate-draw-area { animation-name: draw-area; animation-timing-function: ease-out; }
        @keyframes grow-width { from { width: 0%; } to { width: 85%; } }
        .animate-grow-width { animation: grow-width 1.5s ease-out forwards; }
        @keyframes grow-width-75 { from { width: 0%; } to { width: 75%; } }
        .animate-grow-width-75 { animation: grow-width-75 1.5s ease-out forwards; }
        @keyframes bounce-custom { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .animate-bounce-custom { animation: bounce-custom 0.5s ease-in-out; }
      `}</style>
    </div>
  );
}

// Sub Components
function StitchLoyaltyCard() {
  return (
    <div className="animate-fade-in">
    <div className="relative isolate overflow-hidden rounded-2xl bg-gray-900 px-6 pt-16 pb-12 shadow-2xl transition-all hover:scale-[1.02]">
      {/* Texture Image */}
      <img
        alt="Dark metal texture"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 mix-blend-overlay"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC37EEust--zZXmMZ0Lg0CwGK1bGjj85z3CkDguTEs2xTq_PbZeGSHwjoCPynSFGKu49wCqIyj0orLYGXOJztk2BKpfkoiCW8fmGUf__9Ca-iHAP638Tptnbub8fcT3rrJ-oADp6x42OsZeLMMcrKjSnG8xyC94id3282TkCqNA0BNUSJORRHpRCr-CgbekTUh8RR-FAYT6JnE4JEckZ7HiBj1745vIrKjIf4Fs29wShnWelY_IEtU5GAoMCXQokCWbtGw45LGS9K0"
      />
      {/* Gradient Blob */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20"></div>
      </div>

      <div className="mx-auto max-w-md text-center relative z-10">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Loyalty Card</h2>
        <div className="mt-8 flex items-center justify-between">
          <span className="text-sm font-medium text-amber-300 tracking-wider uppercase">Platinum Member</span>
          <Award className="w-8 h-8 text-amber-300 drop-shadow-lg" />
        </div>
        <div className="mt-4 text-left">
          <div className="flex justify-between text-sm text-gray-300 mb-2">
            <span>Progress</span>
            <span>75%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 border border-gray-700">
            <div className="bg-gradient-to-r from-amber-600 to-amber-300 h-full rounded-full animate-grow-width-75 shadow-[0_0_10px_rgba(251,191,36,0.5)]" style={{width: '75%'}}></div>
          </div>
        </div>
        <div className="mt-8 text-left">
          <p className="text-sm text-gray-300 uppercase tracking-widest font-semibold">Point Balance</p>
          <p className="text-5xl font-bold text-white tracking-tighter mt-1 drop-shadow-xl">1,250 <span className="text-lg font-medium text-amber-300">Points</span></p>
        </div>
      </div>
    </div>
    
    <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
            <button className="text-sm font-semibold text-[#1a5f45]">See All</button>
        </div>
        <div className="flex items-center justify-center p-8 bg-white border border-dashed border-gray-300 rounded-2xl">
            <p className="text-gray-400 text-sm font-medium">No recent point activity</p>
        </div>
    </div>
    </div>
  )
}

function SkeletonLoader() {
    return (
        <div className="space-y-6 animate-pulse">
            <div className="w-full bg-gray-300 rounded-3xl h-[380px] opacity-50"></div>
            <div className="flex gap-4 overflow-hidden">
                {[1,2,3,4].map(i => <div key={i} className="w-16 h-20 bg-gray-200 rounded-xl shrink-0"></div>)}
            </div>
            <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="w-full h-16 bg-gray-200 rounded-2xl"></div>)}
            </div>
        </div>
    )
}

function DetailRow({ label, value, copy, success }) {
    return (
        <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
            <span className="text-gray-400 text-sm font-medium">{label}</span>
            <div className="flex items-center gap-2">
                <span className={`font-semibold ${success ? 'text-green-600 bg-green-50 px-2 py-1 rounded text-xs' : 'text-gray-800 text-sm'}`}>{value}</span>
                {copy && <Copy className="w-3 h-3 text-gray-400 cursor-pointer" />}
            </div>
        </div>
    )
}

function DrawerItem({ icon, label }) {
    return (
        <button className="flex items-center gap-4 w-full p-3 hover:bg-white/5 rounded-xl transition-all group active:scale-95 text-left">
            <span className="text-green-200 group-hover:text-white transition-colors">{React.cloneElement(icon, { className: "w-5 h-5" })}</span>
            <span className="font-medium text-sm text-gray-100 flex-1">{label}</span>
            <ChevronRight className="w-4 h-4 text-gray-500"/>
        </button>
    )
}

function QuickAction({ icon, label, onClick, className }) {
   return (
      <div className="flex flex-col items-center gap-2 min-w-[70px] cursor-pointer group" onClick={onClick}>
         <div className={`w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-[#1a5f45] group-active:scale-90 transition-transform group-hover:bg-green-50 ${className}`}>
            {React.cloneElement(icon, { className: "w-6 h-6" })}
         </div>
         <span className="text-[10px] font-semibold text-gray-500">{label}</span>
      </div>
   )
}

function NavButton({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-[#1a5f45] scale-105' : 'text-gray-400 hover:text-gray-600'}`}>
      <div className="w-6 h-6 flex items-center justify-center">{React.cloneElement(icon, { className: active ? "w-6 h-6 fill-current" : "w-6 h-6" })}</div>
      <span className="text-[10px] font-medium">{label}</span>
      <div className={`w-1 h-1 bg-[#1a5f45] rounded-full mt-1 transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}></div>
    </button>
  );
}