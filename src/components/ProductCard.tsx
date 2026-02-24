import React from 'react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="blister-card group">
      <div className="blister-inner relative">
        {/* Blister Pack Header */}
        <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-center relative">
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
        </div>
        
        {/* Car Image Area */}
        <div className="flex-1 bg-gray-100 relative overflow-hidden flex items-center justify-center p-4">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-auto object-contain drop-shadow-2xl transform group-hover:rotate-2 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          
          {/* Packaging Details (Simulated) */}
          <div className="absolute top-2 left-2 text-[8px] font-bold text-red-600 uppercase">
            {product.category}
          </div>
          <div className="absolute top-2 right-2 text-[8px] font-bold text-blue-800">
            25/250
          </div>
        </div>

        {/* Bottom Logo Area */}
        <div className="h-10 bg-white flex items-center justify-between px-3">
          <div className="text-[10px] font-black text-blue-900 italic uppercase tracking-tighter">
            Velocity Vault
          </div>
          <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-[8px] font-bold text-white">
            MATTEL
          </div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="font-display text-lg leading-tight">{product.name}</h3>
        <p className="font-display text-[#FFD700] text-xl">${product.price.toFixed(2)}</p>
        <button 
          onClick={() => onAddToCart(product)}
          className="hot-wheels-btn w-full flex items-center justify-center gap-2"
        >
          <ShoppingCart size={14} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};
