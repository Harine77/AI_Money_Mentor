import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, Clock, Umbrella, CreditCard, Receipt, Sunset } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center animate-gradient-bg p-6 text-center font-sans overflow-hidden">
      <motion.div 
        className="max-w-4xl mt-12 mb-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-700 font-bold text-sm tracking-wide mb-6 shadow-sm border border-red-200">
          <span className="animate-pulse inline-block w-2 h-2 bg-red-600 rounded-full mr-2"></span>
          URGENT: SECURE YOUR FINANCIAL FUTURE
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black text-[#1A1A1A] tracking-tight mb-8 leading-tight">
          Discover Your True <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B27A] to-teal-400">Money Health Score</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto font-medium">
          A powerful AI-driven assessment tailored for the Indian investor. Stop guessing and start optimizing your wealth across 6 critical dimensions.
        </motion.p>

        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto text-left">
          <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass p-6 rounded-2xl shadow-lg flex items-start space-x-4">
            <div className="bg-red-50 p-3 rounded-full text-red-500 shadow-inner">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg sm:text-base">95% of Indians</p>
              <p className="text-gray-600 text-sm font-medium">Have absolutely no financial plan in place.</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass p-6 rounded-2xl shadow-lg flex items-start space-x-4">
            <div className="bg-orange-50 p-3 rounded-full text-orange-500 shadow-inner">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg sm:text-base">₹25,000+/year</p>
              <p className="text-gray-600 text-sm font-medium">The average cost of a human financial advisor.</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass p-6 rounded-2xl shadow-lg flex items-start space-x-4">
            <div className="bg-[#E6F7F1] p-3 rounded-full text-[#00B27A] shadow-inner">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg sm:text-base">Free & Instant</p>
              <p className="text-gray-600 text-sm font-medium">Get your personalized score in under 5 minutes.</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={containerVariants} className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mx-auto w-full">
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(0, 178, 122, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/quiz')}
            className="bg-gradient-to-r from-[#00B27A] to-teal-500 text-white font-black py-4 px-8 md:px-12 rounded-full shadow-[0_8px_30px_rgb(0,178,122,0.3)] text-xl flex items-center justify-center min-h-[56px] transition-all w-full sm:w-auto"
          >
            Check My Score
          </motion.button>
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(255, 255, 255, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/tax-wizard')}
            className="glass bg-white/60 backdrop-blur-md text-gray-900 border-2 border-white font-black py-4 px-8 md:px-12 rounded-full shadow-[0_8px_20px_rgb(0,0,0,0.05)] text-xl flex items-center justify-center min-h-[56px] transition-all hover:bg-white w-full sm:w-auto"
          >
            Launch Tax Wizard
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div 
        className="max-w-5xl mx-auto mt-4 mb-20 px-4 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-black text-gray-900 mb-10 opacity-90 tracking-tight">What We Analyze</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 1, icon: ShieldAlert, title: 'Emergency Fund', desc: 'Are you 6 months crisis-proof?' },
            { id: 2, icon: Umbrella, title: 'Insurance', desc: 'Is your family protected?' },
            { id: 3, icon: TrendingUp, title: 'Investments', desc: 'Is your money growing?' },
            { id: 4, icon: CreditCard, title: 'Debt Health', desc: 'Is debt dragging you down?' },
            { id: 5, icon: Receipt, title: 'Tax Efficiency', desc: 'Are you leaving money on the table?' },
            { id: 6, icon: Sunset, title: 'Retirement', desc: 'When can you stop working?' }
          ].map((item) => (
            <motion.div 
              key={item.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass p-8 rounded-3xl shadow-lg flex flex-col items-center text-center transition-all cursor-default"
            >
              <div className="bg-white p-4 rounded-full mb-5 shadow-sm border border-gray-100">
                <item.icon className="w-8 h-8 text-[#00B27A]" />
              </div>
              <h3 className="font-black text-xl mb-2 text-gray-900 tracking-tight">{item.title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;
