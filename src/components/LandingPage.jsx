import React, { useState } from "react";
import { Menu, X, Sparkles, Ticket, Shield, Zap, Users, ArrowRight, Wallet, Store, Gem } from "lucide-react";

function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-gray-900 text-white font-sans min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-sm bg-black/30">
        <div className="text-2xl font-bold text-[#FF6B35]  cursor-pointer">
          Eventry
        </div>
        <nav className="space-x-8 hidden md:flex">
          <a href="#features" className=" text-[#FF6B35]  font-medium relative after:content-[''] after:block after:h-0.5 after:w-0 after:bg-[#FF6B35] after:transition-all hover:after:w-full">
            Features
          </a>
          <a href="#stages" className=" text-[#FF6B35]  font-medium relative after:content-[''] after:block after:h-0.5 after:w-0 after:bg-[#FF6B35] after:transition-all hover:after:w-full">
            Stages
          </a>
        </nav>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden px-4 py-2 bg-[#FF6B35] rounded-lg text-white font-medium hover:bg-[#FF8535] transition-colors transform hover:scale-105"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/50 backdrop-blur-lg border-b border-white/10 py-4 px-6 space-y-4">
          <a 
            href="#features" 
            className="block text-white hover:text-[#FF6B35] transition-colors font-medium py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Features
          </a>
          <a 
            href="#stages" 
            className="block text-white hover:text-[#FF6B35] transition-colors font-medium py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Stages
          </a>
        </div>
      )}

      {/* Hero */}
      <section className="flex flex-col items-center text-center py-20 px-6 bg-gray-900">
        <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm mb-6">
          <Sparkles className="h-4 w-4 mr-2" />
          Powered by Solana Blockchain
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          One tap. Your ticket. <span className="text-[#FF6B35]">On-chain.</span>
        </h1>
        <p className="mt-6 max-w-xl text-gray-300 text-lg">
          Fraud-proof, low-fee ticketing on Solana — faster payouts for organizers, secure access for attendees.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-4 bg-[#FF6B35] rounded-full text-white font-semibold hover:bg-[#FF8535] transition-colors transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center group">
            <Sparkles className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
            Get Started Free
            <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors transform hover:scale-105">
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-[#FF6B35]">Eventry</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Revolutionizing event ticketing with blockchain technology for a seamless, secure experience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-gray-900 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-[#FF6B35] rounded-xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform shadow-lg">
                <Wallet className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#FF6B35] transition-colors">
                Crypto Payments
              </h3>
              <p className="text-gray-400">
                Receive ticket revenue instantly in USDC with low fees via Solana Pay.
              </p>
            </div>
            <div className="p-8 bg-gray-900 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-[#FF6B35] rounded-xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform shadow-lg">
                <Ticket className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#FF6B35] transition-colors">
                NFT Tickets
              </h3>
              <p className="text-gray-400">
                Mint fraud-proof tickets as NFTs directly to attendee wallets.
              </p>
            </div>
            <div className="p-8 bg-gray-900 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-[#FF6B35] rounded-xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform shadow-lg">
                <Store className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#FF6B35] transition-colors">
                Vendor Marketplace
              </h3>
              <p className="text-gray-400">
                Verified vendors, escrow payments, and seamless concierge services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section id="stages" className="py-20 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-[#FF6B35]">Roadmap</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Building the future of event ticketing, one stage at a time.
            </p>
          </div>
          <div className="space-y-12">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#FF6B35] rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-white group-hover:text-[#FF6B35] transition-colors">
                  Stage 1 — Foundation
                </h2>
              </div>
              <p className="text-gray-400 text-lg">
                Feature-complete ticketing platform leveraging Solana for superior payments and NFT ticketing.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#FF6B35] rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Users className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-white group-hover:text-[#FF6B35] transition-colors">
                  Stage 2 — Expansion
                </h2>
              </div>
              <p className="text-gray-400 text-lg">
                Vendor marketplace and event-planning concierge layered on Stage 1 user base.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-[#FF6B35]/30 hover:shadow-xl transition-all group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#FF6B35] rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Gem className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-white group-hover:text-[#FF6B35] transition-colors">
                  Stage 3 — Ticket-as-Wallet
                </h2>
              </div>
              <p className="text-gray-400 text-lg">
                Prepaid pass for purchases and trips, unlocking on-site micro-economy and perks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-6 border-t border-gray-800 bg-[#FF6B35]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-2xl font-bold text-white mb-4">
            Eventry
          </div>
          <p className="text-gray-300 mb-6">
            Built on Solana for the future of event ticketing.
          </p>
          <p className="text-gray-300">
            © {new Date().getFullYear()} Eventry. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;