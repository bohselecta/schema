import Image from 'next/image';
import Link from 'next/link';
import { Brain, Server, AlertCircle, TrendingUp, ArrowRight } from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Image
              src="/logo.png"
              alt="Schema Therapy Tool Logo"
              width={120}
              height={120}
              className="rounded-lg"
            />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            What's Running in Your Background?
          </h1>
          <p className="text-2xl text-purple-200 mb-8">
            You're not broken. You're running old software.
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Most of us installed our core "operating system" in childhood - and some of that code 
            was written during system crashes (trauma, neglect, chaos). These background processes 
            still run today, even when they're no longer serving you.
          </p>
          <div className="flex flex-col items-center gap-4">
            <p className="text-xl text-purple-300 font-semibold">
              This isn't about diagnosis. This is about awareness.
            </p>
            <Link
              href="/education"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg text-xl flex items-center gap-2 transition-all transform hover:scale-105"
            >
              START SYSTEM SCAN <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <FeatureCard
            icon={<Server className="w-8 h-8" />}
            title="Background Processes"
            description="Identify patterns running automatically without your awareness"
          />
          <FeatureCard
            icon={<AlertCircle className="w-8 h-8" />}
            title="System Errors"
            description="Understand why certain situations trigger unexpected responses"
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Upgrade Path"
            description="Learn what optimal functioning looks like and how to get there"
          />
        </div>

        {/* Disclaimer */}
        <div className="mt-16 p-6 bg-slate-800/50 border border-purple-500/30 rounded-lg">
          <p className="text-sm text-gray-300 text-center">
            <strong className="text-purple-400">Important:</strong> This is an educational tool based on Schema Therapy research, 
            not a diagnostic instrument. It cannot diagnose personality disorders or mental health conditions. 
            If you're struggling, please consult a qualified mental health professional.
          </p>
        </div>
      </div>
    </div>
  );
}