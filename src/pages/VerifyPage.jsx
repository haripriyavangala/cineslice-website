import React, { useState } from 'react';

export default function VerifyCertificate() {
  const [certId, setCertId] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'searching' | 'valid' | 'invalid'
  const [record, setRecord] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    const cleanId = certId.trim().toUpperCase();
    if (!cleanId) return;

    setStatus('searching');
    setRecord(null);

    try {
      const response = await fetch(`https://cineslice-backend.vercel.app/api/verify/${cleanId}`);
      const data = await response.json();

      if (response.ok && data.success) {
        setRecord(data.certificate);
        setStatus('valid');
      } else {
        setRecord(null);
        setStatus('invalid');
      }
    } catch (err) {
      setRecord(null);
      setStatus('invalid');
    }
  };

  return (
    <section id="verify" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-[#E31E24]/10 text-[#E31E24] text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-md border border-[#E31E24]/20 mb-3">
            Authentication
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Verify Certificate
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Enter the unique Certificate ID to validate student credentials and program completion records.
          </p>
        </div>

        {/* Verification Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl max-w-2xl mx-auto">
          <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="e.g. CS-2026-8921"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-xl px-4 py-3 text-sm text-slate-900 font-mono uppercase tracking-wider outline-none transition-all"
            />
            <button
              type="submit"
              disabled={status === 'searching'}
              className="bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-md shadow-[#E31E24]/20 disabled:opacity-50"
            >
              {status === 'searching' ? 'Verifying...' : 'Verify Record'}
            </button>
          </form>

          {/* Results: Valid Record */}
          {status === 'valid' && record && (
            <div className="mt-8 bg-slate-50 border border-emerald-200 rounded-xl p-6 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                    Official Certificate
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 font-bold">
                  ID: {record.certificateId || certId.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
                <div>
                  <span className="text-slate-400 font-medium block text-[10px] uppercase">Student Name</span>
                  <span className="text-slate-900 font-bold text-sm">{record.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block text-[10px] uppercase">Program / Course</span>
                  <span className="text-slate-900 font-bold text-sm">{record.courseName || record.course}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block text-[10px] uppercase">Issued Date</span>
                  <span className="text-slate-800 font-semibold">{record.issueDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block text-[10px] uppercase">Issuing Authority</span>
                  <span className="text-slate-800 font-semibold">Cineslice Academy</span>
                </div>
              </div>

              {/* Download Option */}
              {record.downloadUrl && (
                <a
                  href={record.downloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full bg-slate-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all shadow-md"
                >
                  Download Certificate PDF 📥
                </a>
              )}
            </div>
          )}

          {/* Results: Invalid Record */}
          {status === 'invalid' && (
            <div className="mt-8 bg-red-50/50 border border-red-200 rounded-xl p-5 text-center">
              <span className="text-2xl mb-2 block">⚠️</span>
              <h4 className="text-sm font-bold text-red-900 mb-1">Certificate Not Found</h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                No record exists for ID <span className="font-mono font-bold">{certId}</span>. Please verify the code and try again or contact support.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}