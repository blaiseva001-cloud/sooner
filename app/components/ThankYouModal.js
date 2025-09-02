'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const ThankYouModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="relative bg-gradient-to-br from-[#112236]/70 to-[#0d1a2d]/90 rounded-3xl p-8 max-w-md w-full border border-[#298cb5]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#d2e5fa] hover:text-[#298cb5] transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#298cb5] to-[#1e87b0] flex items-center justify-center"
              >
                <Sparkles size={40} className="text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-[#d2e5fa] mb-4">WELCOME TO THE FUTURE</h3>
              
              <div className="bg-[#112236]/50 p-6 rounded-2xl border border-[#298cb5]/20 mb-6">
                <p className="text-[#d2e5fa] text-lg leading-relaxed">
                  Thanks for joining <span className="text-[#298cb5] font-bold">BlaiseVA</span>! 
                  You will be first to know when we launch. Big things are coming - stay excited with us!
                </p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#298cb5] to-[#1e87b0] text-white rounded-full font-medium"
                onClick={onClose}
              >
                CONTINUE EXPLORING
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ThankYouModal;