import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-slate-800/80 border border-indigo-500/30 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-white mb-6">The Science Bit</h2>
          
          <div className="space-y-6 text-gray-300">
            <p className="text-lg">
              In the 1990s, psychologist <strong className="text-indigo-400">Jeffrey Young</strong> identified 
              patterns of thinking and feeling that get "hard-coded" in childhood. He called them{' '}
              <strong className="text-indigo-400">Early Maladaptive Schemas</strong> - we're calling 
              them <strong className="text-indigo-400">Background Processes</strong>.
            </p>

            <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-lg p-6">
              <p className="font-semibold text-indigo-300 mb-3">These aren't "disorders." They're adaptations.</p>
              <ul className="space-y-2 text-sm">
                <li>• A child who was abandoned might develop a "People Always Leave" process</li>
                <li>• A child who was criticized relentlessly might run "I'm Defective" in the background</li>
                <li>• A child who was neglected might develop "My Needs Don't Matter" software</li>
              </ul>
            </div>

            <p className="text-lg">
              <strong className="text-green-400">The genius?</strong> These processes kept you safe once.<br />
              <strong className="text-red-400">The problem?</strong> They're still running when you don't need them.
            </p>

            <div className="bg-slate-900/50 border border-slate-600 rounded-lg p-6 mt-6">
              <h3 className="text-xl font-bold text-white mb-4">Examples of ACTUAL Background Processes</h3>
              <p className="text-sm text-gray-400 mb-4">(not the trendy stuff)</p>
              
              <div className="space-y-4">
                <ExampleComparison
                  wrong="I have attachment issues because my ex was mean"
                  right="I've sabotaged every relationship by the 6-month mark because I'm convinced abandonment is inevitable, so I leave first"
                />
                <ExampleComparison
                  wrong="I'm a perfectionist"
                  right="I cannot rest until everything is flawless because mistakes meant punishment growing up, and I still feel like I'm about to be hit"
                />
                <ExampleComparison
                  wrong="I have trust issues"
                  right="I test people constantly, waiting for them to hurt me, because every caregiver I had was unpredictable or dangerous"
                />
              </div>

              <p className="mt-6 text-lg font-semibold text-yellow-400">
                See the difference? We're talking about EXTREME, life-disrupting patterns.
              </p>
            </div>

            <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-6 mt-6">
              <h3 className="text-xl font-bold text-white mb-3">What You'll Discover:</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Which background processes are running most frequently</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>What triggers them into active mode</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>How you typically cope (your "runtime modes")</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Educational resources for understanding these patterns</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/assessment"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg flex items-center gap-2 transition-all"
            >
              Continue to Assessment <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExampleComparison({ wrong, right }: { wrong: string; right: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-start">
        <span className="text-red-400 font-bold mr-2">✗</span>
        <p className="text-gray-400 text-sm line-through">{wrong}</p>
      </div>
      <div className="flex items-start">
        <span className="text-green-400 font-bold mr-2">✓</span>
        <p className="text-white text-sm font-medium">{right}</p>
      </div>
    </div>
  );
}
