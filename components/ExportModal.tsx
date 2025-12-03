import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Link, Check } from 'lucide-react';
import { CanvasItem, ClientProfile } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CanvasItem[];
  client: ClientProfile;
  editorial: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, items, client, editorial }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="fixed inset-0 m-auto max-w-4xl h-[85vh] bg-gray-50 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row"
          >
             {/* Preview Side (Left - Visual) */}
             <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-white border-r border-gray-100 shadow-xl relative transform perspective-1000">
                <button 
                  onClick={onClose}
                  className="absolute top-4 left-4 md:hidden p-2 rounded-full bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </button>
                
                {/* The "Paper" Document */}
                <div className="max-w-xl mx-auto bg-white min-h-[600px] flex flex-col">
                    <div className="text-center mb-12">
                         <h1 className="font-serif italic text-3xl mb-2 text-gray-900">Lumière</h1>
                         <div className="w-8 h-0.5 bg-gray-900 mx-auto opacity-20 my-4"></div>
                         <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Curated for {client.name}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mb-12">
                        {items.slice(0, 4).map((item) => (
                             <div key={item.instanceId} className="flex flex-col items-center">
                                <div className="aspect-[3/4] w-full bg-gray-50 mb-3 overflow-hidden rounded-sm">
                                    <img src={item.image} className="w-full h-full object-cover mix-blend-multiply" alt={item.name} />
                                </div>
                                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">{item.brand}</span>
                                <span className="text-xs text-gray-900 text-center">{item.name}</span>
                             </div>
                        ))}
                    </div>

                    <div className="mt-auto bg-gray-50 p-8 rounded-lg">
                        <h3 className="font-serif text-lg mb-4 text-gray-800">Editor's Note</h3>
                        <p className="font-serif italic text-gray-600 leading-relaxed text-sm">
                            "{editorial || 'A curated selection of timeless pieces...'}"
                        </p>
                    </div>
                </div>
             </div>

             {/* Actions Side (Right) */}
             <div className="w-full md:w-80 bg-gray-50 p-8 flex flex-col justify-between border-l border-white/50">
                <div>
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Ready to Share</h2>
                            <p className="text-xs text-gray-500 mt-1">Export ID: #LUM-{Math.floor(Math.random() * 10000)}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors hidden md:block">
                            <X className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>

                    <div className="space-y-4">
                         <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                            <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3">Format Options</h3>
                            <div className="space-y-2">
                                <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                    <div className="w-4 h-4 rounded-full border border-gray-300 bg-white flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                                    </div>
                                    <span className="text-sm text-gray-700">Interactive Web Link</span>
                                </label>
                                <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                    <div className="w-4 h-4 rounded-full border border-gray-300 bg-white"></div>
                                    <span className="text-sm text-gray-700">High-Res PDF</span>
                                </label>
                            </div>
                         </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <button 
                        onClick={handleCopyLink}
                        className="w-full bg-white border border-gray-200 text-gray-700 py-3 rounded-lg text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Link className="w-4 h-4" />}
                        {copied ? 'Copied to Clipboard' : 'Copy Link'}
                    </button>
                    <button className="w-full bg-gray-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-black transition-all flex items-center justify-center gap-2 shadow-soft hover:shadow-lg transform active:scale-[0.98]">
                        <Download className="w-4 h-4" />
                        Download PDF
                    </button>
                </div>
             </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
