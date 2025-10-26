"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  User, 
  FileCode, 
  Target, 
  Music, 
  Menu, 
  X,
  Zap,
  Award,
  Github
} from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Leaderboard', icon: Trophy, href: '/leaderboard' },
    { name: 'Challenges', icon: Target, href: '/challenges' },
    { name: 'My PRs', icon: FileCode, href: '/pull-requests' },
    { name: 'Achievements', icon: Award, href: '/achievements' },
    { name: 'Profile', icon: User, href: '/profile' },
  ];

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
    // Music logic will be implemented later
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-tron-black/90 backdrop-blur-lg shadow-lg shadow-tron-blue/20' 
            : 'bg-transparent'
        }`}
      >
        {/* Top border glow */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-tron-blue to-transparent" 
          style={{ boxShadow: '0 0 10px #00d9ff' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="relative w-12 h-12"
              >
                <div className="absolute inset-0 rounded-lg border-2 border-tron-blue bg-tron-darkBlue/50"
                  style={{ boxShadow: '0 0 15px #00d9ff, inset 0 0 15px rgba(0, 217, 255, 0.3)' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-tron-blue" strokeWidth={3} />
                  </div>
                </div>
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-tron-blue glow-text font-tron">
                  HACKATHON
                </h1>
                <p className="text-xs text-tron-orange font-mono tracking-widest">
                  ENTER THE GRID
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    href={link.href}
                    className="relative group px-4 py-2 flex items-center space-x-2 text-tron-blue hover:text-white transition-colors"
                  >
                    <link.icon className="w-5 h-5" />
                    <span className="font-mono text-sm uppercase tracking-wider">
                      {link.name}
                    </span>
                    
                    {/* Hover effect */}
                    <motion.div
                      className="absolute inset-0 border-2 border-tron-blue rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ boxShadow: '0 0 10px #00d9ff, inset 0 0 10px rgba(0, 217, 255, 0.2)' }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              
              {/* Music Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleMusic}
                className="relative p-2 rounded-lg border-2 border-tron-orange bg-tron-darkBlue/50 hover:bg-tron-darkBlue transition-colors"
                style={{ boxShadow: isMusicPlaying ? '0 0 15px #ff6b00' : 'none' }}
              >
                <Music className={`w-5 h-5 ${isMusicPlaying ? 'text-tron-orange' : 'text-tron-orange/50'}`} />
                {isMusicPlaying && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-tron-orange rounded-full"
                    style={{ boxShadow: '0 0 10px #ff6b00' }}
                  />
                )}
              </motion.button>

              {/* GitHub Login */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-tron-blue to-tron-orange rounded-lg font-mono font-bold text-white hover:shadow-lg hover:shadow-tron-blue/50 transition-all"
              >
                <Github className="w-5 h-5" />
                <span>CONNECT</span>
              </motion.button>

              {/* Mobile menu button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg border-2 border-tron-blue bg-tron-darkBlue/50"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-tron-blue" />
                ) : (
                  <Menu className="w-6 h-6 text-tron-blue" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-tron-blue/50 to-transparent" />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 md:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-tron-black border-l-2 border-tron-blue z-40 md:hidden overflow-y-auto"
              style={{ boxShadow: '-10px 0 30px rgba(0, 217, 255, 0.3)' }}
            >
              {/* Grid background */}
              <div className="absolute inset-0 grid-background opacity-10" />

              <div className="relative z-10 p-6 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-tron-blue/30">
                  <h2 className="text-2xl font-bold text-tron-blue glow-text font-tron">
                    MENU
                  </h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg border border-tron-blue hover:bg-tron-blue/10"
                  >
                    <X className="w-5 h-5 text-tron-blue" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center space-x-3 p-4 rounded-lg border border-tron-blue/30 hover:border-tron-blue hover:bg-tron-blue/10 transition-all group"
                      >
                        <div className="p-2 rounded-lg bg-tron-darkBlue/50 group-hover:bg-tron-blue/20">
                          <link.icon className="w-5 h-5 text-tron-blue" />
                        </div>
                        <span className="font-mono text-sm uppercase tracking-wider text-tron-blue">
                          {link.name}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* GitHub Login */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-tron-blue to-tron-orange rounded-lg font-mono font-bold text-white hover:shadow-lg hover:shadow-tron-blue/50 transition-all"
                >
                  <Github className="w-5 h-5" />
                  <span>CONNECT GITHUB</span>
                </motion.button>

                {/* Decorative corner */}
                <div className="absolute bottom-6 right-6 w-20 h-20 border-r-2 border-b-2 border-tron-orange/30" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}