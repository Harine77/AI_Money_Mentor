import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from '../components/ProgressBar';

const dimensions = [
  {
    id: 'emergency',
    title: 'Emergency Preparedness',
    questions: [
      {
        id: 'q1',
        label: 'How many months of expenses do you have saved in liquid form (savings account/FD)?',
        options: [
          'No savings at all',
          'Less than 1 month',
          '1\u20133 months',
          '4\u20136 months (recommended)',
          'More than 6 months',
        ]
      },
      {
        id: 'q2',
        label: 'What is your monthly expense approximately?',
        options: [
          'Under \u20B915,000',
          '\u20B915,000 \u2013 \u20B940,000',
          '\u20B940,000 \u2013 \u20B91,00,000',
          'Above \u20B91,00,000',
        ]
      }
    ]
  },
  {
    id: 'insurance',
    title: 'Insurance Coverage',
    questions: [
      {
        id: 'q1',
        label: 'Do you have a term life insurance policy?',
        options: [
          'No insurance at all',
          'Only employer-provided cover',
          'Yes, cover less than 10x annual income',
          'Yes, cover 10x or more annual income',
        ]
      },
      {
        id: 'q2',
        label: 'Do you have a personal health insurance policy?',
        options: [
          'No',
          'Only employer-provided',
          'Yes, cover under \u20B95 lakhs',
          'Yes, cover \u20B95 lakhs or more',
        ]
      }
    ]
  },
  {
    id: 'investment',
    title: 'Investment Diversification',
    questions: [
      {
        id: 'q1',
        label: 'Which of these do you currently invest in? (pick closest)',
        options: [
          'Only FD / savings account',
          'Mutual funds or stocks only',
          '2\u20133 asset classes (MF + FD or gold etc.)',
          '4+ asset classes including equity, debt, gold, real estate',
        ]
      },
      {
        id: 'q2',
        label: 'Do you invest regularly via SIP?',
        options: [
          'No investments',
          'Irregular / lump sum only',
          'Yes, SIP under \u20B95,000/month',
          'Yes, SIP \u20B95,000 or more/month',
        ]
      }
    ]
  },
  {
    id: 'debt',
    title: 'Debt Health',
    questions: [
      {
        id: 'q1',
        label: 'What percentage of your monthly income goes toward EMIs?',
        options: [
          'No EMIs',
          'Less than 20%',
          '20\u201340%',
          'More than 40%',
        ]
      },
      {
        id: 'q2',
        label: 'Do you have any high-interest debt (credit card, personal loan above 15%)?',
        options: [
          'Yes, significant amount',
          'Yes, small amount',
          'No such debt',
          'No debt at all',
        ]
      }
    ]
  },
  {
    id: 'tax',
    title: 'Tax Efficiency',
    questions: [
      {
        id: 'q1',
        label: 'Do you actively use 80C deductions (PPF, ELSS, LIC, EPF)?',
        options: [
          "I don't file taxes / don't know",
          'No, not using 80C',
          'Partially (under \u20B91.5L limit)',
          'Yes, fully utilizing \u20B91.5L limit',
        ]
      },
      {
        id: 'q2',
        label: 'Have you compared old vs new tax regime for your income?',
        options: [
          'No idea about this',
          'Heard of it but not compared',
          'Compared but not optimized',
          "Yes, I'm on the optimal regime",
        ]
      }
    ]
  },
  {
    id: 'retirement',
    title: 'Retirement Readiness',
    questions: [
      {
        id: 'q1',
        label: 'Do you have a dedicated retirement corpus plan?',
        options: [
          'Not thought about it',
          'Relying only on EPF/gratuity',
          'Have NPS or PPF for retirement',
          'Have a detailed plan with multiple instruments',
        ]
      },
      {
        id: 'q2',
        label: 'At what age do you want to retire?',
        options: [
          '60\u201365 (standard)',
          '55\u201360 (early)',
          '45\u201355 (FIRE goal)',
          'Not sure',
        ]
      }
    ]
  }
];

const Quiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeDimension = dimensions[currentStep];

  const handleSelect = (qId, optionLabel) => {
    const key = `${activeDimension.id}_${qId}`;
    setAnswers(prev => ({ ...prev, [key]: optionLabel }));
  };

  const isStepComplete = () => {
    const key1 = `${activeDimension.id}_q1`;
    const key2 = `${activeDimension.id}_q2`;
    return answers[key1] && answers[key2];
  };

  const handleNext = () => {
    if (currentStep < dimensions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const formattedAnswers = dimensions.reduce((acc, dim) => {
        const key1 = `${dim.id}_q1`;
        const key2 = `${dim.id}_q2`;
        acc[dim.id] = `Q1: ${dim.questions[0].label} -> A: ${answers[key1]}\nQ2: ${dim.questions[1].label} -> A: ${answers[key2]}`;
        return acc;
      }, {});

      navigate('/results', { state: { answers: formattedAnswers } });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden animate-gradient-bg">
      <div className="w-full max-w-3xl glass rounded-3xl shadow-xl p-8 md:p-10 border border-white">
        <ProgressBar currentStep={currentStep} totalSteps={dimensions.length} />
        
        <div className="mt-8 mb-8 text-center">
          <h2 className="text-sm font-bold text-[#00B27A] uppercase tracking-widest mb-2">
            Step {currentStep + 1} of 6
          </h2>
          <h3 className="text-4xl font-black text-gray-900 leading-snug tracking-tight">
            {activeDimension.title}
          </h3>
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -60, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="space-y-10"
            >
              {activeDimension.questions.map((q) => {
                const answerKey = `${activeDimension.id}_${q.id}`;
                const selectedVal = answers[answerKey];

                return (
                  <div key={q.id}>
                    <h4 className="text-xl font-bold text-gray-800 mb-5 leading-relaxed">{q.label}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {q.options.map((option, idx) => {
                        const isSelected = selectedVal === option;
                        return (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            key={idx}
                            onClick={() => handleSelect(q.id, option)}
                            className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                              isSelected 
                                ? 'border-[#00B27A] bg-[#00B27A]/10 shadow-[0_4px_14px_rgb(0,178,122,0.15)]' 
                                : 'border-gray-200 bg-white hover:border-[#00B27A] hover:bg-gray-50 shadow-sm'
                            }`}
                          >
                            <span className={`block font-semibold text-lg ${isSelected ? 'text-[#00B27A]' : 'text-gray-700'}`}>
                              {option}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-between items-center border-t border-gray-200 pt-8">
          <button
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0 || isSubmitting}
            className={`px-6 py-3 font-semibold text-gray-500 hover:text-gray-900 transition ${currentStep === 0 ? 'invisible' : ''}`}
          >
            ← Previous
          </button>
          
          <motion.button
            whileHover={(!isStepComplete() || isSubmitting) ? {} : { scale: 1.05 }}
            whileTap={(!isStepComplete() || isSubmitting) ? {} : { scale: 0.95 }}
            disabled={!isStepComplete() || isSubmitting}
            onClick={handleNext}
            className={`px-10 py-4 rounded-full font-black text-white shadow-lg min-h-[44px] transition-colors ${
              !isStepComplete() || isSubmitting
                ? 'bg-gray-300 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-[#00B27A] to-teal-500 hover:shadow-[0_8px_30px_rgb(0,178,122,0.3)]'
            }`}
          >
            {isSubmitting ? 'Analyzing...' : currentStep === dimensions.length - 1 ? 'Calculate Score' : 'Next Step →'}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
