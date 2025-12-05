import React from 'react';
import { ChatMessage } from '../types';
import EmiResult from './EmiResult';
import DocumentList from './DocumentList';

interface BubbleProps {
  message: ChatMessage;
}

const Bubble: React.FC<BubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  if (isUser) {
    return (
      <div className="flex justify-end mb-4 animate-fade-in-up">
        <div className="bg-blue-600 text-white rounded-l-2xl rounded-tr-2xl rounded-br-sm px-4 py-3 max-w-[85%] shadow-md">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  const { data } = message;

  return (
    <div className="flex justify-start mb-4 animate-fade-in-up">
      <div className="bg-white border border-slate-100 rounded-r-2xl rounded-tl-2xl rounded-bl-sm px-4 py-4 max-w-[90%] md:max-w-[75%] shadow-sm">
        {/* Assistant text message */}
        <div className="text-slate-800 leading-relaxed whitespace-pre-wrap">
          {data?.assistant_message}
        </div>

        {/* Dynamic Content based on Action */}
        {data?.action === 'calculate_emi' && data.calculation && (
          <EmiResult data={data.calculation} />
        )}
        
        {data?.action === 'provide_eligibility' && data.calculation && (
          <div className="mt-2">
             <div className="bg-green-50 text-green-800 p-3 rounded border border-green-200 mb-2">
                <span className="font-semibold">Eligible Amount: </span>
                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(data.calculation.max_affordable_loan_amount || 0)}
             </div>
             {/* Reuse EMI Result if details present */}
             {(data.calculation.monthly_emi > 0) && <EmiResult data={data.calculation} />}
          </div>
        )}

        {data?.action === 'request_documents' && data.documents && (
          <DocumentList documents={data.documents} />
        )}

        {/* Suggestions/Chips for missing info */}
        {data?.action === 'ask_info' && data.suggested_fields && data.suggested_fields.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {data.suggested_fields.map((field) => (
              <span key={field} className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full border border-slate-200">
                Missing: {field.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bubble;
