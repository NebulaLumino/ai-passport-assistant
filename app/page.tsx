'use client';
import { useState } from 'react';

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
  'France', 'Japan', 'South Korea', 'India', 'Brazil', 'Mexico',
  'Spain', 'Italy', 'Netherlands', 'Singapore', 'New Zealand', 'Other'
];

export default function PassportAssistant() {
  const [passportCountry, setPassportCountry] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('');
  const [passportType, setPassportType] = useState('standard');
  const [processingTime, setProcessingTime] = useState('regular');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!passportCountry || !destinationCountry) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert passport and travel document consultant. Generate a comprehensive passport application assistant report for a traveler.

**Passport Country:** ${passportCountry}
**Destination Country:** ${destinationCountry}
**Passport Type:** ${passportType}
**Processing Preference:** ${processingTime}

Provide a detailed report in markdown format with the following sections:

## 📋 Passport Application Checklist
List all required documents for a ${passportType} passport application from ${passportCountry} citizens traveling to ${destinationCountry}, including:
- Valid identification documents
- Passport photos specifications
- Application forms required
- Supporting documents
- Notarization/attestation requirements

## 🕐 Processing Timeline
Expected processing times for ${processingTime} processing, including:
- Application submission methods
- Typical wait times
- Expedited options if available
- Peak season considerations

## 💰 Fee Breakdown
Estimated costs in USD:
- Government fees
- Photo fees
- Shipping/handling
- Expedited service fees (if applicable)
- Notary/authentication fees

## ⚠️ Common Mistakes to Avoid
Top 5 errors that cause passport application rejections or delays

## ✈️ Entry Requirements for ${destinationCountry}
Visa requirements, validity requirements, and any special entry documents needed beyond passport

## 🌐 Renewing vs. New Passport
Key differences and what ${passportCountry} citizens should know about passport validity for ${destinationCountry} travel

Format with clear markdown headers, bullet points, and emoji. Be specific and actionable.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch (e) {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🛂</div>
          <h1 className="text-3xl font-bold text-indigo-400 mb-2">AI Passport Assistant</h1>
          <p className="text-gray-400">Get a personalized passport application checklist and travel document guide</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-indigo-300">📝 Your Information</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Passport Issuing Country</label>
              <select value={passportCountry} onChange={e => setPassportCountry(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select country...</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Destination Country</label>
              <select value={destinationCountry} onChange={e => setDestinationCountry(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select country...</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Passport Type</label>
              <select value={passportType} onChange={e => setPassportType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="standard">Standard Adult Passport</option>
                <option value="child">Child Passport (under 16)</option>
                <option value="renewal">Passport Renewal</option>
                <option value="second">Second Passport / Tourer</option>
                <option value="official">Official / Diplomatic</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Processing Preference</label>
              <select value={processingTime} onChange={e => setProcessingTime(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="regular">Regular (4-8 weeks)</option>
                <option value="expedited">Expedited (2-3 weeks)</option>
                <option value="emergency">Emergency (24-72 hours)</option>
              </select>
            </div>

            <button onClick={generate} disabled={loading || !passportCountry || !destinationCountry}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🔍 Generate Passport Guide'}
            </button>
          </div>

          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">📄 Generated Guide</h2>
            {loading && (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <div className="text-center">
                  <div className="animate-spin text-3xl mb-3">⚙️</div>
                  <p>Generating your passport guide...</p>
                </div>
              </div>
            )}
            {!loading && !output && (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Your passport guide will appear here</p>
              </div>
            )}
            {output && (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {output}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
