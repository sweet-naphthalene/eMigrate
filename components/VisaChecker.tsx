import React, { useState } from 'react';
import { Search, FileText, Clock, CheckCircle, AlertCircle, X } from 'lucide-react';
import { NATIONALITIES, STUDENT_COUNTRIES, VISIT_COUNTRIES } from '../constants';
import { VisaRequirementResult } from '../types';

const VisaChecker: React.FC = () => {
  const [nationality, setNationality] = useState('');
  const [destination, setDestination] = useState('');
  const [visaType, setVisaType] = useState<'Student' | 'Visit'>('Visit');
  const [result, setResult] = useState<VisaRequirementResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Combine countries for the dropdown
  const allDestinations = [
    ...STUDENT_COUNTRIES.map(c => c.name),
    ...VISIT_COUNTRIES.map(c => c.name)
  ].filter((v, i, a) => a.indexOf(v) === i); // unique

  const handleCheck = () => {
    if (!nationality || !destination) return;

    setLoading(true);
    setResult(null);

    // Simulate API delay
    setTimeout(() => {
      let data: VisaRequirementResult = {
        documents: [],
        eligibility: [],
        processingTime: '',
        notes: ''
      };

      if (nationality === destination) {
         data = {
           documents: ['National ID / Driver License'],
           eligibility: ['Citizen Rights'],
           processingTime: 'N/A',
           notes: 'You do not need a visa for your own country.'
         };
      } else if (visaType === 'Student') {
        data = {
          documents: [
            'Valid Passport (6+ months validity)',
            'University Acceptance Letter (CAS/I-20/COE)',
            'Proof of Funds / Bank Statement',
            'Academic Transcripts & Certificates',
            'English Proficiency Test (IELTS/TOEFL)',
            'Medical Examination Report',
            'Visa Application Form'
          ],
          eligibility: [
             'Must have a confirmed offer from a recognized institution.',
             'Must prove sufficient financial resources for tuition and living.',
             'Must meet health and character requirements.'
          ],
          processingTime: '4 - 8 Weeks',
          notes: 'Interviews may be required for USA and UK student visas.'
        };
      } else {
        // Visit Visa Logic
        data = {
          documents: [
            'Valid Passport (6+ months validity)',
            'Recent Passport-sized Photographs',
            'Confirmed Hotel Booking / Accommodation Proof',
            'Round-trip Flight Itinerary',
            'Bank Statement (Last 3-6 months)',
            'Travel Insurance (Mandatory for Schengen)',
            'Employment Letter / NOC'
          ],
          eligibility: [
            'Must demonstrate strong ties to home country.',
            'Must have clear travel purpose (Tourism/Business).',
            'Must have sufficient funds for the duration of stay.'
          ],
          processingTime: '15 - 20 Working Days',
          notes: 'Schengen visas require biometric data submission.'
        };
      }

      // Add some specific nuances based on destination string matching
      if (destination.includes('Schengen')) {
        data.documents.push('Schengen Visa Application Form');
      }
      if (destination.includes('USA')) {
        data.documents.push('DS-160 Confirmation Page');
      }

      setResult(data);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-navy-900 p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <Search className="text-sky-500" size={24} />
          <h3 className="text-2xl font-serif font-bold">Visa Requirement Checker</h3>
        </div>
        <p className="text-navy-100 text-sm">
          Select your nationality and destination to get a preliminary list of documents and requirements.
        </p>
      </div>

      {/* Form */}
      <div className="p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Nationality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">I am a citizen of</label>
            <select 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
            >
              <option value="">Select Nationality</option>
              {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Traveling to</label>
            <select 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="">Select Destination</option>
              {allDestinations.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Visa Type</label>
            <div className="flex space-x-4">
              <button 
                className={`flex-1 py-3 rounded-lg text-sm font-medium border transition-all ${
                  visaType === 'Visit' 
                    ? 'bg-sky-500 text-white border-sky-500' 
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
                onClick={() => setVisaType('Visit')}
              >
                Visit / Tourist
              </button>
              <button 
                className={`flex-1 py-3 rounded-lg text-sm font-medium border transition-all ${
                  visaType === 'Student' 
                    ? 'bg-sky-500 text-white border-sky-500' 
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
                onClick={() => setVisaType('Student')}
              >
                Student
              </button>
            </div>
          </div>
        </div>

        <button 
          onClick={handleCheck}
          disabled={!nationality || !destination || loading}
          className="w-full bg-navy-900 hover:bg-navy-800 disabled:bg-gray-300 text-white font-bold py-4 rounded-lg shadow-md transition-all flex items-center justify-center"
        >
          {loading ? (
            <span className="flex items-center">Checking Requirements...</span>
          ) : (
            <span className="flex items-center">Check Requirements</span>
          )}
        </button>

        {/* Results Area */}
        {result && (
          <div className="mt-8 animate-fade-in-up bg-slate-50 rounded-xl border border-gray-200 overflow-hidden">
             <div className="bg-sky-500/10 p-4 border-b border-sky-100 flex items-start space-x-3">
               <AlertCircle className="text-sky-600 flex-shrink-0 mt-1" size={20} />
               <p className="text-sm text-sky-800">
                 <strong>Disclaimer:</strong> This is a preliminary check based on general requirements. 
                 Specific documents may vary based on your individual case. Please consult our agents for a verified list.
               </p>
             </div>
             
             <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Documents */}
                <div>
                  <h4 className="text-lg font-bold text-navy-900 mb-4 flex items-center">
                    <FileText className="mr-2 text-sky-500" size={20} /> Required Documents
                  </h4>
                  <ul className="space-y-3">
                    {result.documents.map((doc, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-navy-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Eligibility & Time */}
                <div className="space-y-6">
                   <div>
                      <h4 className="text-lg font-bold text-navy-900 mb-4 flex items-center">
                        <CheckCircle className="mr-2 text-green-500" size={20} /> Eligibility
                      </h4>
                      <ul className="space-y-3">
                        {result.eligibility.map((item, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-700">
                             <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                             {item}
                          </li>
                        ))}
                      </ul>
                   </div>

                   <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-500 text-sm font-medium">Est. Processing Time</span>
                        <Clock className="text-sky-500" size={18} />
                      </div>
                      <div className="text-2xl font-bold text-navy-900">{result.processingTime}</div>
                      <p className="text-xs text-gray-400 mt-1">{result.notes}</p>
                   </div>
                </div>
             </div>
             
             <div className="p-4 bg-gray-100 text-center">
                <button className="text-sky-600 font-semibold text-sm hover:underline">
                  Start Full Application Now &rarr;
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisaChecker;
