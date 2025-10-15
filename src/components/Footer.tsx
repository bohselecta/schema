import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-purple-500/30 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Schema Therapy Tool Logo"
              width={48}
              height={48}
              className="rounded-lg"
            />
            <div>
              <h3 className="text-white font-bold">Schema Therapy Tool</h3>
              <p className="text-gray-400 text-sm">Educational Self-Knowledge Assessment</p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm mb-2">
              Based on Jeffrey Young's Schema Therapy research
            </p>
            <p className="text-gray-500 text-xs">
              This tool is for educational purposes only and is not a diagnostic instrument.
              <br />
              If you're struggling, please consult a qualified mental health professional.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
