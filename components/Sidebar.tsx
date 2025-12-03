import React, { useMemo, useState } from 'react';
import { Product } from '../types';
import { motion } from 'framer-motion';
import { Search, Grid, Tag, GripVertical } from 'lucide-react';

interface SidebarProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  suggestedIds: string[];
}

export const Sidebar: React.FC<SidebarProps> = ({ products, onAddProduct, suggestedIds }) => {
  const [filter, setFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(filter.toLowerCase()) || 
                            p.brand.toLowerCase().includes(filter.toLowerCase());
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, filter, selectedCategory]);

  const categories = Array.from(new Set(products.map(p => p.category)));

  const handleDragStart = (e: React.DragEvent, product: Product) => {
    // Set data for the drop target
    e.dataTransfer.setData('application/json', JSON.stringify(product));
    e.dataTransfer.effectAllowed = 'copy';
    
    // Optional: Create a custom ghost image if browser supports setDragImage
    // For now, we rely on the browser's native ghost which is standard for "pulling from list"
    
    // Visual opacity change on the source element is handled by CSS/browser usually
    const target = e.target as HTMLElement;
    target.style.opacity = '0.5';
  };

  const handleDragEnd = (e: React.DragEvent) => {
    const target = e.target as HTMLElement;
    target.style.opacity = '1';
  };

  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 flex flex-col z-20 shadow-soft">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-xl font-serif italic font-semibold text-gray-900 mb-1">Lumière</h1>
        <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Catalog</p>
      </div>

      {/* Search & Filter */}
      <div className="p-4 space-y-4">
        <div className="relative group">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400 group-focus-within:text-gray-800 transition-colors" />
          <input
            type="text"
            placeholder="Search collection..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black focus:bg-white transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
              !selectedCategory 
                ? 'bg-gray-900 text-white border-gray-900' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredProducts.map((product) => {
          const isSuggested = suggestedIds.includes(product.id);
          return (
            <motion.div
              key={product.id}
              layoutId={`product-${product.id}`}
              draggable
              onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, product)}
              onDragEnd={(e) => handleDragEnd(e as unknown as React.DragEvent)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAddProduct(product)}
              className={`relative group bg-white rounded-xl border p-3 cursor-grab active:cursor-grabbing flex gap-4 items-center transition-all ${
                isSuggested ? 'border-amber-200 ring-1 ring-amber-100 bg-amber-50/30' : 'border-gray-100 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              {isSuggested && (
                <div className="absolute -top-2 -right-2 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm border border-amber-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                  AI Pick
                </div>
              )}
              
              {/* Drag Handle Indicator */}
              <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-20">
                <GripVertical className="w-3 h-3" />
              </div>

              <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 ml-1">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply pointer-events-none" />
              </div>
              <div className="flex-1 min-w-0 pointer-events-none">
                <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">{product.brand}</p>
                <h3 className="text-sm font-medium text-gray-900 truncate">{product.name}</h3>
                <p className="text-sm text-gray-600 mt-1">${product.price.toLocaleString()}</p>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-3 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-sm border border-gray-100 text-gray-400 hover:text-gray-900 hover:bg-gray-50">
                <Grid className="w-4 h-4" />
              </div>
            </motion.div>
          );
        })}
        {filteredProducts.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <Tag className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No items found</p>
          </div>
        )}
      </div>
    </div>
  );
};