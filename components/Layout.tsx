import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Page } from '../types';
import { Menu, X, Phone, Mail, MapPin, Globe, Facebook, Instagram, Twitter } from 'lucide-react';
import ChatWidget from './ChatWidget';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* Top Bar */}
      <div className="bg-navy-800 text-white/80 text-xs py-2 hidden md:block">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center space-x-1"><Phone size={12} /> <span>+8801339876630</span></span>
            <span className="flex items-center space-x-1"><Mail size={12} /> <span>emigrate.bd@gmail.com</span></span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">Support</a>
            <a href="#" className="hover:text-white transition-colors">Portal Login</a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-navy-900 text-white sticky top-0 z-40 shadow-xl">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate(Page.HOME)}>
            {/* Custom Logo Icon */}
            <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-navy-800 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
              <span className="text-white font-serif font-bold text-4xl leading-none pb-2 pr-0.5 lowercase">e</span>
              <div className="absolute inset-0 bg-white/10 rounded-full transform rotate-45 translate-y-1/2"></div>
            </div>
            <div className="flex flex-col -space-y-1">
              <h1 className="text-3xl font-serif font-bold tracking-wide text-white">Migrate</h1>
              <p className="text-[0.6rem] tracking-widest uppercase text-sky-400 ml-0.5">Comprehensive Migration Service</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden xl:flex space-x-8 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate(item.page)}
                className={`relative py-2 transition-colors duration-200 ${
                  currentPage === item.page ? 'text-sky-500' : 'text-white/90 hover:text-sky-400'
                }`}
              >
                {item.label}
                {currentPage === item.page && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sky-500 rounded-full"></span>
                )}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => onNavigate(Page.CONTACT)}
            className="hidden md:block bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-lg shadow-sky-500/30"
          >
            Get a Consultation
          </button>

          {/* Mobile Menu Toggle */}
          <button className="xl:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-navy-800 border-t border-navy-700">
            <div className="flex flex-col p-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    onNavigate(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-lg ${
                    currentPage === item.page ? 'bg-navy-700 text-sky-400' : 'text-white hover:bg-navy-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow bg-slate-50">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative w-10 h-10 bg-gradient-to-br from-blue-600 to-navy-800 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                  <span className="text-white font-serif font-bold text-3xl leading-none pb-1.5 pr-0.5 lowercase">e</span>
                </div>
                <span className="text-2xl font-serif font-bold">Migrate</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Trusted global consultancy for student visas, travel, and immigration services. Your journey to a better future starts here.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-white/60 hover:text-sky-500"><Facebook size={20} /></a>
                <a href="#" className="text-white/60 hover:text-sky-500"><Instagram size={20} /></a>
                <a href="#" className="text-white/60 hover:text-sky-500"><Twitter size={20} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 border-b-2 border-sky-500 inline-block pb-1">Quick Links</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => onNavigate(Page.ABOUT)} className="hover:text-sky-400">About Us</button></li>
                <li><button onClick={() => onNavigate(Page.STUDENT_CONSULTANCY)} className="hover:text-sky-400">Student Visas</button></li>
                <li><button onClick={() => onNavigate(Page.AIR_TICKETS)} className="hover:text-sky-400">Air Tickets</button></li>
                <li><button onClick={() => onNavigate(Page.CONTACT)} className="hover:text-sky-400">Contact Support</button></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-6 border-b-2 border-sky-500 inline-block pb-1">Our Services</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>Study in UK</li>
                <li>Study in Canada</li>
                <li>Schengen Visit Visa</li>
                <li>Honeymoon Packages</li>
                <li>Corporate Travel</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-6 border-b-2 border-sky-500 inline-block pb-1">Contact Us</h3>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-start space-x-3">
                  <MapPin size={18} className="text-sky-500 mt-0.5" />
                  <span>Rasos 1, Raynogor, Sylhet, Bangladesh</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={18} className="text-sky-500" />
                  <span>+8801339876630</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={18} className="text-sky-500" />
                  <span>emigrate.bd@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Emigrate Consultancy. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
};

export default Layout;