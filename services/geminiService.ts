import { GoogleGenAI } from "@google/genai";
import { Loan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLoanRiskReport = async (loan: Loan): Promise<string> => {
  try {
    const prompt = `
      You are a senior financial risk analyst. Analyze the following loan request and provide a brief, professional risk assessment report (max 150 words).
      
      Loan Details:
      - Applicant: ${loan.applicantName}
      - Amount: $${loan.amount}
      - Term: ${loan.termMonths} months
      - Purpose: ${loan.reason}
      - Interest Rate: ${loan.interestRate}%

      Please cover:
      1. Potential risk factors based on the purpose and amount.
      2. A recommendation for the loan officer (Approve/Reject/Investigate).
      3. A generic financial tip for the applicant.
      
      Format the output as a clean markdown string without the code block syntax.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to generate report at this time.";
  } catch (error) {
    console.error("Error generating AI report:", error);
    return "Error: Could not connect to AI service for risk analysis.";
  }
};

export const generatePortfolioSummary = async (loans: Loan[]): Promise<string> => {
    try {
        const approvedLoans = loans.filter(l => l.status === 'APPROVED' || l.status === 'PAID');
        const pendingLoans = loans.filter(l => l.status === 'PENDING');
        
        const prompt = `
          Analyze this loan portfolio summary:
          - Total Active/Paid Loans: ${approvedLoans.length}
          - Total Pending Requests: ${pendingLoans.length}
          - Total Volume Requested (Pending): $${pendingLoans.reduce((acc, curr) => acc + curr.amount, 0)}
          
          Provide a 2-sentence executive summary on the lending activity health.
        `;
    
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });
    
        return response.text || "No summary available.";
      } catch (error) {
        return "System Note: AI summarization unavailable.";
      }
}
