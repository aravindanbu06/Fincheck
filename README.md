# Fincheck - The Ultimate Fintech Suite

Fincheck is a modern, responsive multi-tool financial web application built to help users make smart financial decisions easily. It provides users with intuitive calculators and simulators designed to evaluate loan eligibility, simulate EMI payments, compare loan offers, and predict credit scores based on financial habits.

## 🚀 Tech Stack
This project was developed strictly with modern frontend technologies and architectures tailored for speed, developer experience, and a beautiful UI:

- **Framework**: React 18+ (Bootstrapped with Vite)
- **Routing**: React Router (`react-router-dom`) for seamless SPA navigation.
- **Styling**: Tailwind CSS v4 configured with custom variables (Primary, Secondary, Accent colors) and responsive utility classes.
- **UI Design System**:
  - **Glassmorphism**: Core UI uses `.glass` utility styles leveraging `backdrop-blur`, custom semi-transparent backgrounds (`bg-white/10`), and soft borders to create a premium, deep "fintech" feeling.
  - **Dark Mode Aesthetic**: A vibrant dark-indigo/violet gradient background.
- **Icons**: Lucide React for consistent, lightweight, and scalable SVG icons.
- **State & Data Management**: Core logic executed natively via specialized custom React Hooks (`useEligibility`, `useEMICalculator`, `useCompare`, `useCreditScore`). Values and states are persisted seamlessly through browser `localStorage`.
- **Animations/Transitions**: Tailored CSS fade-ins and slide animations applied to the layout using Tailwind utility classes (`animate-in`, `fade-in`, `slide-in-from-bottom-4`).

---

## 🛠 Project Architecture Overview
- **`src/layout/`**: Houses global wrapper components (`MainLayout`, `Navbar`, and `ToolLayout`) ensuring a consistent header and routing container for the pages.
- **`src/components/`**: Reusable generic UI components like `InputField`, `ResultCard`, `StatusBadge`, `EmptyState`, and `GlassCard`. 
- **`src/hooks/`**: Specialized single-responsibility hooks that contain all logical calculations and data persistence for the individual tools.
- **`src/pages/`**: The main route views (`Home.jsx`, `Eligibility.jsx`, `EMI.jsx`, `Compare.jsx`, `CreditScore.jsx`) utilizing the hooks and components.

---

## 🧮 Tool Logic & Implementation Details

The suite consists of four primary financial tools. Each runs its logic completely locally on the client utilizing optimized hook logic.

### 1. Loan Eligibility Checker
**Objective**: Determines if a user qualifies for a given loan amount based on their existing income constraints and calculates maximum affordable terms.
- **Key Inputs**: Monthly Salary, Existing Monthly EMIs, Requested Loan Amount, Interest Rate, Tenure.
- **Logic**:
  - Calculates the maximum permissible EMI (typically modeled as ~50% of the monthly salary minus existing obligations).
  - Uses standard amortization formulas to calculate the estimated monthly EMI for the *requested* loan amount based on the provided rate and tenure.
  - **Eligibility Check**: If the required monthly EMI for the requested loan is less than or equal to the "Max Affordable EMI," the loan is approved.
  - Formats results into Total Interest and Total Repayment.

### 2. EMI Calculator
**Objective**: Calculates standard loan amortization values.
- **Key Inputs**: Loan Amount, Interest Rate, Tenure (in years).
- **Logic**:
  - Converts annual interest rate to a monthly rate (`rate / 12 / 100`).
  - Converts tenure from years to total months (`years * 12`).
  - Applies the standard compounding EMI formula: 
    * `EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`
    *(where P = Principal, r = monthly rate, n = number of months).*
  - Calculates "Total Payment" (`EMI * n`) and deducts the Principal to find "Total Interest".

### 3. Loan Comparison
**Objective**: Allows users to input two distinct loan scenarios to perform a side-by-side cost analysis and automatically identify the most cost-effective option.
- **Key Inputs**: Requires Amount, Interest Rate, and Tenure for both "Loan A" and "Loan B".
- **Logic**:
  - Computes the EMI, Total Interest, and Total Payment independently for both scenarios using the standard amortization algorithms detailed in the EMI Calculator.
  - Evaluates both "Total Payment" variables against each other.
  - Generates savings data by subtracting the lower Total Payment from the higher one.
  - Declares the 'Cheaper Loan' via conditional highlighting for the user.

### 4. Credit Score Simulator
**Objective**: Provides a heuristic-based simulated credit score based on standard user habits, emulating basic credit agency weighting models.
- **Key Inputs**: Monthly Income, Total Monthly EMIs, Credit Card Utilization (%), Payment History (Dropdown), Active Loans (Dropdown).
- **Logic**:
  - **Base Score**: Starts at an arbitrary base value (e.g., 300).
  - **Debt-To-Income (DTI)**: Compares EMIs to Income. High DTI penalizes the score heavily (lower DTI adds points).
  - **Utilization**: Ideal credit utilization is under 30%. Ranges above 40%, 60%, and 80% dynamically subtract points from the score.
  - **Payment History**: Uses a heavily weighted scale—"Excellent" grants max points, while "Poor" aggressively subtracts points, mirroring real-world credit impact.
  - **Credit Mix/History lengths**: Adjusts slight point variations based on whether a user has single vs. multiple active lines of credit.
  - Maps final calculated numerical score (300-850) into categorical bands (e.g. Excellent: 750+, Good: 680-749, Fair: 600-679, Poor: <600) and supplies corresponding context-sensitive "Improvement Tips" based on the exact pain points triggered during the simulation (like "Reduce your credit utilization below 30%").
