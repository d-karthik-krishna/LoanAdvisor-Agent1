import React from 'react';

interface DocumentListProps {
  documents: string[];
}

const DocumentList: React.FC<DocumentListProps> = ({ documents }) => {
  return (
    <div className="mt-3 bg-blue-50 p-4 rounded-lg border border-blue-100">
      <h4 className="text-blue-800 font-semibold mb-2 flex items-center">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Required Documents
      </h4>
      <ul className="space-y-2">
        {documents.map((doc, idx) => (
          <li key={idx} className="flex items-start text-sm text-blue-900">
            <span className="inline-block w-4 h-4 mr-2 mt-0.5 text-blue-500">
                <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            </span>
            {doc}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentList;
