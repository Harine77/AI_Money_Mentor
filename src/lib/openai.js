import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // For hackathon purposes only.
});

export const analyzeFinanceHealth = async (answers) => {
  const formattedAnswers = Object.entries(answers)
    .map(([dim, text]) => `[${dim.toUpperCase()}]\n${text}`)
    .join('\n\n');

  const prompt = `
You are an expert Indian personal finance advisor. Based on the user's answers below, 
score them from 0 to 100 on each of 6 financial health dimensions.
Be strict and realistic - most Indians score between 20-60.

User Answers:
${formattedAnswers}

Return ONLY a valid JSON object in this exact format, no explanation outside JSON:
{
  "scores": {
    "emergency": <0-100>,
    "insurance": <0-100>,
    "investment": <0-100>,
    "debt": <0-100>,
    "tax": <0-100>,
    "retirement": <0-100>
  },
  "overall": <average of all 6>,
  "grade": <"A" if >80, "B" if 60-80, "C" if 40-60, "D" if below 40>,
  "recommendations": {
    "emergency": "<1 specific actionable tip for Indian context>",
    "insurance": "<1 specific actionable tip>",
    "investment": "<1 specific actionable tip mentioning SIP/ELSS/NPS>",
    "debt": "<1 specific actionable tip>",
    "tax": "<1 specific actionable tip mentioning 80C/NPS/HRA>",
    "retirement": "<1 specific actionable tip mentioning NPS/PPF/FIRE>"
  },
  "summary": "<2 sentence overall financial health summary for this person>"
}`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o-mini",
      response_format: { type: "json_object" }
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
};

export const generateFirePlan = async (fireData) => {
  const prompt = `
You are an elite Indian FIRE (Financial Independence, Retire Early) advisor.
Analyze the following user data to create a definitive month-by-month and year-by-year financial roadmap to achieve early retirement.

User Data:
Current Age: ${fireData.currentAge}
Target Retirement Age: ${fireData.retirementAge}
Monthly Income: ₹${fireData.monthlyIncome}
Monthly Expenses: ₹${fireData.monthlyExpenses}
Existing Investments: ₹${fireData.existingInvestments}
Life Goals: ${fireData.lifeGoals}

Based on Indian inflation (~6%) and conservative market returns (~10-12%), calculate the roadmap.
Return ONLY a valid JSON object in this exact format:
{
  "fireCorpusNeeded": "₹X Cr",
  "monthlySipRequired": "₹X",
  "emergencyFundTarget": "₹X",
  "assetAllocation": {
    "equity": "X%",
    "debt": "X%",
    "gold": "X%"
  },
  "insuranceGaps": "<1-2 sentences on Term + Health cover needed>",
  "taxSavingMoves": "<Specific Indian tax saving advice>",
  "timelineRoadmap": [
    {
       "phase": "Immediate (Months 1-6)",
       "action": "Build defense and lock baseline SIPs",
       "details": "<Specific steps>"
    },
    {
       "phase": "Building Corpus (Years 1-X)",
       "action": "Accelerated wealth building",
       "details": "<Specific steps>"
    },
    {
       "phase": "Pre-Retirement",
       "action": "Asset shifting strategy",
       "details": "<Specific steps>"
    }
  ],
  "summary": "<2-3 sentence overview of their feasibility>"
}
`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o-mini",
      response_format: { type: "json_object" }
    });
    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
};

export const calculateTax = async (taxData) => {
  const prompt = `
You are an expert Indian tax advisor for FY 2025-26.
Given the user's salary details below, calculate:
1. Tax payable under OLD regime with all applicable deductions
2. Tax payable under NEW regime (no deductions)
3. Which regime saves more money and by how much
4. List of deductions the user is NOT fully utilizing with exact amounts they can save
5. Top 3 tax-saving investment recommendations ranked by liquidity and risk

User Data: ${JSON.stringify(taxData, null, 2)}

Return ONLY valid JSON:
{
  "old_regime": {
    "gross_income": <number>,
    "total_deductions": <number>,
    "taxable_income": <number>,
    "tax_payable": <number>,
    "deductions_breakdown": {
      "standard_deduction": 50000,
      "section_80C": <number>,
      "section_80D": <number>,
      "hra_exemption": <number>,
      "section_80CCD": <number>,
      "home_loan_interest": <number>
    }
  },
  "new_regime": {
    "gross_income": <number>,
    "taxable_income": <number>,
    "tax_payable": <number>,
    "standard_deduction": 75000
  },
  "better_regime": "<'old' or 'new'>",
  "savings": <tax saved by choosing better regime (number)>,
  "missed_deductions": [
    {
      "section": "<e.g. 80C>",
      "current_usage": <number>,
      "max_allowed": <number>,
      "potential_saving": <number>,
      "action": "<specific action to take>"
    }
  ],
  "recommendations": [
    {
      "instrument": "<e.g. ELSS Mutual Fund>",
      "reason": "<why it suits them>",
      "max_benefit": <annual tax saving (number)>,
      "liquidity": "<High/Medium/Low>",
      "risk": "<Low/Medium/High>"
    }
  ],
  "summary": "<2 sentence plain English verdict>"
}`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o-mini",
      response_format: { type: "json_object" }
    });
    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
};
