/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X,
  BarChart3,
  Target,
  Clock,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simulated data for the "Boom and Crash" chart
const generateData = () => {
  const data = [];
  let base = 1000;
  for (let i = 0; i < 50; i++) {
    const isSpike = Math.random() > 0.92;
    if (isSpike) {
      base += 150 + Math.random() * 100;
    } else {
      base -= 5 + Math.random() * 10;
    }
    data.push({
      time: i,
      value: base,
      spike: isSpike
    });
  }
  return data;
};

export default function App() {
  const [chartData, setChartData] = useState(generateData());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('boom');

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prev => {
        const last = prev[prev.length - 1];
        const isSpike = Math.random() > 0.95;
        let newValue = last.value;
        if (isSpike) {
          newValue += 150 + Math.random() * 100;
        } else {
          newValue -= 5 + Math.random() * 10;
        }
        return [...prev.slice(1), { time: last.time + 1, value: newValue, spike: isSpike }];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-neon-green" />,
      title: "100% Accuracy",
      description: "Proprietary algorithms designed to catch every spike with surgical precision."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-neon-cyan" />,
      title: "Non-Repaint",
      description: "Signals are locked in real-time. What you see is what you get, guaranteed."
    },
    {
      icon: <Cpu className="w-6 h-6 text-neon-green" />,
      title: "MT5 Compatible",
      description: "Seamless integration with MetaTrader 5 for both desktop and mobile."
    },
    {
      icon: <Globe className="w-6 h-6 text-neon-cyan" />,
      title: "Global Indices",
      description: "Optimized for Boom 1000, Crash 1000, Boom 500, and Crash 500."
    }
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$49",
      period: "/month",
      features: ["Standard Signals", "MT5 Desktop Only", "Email Support", "1 Index Access"],
      color: "border-white/20"
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      features: ["Premium Signals", "Desktop & Mobile", "Priority Support", "All Indices Access", "Spike Alert Bot"],
      color: "border-neon-cyan",
      popular: true
    },
    {
      name: "Lifetime",
      price: "$299",
      period: " once",
      features: ["All Pro Features", "Lifetime Updates", "VIP Community", "1-on-1 Strategy Session"],
      color: "border-neon-green"
    }
  ];

  return (
    <div className="min-h-screen selection:bg-neon-cyan selection:text-black">
      <div className="scanline" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 border-b border-white/10 bg-dark-bg/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon-green rounded flex items-center justify-center neon-glow-green">
                <TrendingUp className="text-black w-5 h-5" />
              </div>
              <span className="font-mono font-bold text-xl tracking-tighter">SPIKEMASTER<span className="text-neon-green">PRO</span></span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Features</a>
              <a href="#results" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Results</a>
              <a href="#pricing" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Pricing</a>
              <button className="bg-neon-green text-black px-4 py-2 rounded-md text-sm font-bold hover:bg-neon-green/90 transition-all neon-glow-green">
                GET STARTED
              </button>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-dark-bg pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Features</a>
              <a href="#results" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Results</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Pricing</a>
              <button className="bg-neon-green text-black py-4 rounded-xl font-bold text-xl">GET STARTED</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan text-xs font-bold mb-6">
                <Activity className="w-3 h-3" />
                LIVE ALGORITHM ACTIVE
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Master the <span className="text-neon-green">Spikes</span> with AI Precision
              </h1>
              <p className="text-lg text-white/60 mb-8 max-w-lg">
                The world's most advanced indicator for Boom and Crash synthetic indices. 
                Designed by experts to beat Deriv algorithms with 100% accuracy.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-neon-green text-black px-8 py-4 rounded-lg font-bold flex items-center gap-2 hover:scale-105 transition-transform neon-glow-green">
                  START TRADING NOW <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white/5 border border-white/10 px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-colors">
                  VIEW LIVE DEMO
                </button>
              </div>
              
              <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
                <div>
                  <div className="text-2xl font-bold font-mono">10K+</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">Active Traders</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono">99.9%</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">Uptime</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono">100%</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">Accuracy</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card p-6 relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveTab('boom')}
                    className={cn(
                      "text-xs font-bold px-3 py-1 rounded transition-colors",
                      activeTab === 'boom' ? "bg-neon-green text-black" : "bg-white/5 text-white/60"
                    )}
                  >
                    BOOM 1000
                  </button>
                  <button 
                    onClick={() => setActiveTab('crash')}
                    className={cn(
                      "text-xs font-bold px-3 py-1 rounded transition-colors",
                      activeTab === 'crash' ? "bg-neon-red text-white" : "bg-white/5 text-white/60"
                    )}
                  >
                    CRASH 1000
                  </button>
                </div>
                <div className="flex items-center gap-2 text-neon-green animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-neon-green" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-tighter">Live Feed</span>
                </div>
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={activeTab === 'boom' ? "#00ff00" : "#ff0000"} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={activeTab === 'boom' ? "#00ff00" : "#ff0000"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis domain={['auto', 'auto']} hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke={activeTab === 'boom' ? "#00ff00" : "#ff0000"} 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                      animationDuration={500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-[10px] text-white/40 uppercase mb-1">Current Price</div>
                  <div className="text-xl font-mono font-bold">{chartData[chartData.length - 1].value.toFixed(2)}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-[10px] text-white/40 uppercase mb-1">Signal Strength</div>
                  <div className="text-xl font-mono font-bold text-neon-cyan">98.4%</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Engineered for Success</h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Our indicator isn't just a tool; it's a complete trading ecosystem designed to give you the edge.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="glass-card p-8 group hover:border-neon-cyan/50 transition-colors"
                >
                  <div className="mb-6 p-3 bg-white/5 w-fit rounded-lg group-hover:neon-glow-cyan transition-all">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section id="results" className="py-20 px-4">
          <div className="max-w-7xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/10 blur-[100px] rounded-full -mr-32 -mt-32" />
            
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Real Results, <br />Real Profits.</h2>
                <p className="text-white/60 mb-8">
                  Join thousands of traders who have transformed their trading journey with SpikeMaster Pro. 
                  Our non-repaint signals provide the confidence you need to scale your account.
                </p>
                <ul className="space-y-4">
                  {[
                    "Verified 100% Signal Accuracy",
                    "Zero Repaint on all Timeframes",
                    "Instant Mobile Push Notifications",
                    "Exclusive MT5 Strategy Templates"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-neon-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="glass-card p-4 border-neon-green/30">
                    <div className="text-neon-green font-bold text-2xl mb-1">+$1,240</div>
                    <div className="text-[10px] text-white/40 uppercase">Profit Today</div>
                  </div>
                  <div className="glass-card p-4">
                    <div className="text-white font-bold text-2xl mb-1">842</div>
                    <div className="text-[10px] text-white/40 uppercase">Spikes Caught</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="glass-card p-4">
                    <div className="text-white font-bold text-2xl mb-1">94%</div>
                    <div className="text-[10px] text-white/40 uppercase">Win Rate</div>
                  </div>
                  <div className="glass-card p-4 border-neon-cyan/30">
                    <div className="text-neon-cyan font-bold text-2xl mb-1">24/7</div>
                    <div className="text-[10px] text-white/40 uppercase">Signal Feed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your Plan</h2>
              <p className="text-white/60">Unlock the power of professional trading today.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {pricing.map((plan, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "glass-card p-8 flex flex-col relative",
                    plan.popular && "border-neon-cyan scale-105 z-10 neon-glow-cyan"
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-cyan text-black text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-tighter">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold font-mono">{plan.price}</span>
                      <span className="text-white/40 text-sm">{plan.period}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-12 flex-grow">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-white/60">
                        <CheckCircle2 className="w-4 h-4 text-neon-cyan" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={cn(
                    "w-full py-4 rounded-lg font-bold transition-all",
                    plan.popular 
                      ? "bg-neon-cyan text-black hover:bg-neon-cyan/90" 
                      : "bg-white/5 border border-white/10 hover:bg-white/10"
                  )}>
                    CHOOSE PLAN
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card p-12 relative overflow-hidden border-neon-green/50">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-green/10 to-transparent pointer-events-none" />
              <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">Ready to Beat the Algorithm?</h2>
              <p className="text-white/60 mb-10 text-lg relative z-10">
                Don't let another spike pass you by. Join the elite circle of profitable synthetic indices traders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <button className="bg-neon-green text-black px-10 py-5 rounded-xl font-black text-xl flex items-center justify-center gap-3 neon-glow-green hover:scale-105 transition-transform">
                  <Download className="w-6 h-6" /> DOWNLOAD NOW
                </button>
                <button className="bg-white/5 border border-white/10 px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/10 transition-colors">
                  CONTACT SUPPORT
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-neon-green rounded flex items-center justify-center">
                  <TrendingUp className="text-black w-4 h-4" />
                </div>
                <span className="font-mono font-bold text-lg tracking-tighter">SPIKEMASTER<span className="text-neon-green">PRO</span></span>
              </div>
              <p className="text-white/40 text-sm max-w-sm">
                The leading provider of synthetic indices trading indicators. 
                Our mission is to empower retail traders with institutional-grade technology.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/60">Quick Links</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-neon-cyan transition-colors">Features</a></li>
                <li><a href="#results" className="hover:text-neon-cyan transition-colors">Results</a></li>
                <li><a href="#pricing" className="hover:text-neon-cyan transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/60">Legal</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Risk Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/20 text-[10px] font-mono">
              © 2026 SPIKEMASTER PRO. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-6">
              <Globe className="w-4 h-4 text-white/20 hover:text-neon-cyan cursor-pointer transition-colors" />
              <BarChart3 className="w-4 h-4 text-white/20 hover:text-neon-cyan cursor-pointer transition-colors" />
              <Target className="w-4 h-4 text-white/20 hover:text-neon-cyan cursor-pointer transition-colors" />
              <Clock className="w-4 h-4 text-white/20 hover:text-neon-cyan cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
