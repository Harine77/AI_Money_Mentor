# 💰 AI Money Mentor

A financial advisory app built for Indian investors. Get a clear picture of your financial health, plan your path to early retirement, and figure out which tax regime actually saves you more money.

---

## What it does

### 🏥 Money Health Score Quiz
12 questions across 6 dimensions — emergency fund, insurance, investments, debt, tax efficiency, and retirement readiness. Each dimension is scored 0–100, rolled into an overall grade (A/B/C/D). AI then breaks down exactly where you're strong, where you're exposed, and what to fix first. Not generic advice — specific to your numbers.

### 🎯 FIRE Planner
You tell it your current age, target retirement age, income, expenses, and existing investments. It tells you the exact corpus you need, how much to SIP every month to get there, how to split your portfolio across equity/debt/gold, and a phase-wise timeline from now until retirement. Also flags insurance gaps and tax moves you should be making along the way.

### 💵 Tax Wizard
Feed in your full salary structure — basic, HRA, rent paid, EPF, PPF, ELSS, NPS, home loan interest, medical premiums. It calculates your tax liability under both Old and New regimes, shows you the breakdown side by side, and tells you which one saves more and by exactly how much. No guesswork.

---

## Use Cases

| Use Case | Who | What They Get |
|----------|-----|----------------|
| Financial Health Check | All Users | Comprehensive assessment + AI recommendations |
| Tax Planning | Salaried Professionals | Optimized regime selection + deduction strategies |
| Retirement Planning | Career-focused Individuals | Detailed FIRE roadmap + corpus requirements |
| Investment Strategy | Investors | Portfolio diversification insights + rebalancing tips |
| Insurance Gap Analysis | Families | Coverage recommendations based on life stage |

---

## Tech Stack

- **React + Vite** — frontend
- **Tailwind CSS + Framer Motion** — styling and animations
- **Recharts** — radar charts and visualizations
- **OpenRouter.ai (GPT-4o Mini)** — AI analysis

---

## Setup

```bash
git clone https://github.com/Harine77/AI_Money_Mentor.git
cd AI_Money_Mentor
npm install
```

Create a `.env.local` file:
```env
VITE_OPENAI_API_KEY=your_openrouter_api_key
VITE_API_URL=https://openrouter.ai/api/v1
```

```bash
npm run dev       # development
npm run build     # production build
```


---

## Project Structure

```
src/
├── components/       # Navbar, ProgressBar
├── pages/            # Landing, Quiz, Results, FirePlanner, FireResults, TaxWizard, TaxResults
├── lib/
│   └── openai.js     # analyzeFinanceHealth(), generateFirePlan(), calculateTax()
└── App.jsx           # Routes
```

---

## Known Limitations

- Tax calculations are India-specific
- Results are estimates based on standard assumptions (6% inflation, 12% equity returns)
- Depends on OpenRouter rate limits

---

This project was developed for the **Economic Times AI Hackathon** with a focus on leveraging AI to solve real financial problems for Indian investors.
