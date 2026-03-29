import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="w-full glass-dark text-white py-4 px-4 sm:px-6 md:px-8 fixed top-0 z-50 shadow-lg"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')} 
            className="font-black text-2xl tracking-tight cursor-pointer flex items-center transition-opacity"
          >
            <span className="mr-2 text-3xl">💰</span> MoneyScore
          </motion.div>
          <div className="hidden md:flex space-x-2">
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')} 
              className="px-4 py-2 rounded-lg font-bold transition-all text-sm"
            >
              Health Quiz
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/fire')} 
              className="px-4 py-2 rounded-lg font-bold transition-all text-sm"
            >
              FIRE Planner
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/tax-wizard')} 
              className="px-4 py-2 rounded-lg font-bold transition-all text-sm bg-white/10"
            >
              Tax Wizard
            </motion.button>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs sm:text-sm font-semibold tracking-wide bg-black/20 px-4 py-1.5 rounded-full border border-white/20 shadow-inner"
        >
          ET AI Hackathon
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
