/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, X, Send, Sparkles, Languages, Check, ArrowRight, Loader2,
  Globe, MapPin, Brain, Image as ImageIcon, Sparkle, Upload, Trash2, AlertCircle, Download
} from 'lucide-react';
import { ChatMessage, Product } from '../types';

interface AIChatAssistantProps {
  onSelectProduct: (product: Product) => void;
  products: Product[];
  lang: 'en' | 'kn' | 'hi';
  t: Record<string, string>;
}

export default function AIChatAssistant({ onSelectProduct, products, lang, t }: AIChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'image'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  
  // Assistant Configuration States
  const [assistantMode, setAssistantMode] = useState<'lite' | 'standard' | 'thinking'>('standard');
  const [useSearch, setUseSearch] = useState(false);
  const [useMaps, setUseMaps] = useState(false);
  const [attachedImage, setAttachedImage] = useState<{ data: string; mimeType: string; name: string } | null>(null);

  // Image Lab Generation States
  const [imagePrompt, setImagePrompt] = useState('');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [imageAspect, setImageAspect] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('1:1');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageGenError, setImageGenError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const starterChips = lang === 'kn' ? [
    'ಇಂದಿನ ಆಫರ್‌ಗಳು ಯಾವುವು?',
    'ಉತ್ತಮ ಫೋನ್ ತೋರಿಸಿ',
    'ಆರೋಗ್ಯಕರ ಹಸಿರು ಚಹಾ ಇದೆಯೇ?',
    'ಯೋಗ ಮ್ಯಾಟ್ ಬೆಲೆ ಎಷ್ಟು?'
  ] : lang === 'hi' ? [
    'आज के बेस्ट ऑफर्स क्या हैं?',
    'एक अच्छा फोन दिखाएं',
    'क्या आपके पास ग्रीन टी है?',
    'योग मैट की कीमत क्या है?'
  ] : [
    "What are today's deals?",
    'Show me a premium laptop',
    'Do you have organic tea?',
    'Recommend sports gear'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeTab === 'chat') {
      scrollToBottom();
    }
  }, [messages, isLoading, activeTab]);

  // Sync initial message on language change or startup
  useEffect(() => {
    setMessages([
      {
        id: 'init',
        sender: 'bot',
        text: lang === 'kn'
          ? 'ನಮಸ್ಕಾರ! ನಾನು E-Shopy AI ಸಹಾಯಕ. ವೆಬ್ ಹುಡುಕಾಟ, ನಕ್ಷೆಗಳು, ದೃಶ್ಯ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಉನ್ನತ-ಚಿಂತನೆಯ ಸಾಮರ್ಥ್ಯಗಳೊಂದಿಗೆ ನಾನು ಸುಸಜ್ಜಿತನಾಗಿದ್ದೇನೆ. ಇಂದಿನ ಅದ್ಭುತ ಕೊಡುಗೆಗಳನ್ನು ಹುಡುಕಲು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?'
          : lang === 'hi'
          ? 'नमस्ते! मैं E-Shopy एआई सहायक हूँ। मैं वेब खोज, मानचित्र, छवि विश्लेषण और उच्च-चिंतन क्षमताओं से लैस हूँ। आज के बेहतरीन ऑफर्स खोजने में मैं आपकी कैसे मदद कर सकता हूँ?'
          : 'Hello! I am your advanced E-Shopy AI Assistant. I am equipped with Web Search, Google Maps, Image Understanding, and Deep Thinking reasoning. How can I help you today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [lang]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setAttachedImage({
        data: base64,
        mimeType: file.type,
        name: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSendMessage = async (text: string) => {
    if ((!text.trim() && !attachedImage) || isLoading) return;

    const currentImage = attachedImage;
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: text || 'Analyzed uploaded image',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: currentImage ? `data:${currentImage.mimeType};base64,${currentImage.data}` : undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text || 'Analyze this image',
          history: messages.map(m => ({ sender: m.sender, text: m.text })),
          image: currentImage ? { data: currentImage.data, mimeType: currentImage.mimeType } : undefined,
          mode: assistantMode,
          useSearch,
          useMaps
        })
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'bot',
        text: data.response || 'I am sorry, I am having trouble processing that right now.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: data.sources || undefined
      };

      setMessages(prev => [...prev, botMsg]);

      // Detect product mentions to show direct recommendation cards
      const lowercaseText = text.toLowerCase();
      const detectedProds = products.filter(p => 
        lowercaseText.includes(p.name.toLowerCase()) || 
        lowercaseText.includes(p.category.toLowerCase()) ||
        lowercaseText.includes(p.brand.toLowerCase()) ||
        p.name.toLowerCase().split(' ').some(word => word.length > 3 && lowercaseText.includes(word))
      ).slice(0, 2);

      if (detectedProds.length > 0) {
        setSuggestedProducts(detectedProds);
      } else {
        const randomFeatured = products.filter(p => p.isTrending || p.isBestSeller).slice(0, 2);
        setSuggestedProducts(randomFeatured);
      }

    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: 'error',
          sender: 'bot',
          text: `AI Assistant is temporarily offline: ${err.message || 'Please check your API configuration.'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim() || isGeneratingImage) return;

    setIsGeneratingImage(true);
    setImageGenError(null);
    setGeneratedImage(null);

    try {
      const res = await fetch('/api/gemini/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          size: imageSize,
          aspectRatio: imageAspect
        })
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedImage(data.image);
    } catch (err: any) {
      console.error(err);
      setImageGenError(err.message || 'Image Generation Failed. Please try another prompt.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans" id="ai-chat-container">
      {isOpen ? (
        <div className="w-[360px] md:w-[410px] h-[580px] shadow-2xl rounded-2xl flex flex-col overflow-hidden bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 transition-all duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-blue to-blue-700 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-brand-orange animate-pulse" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-sm tracking-wide flex items-center gap-2">
                  {t.liveChat || 'AI Shopping Assistant'}
                </h3>
                <span className="text-[11px] text-blue-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
                  Active & Powered by Gemini
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Subheader / Mode & Feature Tab Selector */}
          <div className="flex bg-slate-100 dark:bg-slate-900/60 p-1 border-b border-slate-200/50 dark:border-slate-800/50">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg transition-all border-0 cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-white dark:bg-slate-800 text-brand-blue dark:text-blue-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Chat Assist
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg transition-all border-0 cursor-pointer ${
                activeTab === 'image'
                  ? 'bg-white dark:bg-slate-800 text-brand-blue dark:text-blue-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-brand-orange" />
              Image Lab (1K-4K)
            </button>
          </div>

          {/* Tab 1: Chat Assist */}
          {activeTab === 'chat' && (
            <>
              {/* Intelligent Toolbar */}
              <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-150 dark:border-slate-800 px-3 py-2 flex items-center justify-between gap-1.5 flex-wrap">
                {/* Mode Selector */}
                <div className="flex items-center gap-1">
                  <Brain className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={assistantMode}
                    onChange={(e: any) => setAssistantMode(e.target.value)}
                    className="bg-transparent text-xs text-slate-600 dark:text-slate-300 border-0 focus:ring-0 focus:outline-none font-semibold cursor-pointer"
                  >
                    <option value="lite">Lite (Fast)</option>
                    <option value="standard">Standard</option>
                    <option value="thinking">Thinking (High)</option>
                  </select>
                </div>

                {/* Grounding Web Search & Maps */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setUseSearch(!useSearch);
                      if (!useSearch) setUseMaps(false);
                    }}
                    title="Toggle Google Search data"
                    className={`p-1.5 rounded-lg flex items-center gap-1 transition-all border text-[10px] font-bold cursor-pointer ${
                      useSearch 
                        ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' 
                        : 'bg-transparent text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Search</span>
                  </button>

                  <button
                    onClick={() => {
                      setUseMaps(!useMaps);
                      if (!useMaps) setUseSearch(false);
                    }}
                    title="Toggle Google Maps data"
                    className={`p-1.5 rounded-lg flex items-center gap-1 transition-all border text-[10px] font-bold cursor-pointer ${
                      useMaps 
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                        : 'bg-transparent text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Maps</span>
                  </button>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.sender === 'user' 
                        ? 'bg-brand-blue text-white rounded-tr-none text-right' 
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-xs border border-slate-100 dark:border-slate-800 rounded-tl-none text-left'
                    }`}>
                      {msg.image && (
                        <img 
                          src={msg.image} 
                          alt="Attached media" 
                          className="w-full max-h-40 object-cover rounded-lg mb-2" 
                        />
                      )}
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                      
                      {/* Grounding Web/Map references */}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                            <Globe className="w-3 h-3 text-blue-500" />
                            Verified Search Results
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {msg.sources.map((src: any, sIdx: number) => (
                              <a
                                key={sIdx}
                                href={src.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-500/5 dark:bg-blue-500/10 text-[10px] font-medium text-blue-600 dark:text-blue-400 rounded-md border border-blue-500/15 hover:bg-blue-500/10 transition-colors"
                              >
                                <span className="truncate max-w-[120px]">{src.title || 'Web Source'}</span>
                                <ArrowRight className="w-2.5 h-2.5 shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-xs pl-2">
                    <Loader2 className="w-4 h-4 animate-spin text-brand-orange" />
                    <span>AI Assistant is typing...</span>
                  </div>
                )}

                {/* Smart suggested product catalog reference */}
                {!isLoading && suggestedProducts.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2 text-left">
                    <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-brand-orange" />
                      Suggested Catalog Items
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {suggestedProducts.map(prod => (
                        <div 
                          key={prod.id}
                          onClick={() => onSelectProduct(prod)}
                          className="bg-white dark:bg-slate-900 p-2 rounded-xl shadow-xs border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-brand-orange hover:shadow-md transition-all duration-200"
                        >
                          <img 
                            src={prod.image} 
                            alt={prod.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-16 object-cover rounded-lg mb-1"
                          />
                          <h4 className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 truncate">{prod.name}</h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[11px] font-bold text-brand-blue dark:text-blue-400">₹{prod.price}</span>
                            <ArrowRight className="w-2.5 h-2.5 text-slate-400" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Starter Chips */}
              {messages.length <= 1 && !isLoading && (
                <div className="p-3 bg-slate-100 dark:bg-slate-950/80 border-t border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-[10px] text-slate-400 block mb-1.5 text-left">Ask me anything:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {starterChips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(chip)}
                        className="text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-orange text-slate-700 dark:text-slate-300 py-1 px-2.5 rounded-full transition-colors duration-150 cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Attached Image Status */}
              {attachedImage && (
                <div className="p-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={`data:${attachedImage.mimeType};base64,${attachedImage.data}`}
                      alt="Upload preview"
                      className="w-10 h-10 object-cover rounded-lg border border-slate-200 dark:border-slate-800"
                    />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[200px]">{attachedImage.name}</p>
                      <p className="text-[10px] text-slate-400">Ready for visual analysis</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAttachedImage(null)}
                    className="p-1 text-slate-400 hover:text-red-500 rounded-lg cursor-pointer bg-transparent border-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Chat Form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }}
                className="p-3 bg-white dark:bg-slate-950 border-t border-slate-150 dark:border-slate-800 flex gap-2"
              >
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload image for analysis"
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-brand-blue rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0 border-0"
                >
                  <Upload className="w-4 h-4" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={attachedImage ? "Add visual search prompt..." : "Ask E-Shopy AI Assistant..."}
                  className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-amber-500 text-slate-800 dark:text-slate-100"
                />
                <button
                  type="submit"
                  disabled={(!inputText.trim() && !attachedImage) || isLoading}
                  className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold p-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center border-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* Tab 2: Image Lab */}
          {activeTab === 'image' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3 flex gap-2.5 items-start text-left">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                  <div className="text-xs">
                    <h4 className="font-bold text-amber-800 dark:text-amber-400">Gemini Image Lab</h4>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                      Generate ultra-quality product ideas, custom banners, or graphics with custom resolutions.
                    </p>
                  </div>
                </div>

                {/* Prompt */}
                <div className="space-y-1 text-left">
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Concept Prompt</label>
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="Describe your design concept (e.g. 'Cyberpunk sneakers with neon green stripes, floating on a dark reflective floor, studio cinematic 3D render')"
                    className="w-full h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500 text-slate-800 dark:text-slate-100 resize-none"
                  />
                </div>

                {/* Aspect Ratio & Quality Selection */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Aspect Ratio</label>
                    <select
                      value={imageAspect}
                      onChange={(e: any) => setImageAspect(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-slate-700 dark:text-slate-200 font-medium"
                    >
                      <option value="1:1">1:1 Square</option>
                      <option value="16:9">16:9 Landscape</option>
                      <option value="9:16">9:16 Portrait</option>
                      <option value="4:3">4:3 Standard</option>
                      <option value="3:4">3:4 Classic</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Quality / Size</label>
                    <select
                      value={imageSize}
                      onChange={(e: any) => setImageSize(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-slate-700 dark:text-slate-200 font-medium"
                    >
                      <option value="1K">1K High Definition</option>
                      <option value="2K">2K Super Ultra</option>
                      <option value="4K">4K Masterpiece</option>
                    </select>
                  </div>
                </div>

                {/* Error */}
                {imageGenError && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex gap-2 text-xs text-red-600 dark:text-red-400 items-center text-left">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p className="font-semibold">{imageGenError}</p>
                  </div>
                )}

                {/* Result Preview Box */}
                {isGeneratingImage ? (
                  <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl h-44 flex flex-col items-center justify-center p-4 bg-slate-100/50 dark:bg-slate-900/30">
                    <Loader2 className="w-8 h-8 text-brand-orange animate-spin mb-2" />
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Generating Concept Art...</p>
                    <p className="text-[10px] text-slate-400 mt-1">Refining pixels & textures with Gemini 3.1</p>
                  </div>
                ) : generatedImage ? (
                  <div className="relative group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black h-44">
                    <img
                      src={generatedImage}
                      alt="Generated design"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] text-white font-mono font-bold tracking-wider">CONCEPT READY</span>
                      <a
                        href={generatedImage}
                        download="eshopy-concept.png"
                        className="bg-brand-orange hover:bg-amber-500 text-black p-1.5 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                        title="Download Image"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl h-44 flex flex-col items-center justify-center p-4 text-slate-400 dark:text-slate-500">
                    <ImageIcon className="w-8 h-8 mb-1.5 opacity-60" />
                    <p className="text-xs font-medium">No concepts generated yet</p>
                    <p className="text-[10px]">Your custom high-res assets will appear here</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleGenerateImage}
                disabled={!imagePrompt.trim() || isGeneratingImage}
                className="w-full mt-4 bg-gradient-to-r from-brand-blue to-blue-600 hover:from-blue-600 hover:to-brand-blue disabled:opacity-50 text-white font-bold py-3 px-4 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-2 shadow-md transition-all border-0"
              >
                <Sparkle className="w-4 h-4 text-brand-orange animate-pulse" />
                Generate Design Concept
              </button>
            </div>
          )}

        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-brand-blue to-blue-600 hover:from-blue-600 hover:to-brand-blue shadow-lg hover:shadow-brand-blue/30 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer flex items-center gap-2 group border border-blue-400/20"
        >
          <Sparkles className="w-5 h-5 text-brand-orange animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-36 transition-all duration-500 ease-out font-medium text-sm whitespace-nowrap">
            {t.liveChat || 'AI Assist'}
          </span>
          <MessageSquare className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
