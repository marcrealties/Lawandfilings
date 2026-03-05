import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [itrStatus, setItrStatus] = useState({
    status: 'Pending',
    year: '2023-24',
    fee: '₹999',
    form16Uploaded: false
  });

  const [challans, setChallans] = useState([
    { id: 'CH12345', amount: 500, date: '2023-10-12', vehicle: 'DL1CAB1234' },
    { id: 'CH67890', amount: 1000, date: '2023-11-05', vehicle: 'DL1CAB1234' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-6 sm:p-10">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-2">My Legal & Tax Dashboard</h1>
        <p className="text-gray-600">Overview of your compliance, ITR filings, and pending challans.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* ITR Filing Card */}
        <section className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">ITR Filing ({itrStatus.year})</h2>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 font-medium">Status</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${itrStatus.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
              {itrStatus.status}
            </span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 font-medium">Fixed Fee</span>
            <span className="text-gray-800 font-bold">{itrStatus.fee}</span>
          </div>
          <div className="mb-6">
            <span className="text-gray-600 font-medium block mb-2">Form 16</span>
            {itrStatus.form16Uploaded ? (
              <span className="text-green-600 flex items-center"><svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Uploaded & Parsed</span>
            ) : (
              <span className="text-red-500 flex items-center"><svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg> Not Uploaded</span>
            )}
          </div>
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded transition duration-200">
            {itrStatus.form16Uploaded ? 'Proceed to Pay ₹999' : 'Upload Form 16 (PDF)'}
          </button>
        </section>

        {/* Pending Challans Card */}
        <section className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4 border-b pb-2">
            <h2 className="text-xl font-bold text-gray-800">Pending Traffic Challans</h2>
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">{challans.length} Pending</span>
          </div>
          
          {challans.length > 0 ? (
            <div className="space-y-4 mb-6">
              {challans.map(challan => (
                <div key={challan.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">{challan.id}</p>
                    <p className="text-sm text-gray-500">{challan.vehicle} | {challan.date}</p>
                  </div>
                  <span className="font-extrabold text-red-600">₹{challan.amount}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic mb-6">No pending challans found.</p>
          )}

          {/* Lok Adalat Assistant */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100 mb-4">
            <h3 className="font-bold text-blue-800 mb-1 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Lok Adalat Assistant
            </h3>
            <p className="text-sm text-blue-700 mb-2">Next Digital Lok Adalat is on 15th next month. Apply for reductions on pending challans.</p>
            <button className="text-sm bg-white text-blue-700 font-semibold py-1 px-3 rounded border border-blue-300 hover:bg-blue-100 transition duration-200">
              Notify Me & Guide
            </button>
          </div>

          <div className="flex space-x-2">
            <button className="flex-1 bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 px-4 rounded transition duration-200">
              Pay Now
            </button>
            <button className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded transition duration-200">
              Fetch New
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;
