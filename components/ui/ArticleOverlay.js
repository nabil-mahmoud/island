'use client';

import { useStore } from '@/store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { marked } from 'marked';

export default function ArticleOverlay() {
  const selectedArticle = useStore((state) => state.selectedArticle);
  const setSelectedArticle = useStore((state) => state.setSelectedArticle);
  const [content, setContent] = useState('');

  useEffect(() => {
    let active = true;
    if (selectedArticle) {
      // Clear previous content asynchronously to avoid sync setState in effect
      Promise.resolve().then(() => {
        if (active) setContent('');
      });
      
      fetch(`/articles/${selectedArticle.contentFile}`)
        .then((res) => res.text())
        .then((text) => {
          if (active) setContent(marked.parse(text));
        })
        .catch((err) => console.error(err));
    }
    
    return () => {
      active = false;
    };
  }, [selectedArticle]);

  return (
    <AnimatePresence>
      {selectedArticle && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 pointer-events-none"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" onClick={() => setSelectedArticle(null)} />
          
          <motion.div 
            className="relative bg-slate-900/40 backdrop-blur-xl text-slate-100 rounded-2xl w-full max-w-4xl max-h-full overflow-y-auto pointer-events-auto border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
            layoutId={`island-${selectedArticle.slug}`}
          >
            <div className="sticky top-0 right-0 p-4 flex justify-end bg-gradient-to-b from-slate-900/50 to-transparent border-b border-white/5">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-2 rounded-full bg-black/20 hover:bg-black/40 border border-white/10 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 md:p-12 prose prose-invert prose-lg max-w-none">
              <span className="text-emerald-400 font-semibold tracking-wider uppercase text-sm mb-2 block">
                {selectedArticle.category}
              </span>
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
