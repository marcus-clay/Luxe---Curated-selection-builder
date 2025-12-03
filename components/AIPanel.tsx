import React, { useState, useEffect } from 'react';
import { ClientProfile, CanvasItem } from '../types';
import { Sparkles, Send, Share2, PenTool, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIPanelProps {
  client: ClientProfile;
  items: CanvasItem[];
  generatedText: string;
  isGenerating: boolean;
  onGenerateText: () => void;
  onExport: () => void;
}

export const AIPanel: React.FC<AIPanelProps> = ({ 
  client, 
  items, 
  generatedText, 
  isGenerating, 
  onGenerateText,
  onExport
}) => {
  const [displayedText, setDisplayedText] = useState('');

  // Typewriter effect
  useEffect(() => {
    if (!generatedText) {
        setDisplayedText('');
        return;
    }
    
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(generatedText.substring(0, index));
      index++;
      if (index > generatedText.length) clearInterval(interval);
    }, 20); // Speed of typing

    return () => clearInterval(interval);
  }, [generatedText]);

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col z-20 shadow-soft h-full">
      {/* Client Profile Summary */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Client Profile</h2>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 border border-gray-200 flex items-center justify-center text-xs font-serif italic text-gray-600">
                {client.name.split(' ').map(n => n[0]).join('')}
            </div>
        </div>
        <div className="space-y-3">
            <div className="group">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Name</label>
                <div className="text-sm text-gray-800 border-b border-transparent group-hover:border-gray-200 transition-colors py-0.5">
                    {client.name}
                </div>
            </div>
            <div className="group">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Occasion</label>
                <div className="text-sm text-gray-800 border-b border-transparent group-hover:border-gray-200 transition-colors py-0.5">
                    {client.occasion}
                </div>
            </div>
            <div className="group">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Preferences</label>
                <div className="text-sm text-gray-500 leading-relaxed">
                    {client.preferences}
                </div>
            </div>
        </div>
      </div>

      {/* Editorial Section */}
      <div className="flex-1 p-6 flex flex-col bg-gray-50/50">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <Sparkles className={`w-4 h-4 ${isGenerating ? 'text-amber-500 animate-spin' : 'text-gray-400'}`} />
                <h3 className="text-sm font-semibold text-gray-900">Editorial Note</h3>
            </div>
            <button 
                onClick={onGenerateText}
                disabled={isGenerating || items.length === 0}
                className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition-colors disabled:opacity-50"
                title="Regenerate"
            >
                <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            </button>
        </div>

        <div className="flex-1 bg-white border border-gray-200 rounded-xl p-5 shadow-sm relative overflow-hidden group">
            <AnimatePresence>
                {!generatedText && !isGenerating && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center"
                    >
                        <PenTool className="w-8 h-8 mb-3 opacity-20" />
                        <p className="text-xs">Add items to the moodboard to generate a personalized note.</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="font-serif text-gray-800 leading-relaxed text-[15px] italic">
                {displayedText}
                {isGenerating && (
                    <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-gray-400 animate-pulse" />
                )}
            </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-6 border-t border-gray-200 bg-white">
        <button
            onClick={onExport}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-3.5 rounded-lg text-sm font-medium shadow-soft hover:shadow-lg transform active:scale-[0.98] transition-all"
        >
            <Share2 className="w-4 h-4" />
            <span>Preview & Export Selection</span>
        </button>
      </div>
    </div>
  );
};
