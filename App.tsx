import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { AIPanel } from './components/AIPanel';
import { ExportModal } from './components/ExportModal';
import { Product, CanvasItem, ClientProfile } from './types';
import { MOCK_PRODUCTS, INITIAL_CLIENT_PROFILE } from './constants';
import { generateEditorial, getSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [client] = useState<ClientProfile>(INITIAL_CLIENT_PROFILE);
  const [generatedText, setGeneratedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestedIds, setSuggestedIds] = useState<string[]>([]);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Generate simple ID
  const generateId = () => Math.random().toString(36).substr(2, 9);

  const handleAddProduct = (product: Product, dropPosition?: { x: number; y: number }) => {
    // Find max Z-index to place new item on top
    const maxZ = items.length > 0 ? Math.max(...items.map(i => i.zIndex)) : 0;
    
    const newItem: CanvasItem = {
      ...product,
      instanceId: generateId(),
      x: dropPosition ? dropPosition.x : Math.random() * 200 + 50,
      y: dropPosition ? dropPosition.y : Math.random() * 200 + 50,
      rotation: (Math.random() - 0.5) * 10, // Natural rotation
      zIndex: maxZ + 1,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedId(newItem.instanceId); // Auto-select new item
  };

  const handleUpdateItem = (id: string, updates: Partial<CanvasItem>) => {
    setItems((prev) => prev.map(item => item.instanceId === id ? { ...item, ...updates } : item));
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter(item => item.instanceId !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleGenerateText = async () => {
    setIsGenerating(true);
    setGeneratedText('');
    const text = await generateEditorial(items, client);
    setGeneratedText(text);
    setIsGenerating(false);
  };

  // Depth Management
  const handleBringToFront = (id: string) => {
    const maxZ = items.length > 0 ? Math.max(...items.map(i => i.zIndex)) : 0;
    handleUpdateItem(id, { zIndex: maxZ + 1 });
  };

  const handleSendToBack = (id: string) => {
    const minZ = items.length > 0 ? Math.min(...items.map(i => i.zIndex)) : 0;
    handleUpdateItem(id, { zIndex: minZ - 1 });
  };

  // Magic Layout (AI Assist Simulation)
  const handleMagicLayout = () => {
    const containerWidth = 800; // Approx usable width
    const containerHeight = 600;
    
    setItems(prev => prev.map((item, index) => {
      // Create a scattered but centered layout
      const angle = (index / prev.length) * Math.PI * 2;
      const radius = 150 + Math.random() * 100;
      
      return {
        ...item,
        x: (containerWidth / 2) + Math.cos(angle) * radius - 100 + (Math.random() * 40 - 20),
        y: (containerHeight / 2) + Math.sin(angle) * radius - 150 + (Math.random() * 40 - 20),
        rotation: (Math.random() - 0.5) * 20,
        zIndex: index, // Reset z-order based on list order
      };
    }));
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Backspace' || e.key === 'Delete') && selectedId) {
        handleRemoveItem(selectedId);
      }
      if (e.key === 'Escape') {
        setSelectedId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  // Auto-suggest when items change
  useEffect(() => {
    if (items.length > 0) {
      const fetchSuggestions = async () => {
        const ids = await getSuggestions(items, MOCK_PRODUCTS);
        setSuggestedIds(ids);
      };
      const timer = setTimeout(fetchSuggestions, 1000);
      return () => clearTimeout(timer);
    } else {
        setSuggestedIds([]);
    }
  }, [items.length]);

  return (
    <div className="flex h-screen w-full bg-gray-50 text-gray-900 font-sans overflow-hidden selection:bg-gray-200">
      <Sidebar 
        products={MOCK_PRODUCTS} 
        onAddProduct={handleAddProduct}
        suggestedIds={suggestedIds}
      />
      
      <Canvas 
        items={items} 
        selectedId={selectedId}
        onSelect={setSelectedId}
        onUpdateItem={handleUpdateItem}
        onRemoveItem={handleRemoveItem}
        onAddProduct={handleAddProduct}
        onBringToFront={handleBringToFront}
        onSendToBack={handleSendToBack}
        onMagicLayout={handleMagicLayout}
      />
      
      <AIPanel 
        client={client}
        items={items}
        generatedText={generatedText}
        isGenerating={isGenerating}
        onGenerateText={handleGenerateText}
        onExport={() => setIsExportOpen(true)}
      />

      <ExportModal 
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        items={items}
        client={client}
        editorial={generatedText}
      />
    </div>
  );
};

export default App;