export interface CalculationResult {
  loan_amount_requested: number;
  loan_term_months: number;
  annual_interest_rate_percent: number;
  monthly_emi: number;
  max_affordable_loan_amount?: number;
}

export interface DbOps {
  insert?: Record<string, any>;
  query?: Record<string, any>;
}

export interface LoanAgentResponse {
  language: string; // 'en' | 'hi' | 'kn' | 'te' | 'ta'
  action: 'info' | 'ask_info' | 'calculate_emi' | 'provide_eligibility' | 'request_documents' | 'confirm' | 'error';
  assistant_message: string;
  suggested_fields?: string[];
  calculation?: CalculationResult;
  documents?: string[];
  db_ops?: DbOps;
  confidence: number;
  metadata?: Record<string, any>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string; // For user messages
  data?: LoanAgentResponse; // For assistant messages
  timestamp: number;
}