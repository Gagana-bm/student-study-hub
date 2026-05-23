import React, { useState } from 'react';
import { Database, Key, FileCode, PlayCircle, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';

const FirebaseSetupWarning = () => {
  const [copied, setCopied] = useState(false);

  const envTemplate = `VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(envTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 text-white font-sans p-6 overflow-hidden relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Dynamic Glowing Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse pointer-events-none"></div>

      <div className="w-full max-w-4xl backdrop-blur-xl bg-slate-950/40 border border-slate-800/80 rounded-3xl p-8 md:p-12 shadow-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center md:text-left md:flex md:items-center md:justify-between border-b border-slate-800/60 pb-8 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
              <Database className="w-4 h-4" /> Environment Config Missing
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold font-outfit tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
              Firebase Configuration Required
            </h1>
            <p className="mt-2 text-slate-400 max-w-xl">
              Connect your Firebase backend to unlock authentication, sharing, and download features.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-center">
                <Database className="w-12 h-12 text-indigo-400 animate-bounce" />
              </div>
            </div>
          </div>
        </div>

        {/* Step by Step Guide */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2">
              <Key className="w-5 h-5 text-indigo-400" /> Setup Instructions
            </h2>
            
            <div className="space-y-4">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200 flex items-center gap-1.5">
                    Create Firebase Project
                    <a 
                      href="https://console.firebase.google.com/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-indigo-400 hover:text-indigo-300 transition-colors inline-flex items-center gap-0.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Go to Firebase Console, create a new project, and register a <strong>Web App (&lt;/&gt;)</strong> to get your API credentials.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">Create Env File</h3>
                  <p className="text-sm text-slate-400 mt-0.5 font-normal">
                    Create a file named <code className="text-indigo-300 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-xs">.env</code> in the root of your project:
                    <br />
                    <span className="text-slate-500 italic block mt-1 text-[11px]">study-resources-sharing platform\.env</span>
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">Paste Credentials</h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Copy the environment variable keys shown on the right, paste them into your new <code className="text-indigo-300 text-xs">.env</code>, and replace the placeholder values.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">Restart Server</h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Restart your local development server in the terminal so Vite loads the new variables.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code block */}
          <div className="flex flex-col bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-indigo-400" /> .env template
              </span>
              <button
                onClick={copyToClipboard}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800 border border-slate-800 px-2.5 py-1 rounded-md transition-all active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-green-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            
            <div className="p-4 flex-1 font-mono text-xs text-indigo-200/90 leading-relaxed overflow-x-auto bg-slate-950/40 select-all">
              {envTemplate.split('\n').map((line, idx) => (
                <div key={idx} className="hover:bg-slate-800/20 rounded px-1 -mx-1">
                  <span className="text-slate-600 select-none mr-3 inline-block w-4 text-right">{idx + 1}</span>
                  <span className={line.includes('your_') ? 'text-indigo-400 font-semibold' : ''}>{line}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-900/40 border-t border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-indigo-400 flex-shrink-0 animate-pulse" />
              <span>Need help? Check the <strong className="text-slate-300">README.md</strong> for detailed setup instructions.</span>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            Once you create the <code className="text-slate-400 bg-slate-900 border border-slate-800/60 px-1 py-0.5 rounded text-[11px]">.env</code> file, the white screen will automatically resolve and the landing page will load.
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 border border-indigo-500/20"
          >
            <RefreshCw className="w-4 h-4" /> Retry Connection
          </button>
        </div>

      </div>
    </div>
  );
};

export default FirebaseSetupWarning;
