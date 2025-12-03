import React, { useRef, useState } from 'react';
import { CanvasItem, Product } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, ArrowDownToLine, ArrowUpToLine, Wand2 } from 'lucide-react';

interface CanvasProps {
  items: CanvasItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onUpdateItem: (id: string, updates: Partial<CanvasItem>) => void;
  onRemoveItem: (id: string) => void;
  onAddProduct: (product: Product, position?: { x: number, y: number }) => void;
  onBringToFront: (id: string) => void;
  onSendToBack: (id: string) => void;
  onMagicLayout: () => void;
}

export const Canvas: React.FC<CanvasProps> = ({ 
  items, 
  selectedId, 
  onSelect, 
  onUpdateItem, 
  onRemoveItem, 
  onAddProduct,
  onBringToFront,
  onSendToBack,
  onMagicLayout
}) => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    try {
        const data = e.dataTransfer.getData('application/json');
        if (data && constraintsRef.current) {
            const product = JSON.parse(data) as Product;
            const rect = constraintsRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left - 96; 
            const y = e.clientY - rect.top - 120;
            onAddProduct(product, { x, y });
        }
    } catch (err) {
        console.error("Failed to parse dropped item", err);
    }
  };

  return (
    <div className="flex-1 relative bg-gray-50 overflow-hidden flex flex-col" onClick={() => onSelect(null)}>
       {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      {/* Header / Toolbar */}
      <div className="absolute top-6 left-0 right-0 px-8 flex justify-between items-center z-10 pointer-events-none">
        <h2 className="text-gray-400 text-xs font-medium tracking-[0.2em] uppercase">Moodboard</h2>
        
        {/* Magic Layout Button */}
        <button 
            onClick={(e) => { e.stopPropagation(); onMagicLayout(); }}
            className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-full shadow-sm text-xs font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-all active:scale-95"
        >
            <Wand2 className="w-3.5 h-3.5 text-purple-500" />
            <span>Smart Layout</span>
        </button>
      </div>

      {/* Canvas Area */}
      <div 
        ref={constraintsRef} 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-1 m-8 relative transition-all duration-300 ease-out rounded-2xl
            ${isDragOver ? 'bg-blue-50/30 ring-4 ring-blue-100/50' : ''}`}
      >
        <AnimatePresence>
            {items.length === 0 && !isDragOver && (
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                    <div className="text-center text-gray-300">
                        <Layers className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p className="text-sm font-medium">Canvas Empty</p>
                        <p className="text-xs mt-1 opacity-70">Drag items from the catalog</p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

        {items.map((item) => (
          <DraggableItem
            key={item.instanceId}
            item={item}
            isSelected={selectedId === item.instanceId}
            constraintsRef={constraintsRef}
            onSelect={() => onSelect(item.instanceId)}
            onUpdate={(updates) => onUpdateItem(item.instanceId, updates)}
            onRemove={() => onRemoveItem(item.instanceId)}
            onBringToFront={() => onBringToFront(item.instanceId)}
            onSendToBack={() => onSendToBack(item.instanceId)}
          />
        ))}
      </div>
    </div>
  );
};

interface DraggableItemProps {
  item: CanvasItem;
  isSelected: boolean;
  constraintsRef: React.RefObject<HTMLDivElement>;
  onSelect: () => void;
  onUpdate: (updates: Partial<CanvasItem>) => void;
  onRemove: () => void;
  onBringToFront: () => void;
  onSendToBack: () => void;
}

const DraggableItem: React.FC<DraggableItemProps> = ({ 
    item, 
    isSelected, 
    constraintsRef, 
    onSelect, 
    onUpdate, 
    onRemove,
    onBringToFront,
    onSendToBack
}) => {
  return (
    <>
        <motion.div
            drag
            dragConstraints={constraintsRef}
            dragMomentum={false}
            dragElastic={0.05}
            // Z-Index Logic: Dragging lifts it up temporarily, selected stays high, rest respects layer order
            style={{ 
                zIndex: item.zIndex,
                touchAction: 'none'
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
                scale: isSelected ? 1.02 : 1, 
                opacity: 1, 
                x: item.x, 
                y: item.y,
                rotate: item.rotation,
                boxShadow: isSelected 
                    ? "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" // Higher float when selected
                    : "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)"
            }}
            whileHover={{ scale: 1.01, cursor: "grab" }}
            whileDrag={{ 
                scale: 1.05, 
                cursor: "grabbing",
                zIndex: 1000,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            onMouseDown={(e) => {
                e.stopPropagation();
                onSelect();
            }}
            onDragEnd={(_, info) => {
                onUpdate({ x: item.x + info.offset.x, y: item.y + info.offset.y });
            }}
            className={`absolute w-48 bg-white p-3 rounded-lg border transition-colors group
                ${isSelected ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-100 hover:border-gray-300'}`}
        >
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-gray-50 mb-3 pointer-events-none">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
            </div>
            
            <div className="text-center pointer-events-none">
                <p className="text-[9px] text-gray-400 uppercase tracking-widest truncate mb-1">{item.brand}</p>
                <p className="text-xs font-medium text-gray-900 leading-tight truncate">{item.name}</p>
            </div>
        </motion.div>

        {/* Floating Context Toolbar (Dynamic Island Style) */}
        <AnimatePresence>
            {isSelected && (
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9, left: item.x + 96, top: item.y - 50 }}
                    animate={{ opacity: 1, y: 0, scale: 1, left: item.x + 96, top: item.y - 50 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9, left: item.x + 96, top: item.y - 50 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute z-[1001] flex items-center gap-1 p-1 bg-gray-900/90 backdrop-blur-md rounded-full shadow-xl border border-white/10 -translate-x-1/2"
                    style={{ pointerEvents: 'auto' }}
                    onClick={(e) => e.stopPropagation()} // Prevent clicking toolbar from selecting background
                >
                    <button 
                        onClick={onBringToFront} 
                        className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                        title="Bring to Front"
                    >
                        <ArrowUpToLine className="w-3.5 h-3.5" />
                    </button>
                    <button 
                        onClick={onSendToBack} 
                        className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                        title="Send to Back"
                    >
                        <ArrowDownToLine className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-px h-3 bg-white/20 mx-0.5" />
                    <button 
                        onClick={onRemove} 
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-full transition-colors"
                        title="Remove"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
};