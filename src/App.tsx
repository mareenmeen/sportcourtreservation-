/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Menu, 
  Search, 
  Calendar, 
  Clock, 
  QrCode, 
  Star, 
  MapPin, 
  Plus, 
  Home, 
  User,
  Dumbbell,
  Trophy,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-kinetic-dark/80 backdrop-blur-md border-b border-white/10 px-6 h-16 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Menu className="text-kinetic-lime cursor-pointer hover:scale-110 transition-transform" size={24} />
          <h1 className="font-headline font-black italic text-2xl tracking-tighter text-kinetic-lime">KINETIC</h1>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/20 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-10">
        {/* Hero Section */}
        <section className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <h2 className="text-4xl font-headline font-black text-kinetic-lime leading-none uppercase tracking-tight">
              FIND YOUR <br />
              <span className="text-white">NEXT WIN</span>
            </h2>
            <p className="text-white/60 font-medium">Premium courts for elite performance.</p>
          </motion.div>

          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-kinetic-lime transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search courts, sports, or venues..."
              className="w-full h-14 bg-kinetic-surface border-none rounded-2xl pl-12 pr-4 text-white placeholder:text-white/30 focus:ring-2 focus:ring-kinetic-lime/50 transition-all outline-none"
            />
          </div>
        </section>

        {/* Upcoming Bookings */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="font-headline font-bold uppercase tracking-tight text-lg">Upcoming Bookings</h3>
            <button className="text-kinetic-lime text-xs font-bold tracking-widest uppercase hover:underline">View All</button>
          </div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-kinetic-surface-high rounded-3xl p-6 relative overflow-hidden group cursor-pointer border border-white/5"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-kinetic-lime/5 blur-3xl rounded-full -mr-10 -mt-10" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="bg-kinetic-lime text-kinetic-dark w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-headline font-black leading-none">
                  <span className="text-[10px] uppercase">Oct</span>
                  <span className="text-2xl">24</span>
                </div>
                <div>
                  <h4 className="font-bold text-xl">Center Court Arena</h4>
                  <div className="flex items-center gap-2 text-white/50 text-sm mt-1">
                    <Clock size={14} />
                    <span>18:00 - 19:30 • Tennis</span>
                  </div>
                </div>
              </div>
              <button className="bg-kinetic-lime text-kinetic-dark px-6 py-3 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors">
                Check-In
                <QrCode size={18} />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Explore Sports */}
        <section className="space-y-4">
          <h3 className="font-headline font-bold uppercase tracking-tight text-lg">Explore Sports</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Tennis', icon: Trophy, color: 'text-kinetic-lime' },
              { name: 'Basketball', icon: Target, color: 'text-orange-500' },
              { name: 'Pickleball', icon: Dumbbell, color: 'text-yellow-400' },
              { name: 'All Sports', icon: Plus, color: 'text-white' },
            ].map((sport, i) => (
              <motion.div 
                key={sport.name}
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square bg-kinetic-surface-high rounded-3xl p-5 flex flex-col justify-between border border-white/5 hover:border-white/20 transition-colors cursor-pointer"
              >
                <sport.icon className={sport.color} size={32} />
                <span className="font-headline font-black text-sm uppercase tracking-tight">{sport.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Nearby Venues */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="font-headline font-bold uppercase tracking-tight text-lg">Nearby Venues</h3>
            <span className="text-white/40 text-xs font-medium uppercase tracking-widest">Within 5 miles</span>
          </div>

          <div className="space-y-6">
            {[
              {
                name: 'The Apex Club',
                location: 'Downtown • 1.2 miles away',
                sport: 'Basketball',
                rating: '4.9',
                image: 'https://images.unsplash.com/photo-1544910368-5154817c2c31?q=80&w=800&auto=format&fit=crop'
              },
              {
                name: 'Skyline Rackets',
                location: 'Westside • 2.8 miles away',
                sport: 'Tennis',
                rating: '4.7',
                image: 'https://images.unsplash.com/photo-1595435064212-c48188244213?q=80&w=800&auto=format&fit=crop'
              }
            ].map((venue, i) => (
              <motion.div 
                key={venue.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-kinetic-surface rounded-[2rem] overflow-hidden border border-white/5 group"
              >
                <div className="h-52 relative overflow-hidden">
                  <img 
                    src={venue.image} 
                    alt={venue.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-bold">{venue.rating}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="text-xl font-headline font-black uppercase tracking-tight">{venue.name}</h4>
                      <div className="flex items-center gap-1.5 text-white/40 text-sm">
                        <MapPin size={14} />
                        <span>{venue.location}</span>
                      </div>
                    </div>
                    <span className="bg-kinetic-surface-high text-kinetic-lime px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5">
                      {venue.sport}
                    </span>
                  </div>
                  <button className="w-full py-4 bg-kinetic-lime text-kinetic-dark rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-white transition-colors active:scale-95">
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-28 right-6 w-16 h-16 bg-orange-500 text-white rounded-2xl shadow-2xl flex items-center justify-center z-40 border border-white/10"
      >
        <Plus size={32} />
      </motion.button>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full bg-kinetic-dark/90 backdrop-blur-xl border-t border-white/10 h-20 flex justify-around items-center px-6 z-50">
        {[
          { icon: Home, label: 'Home', active: true },
          { icon: Search, label: 'Search' },
          { icon: Calendar, label: 'Bookings' },
          { icon: User, label: 'Profile' },
        ].map((item) => (
          <button 
            key={item.label}
            className={`flex flex-col items-center gap-1 transition-all ${item.active ? 'text-kinetic-lime scale-110' : 'text-white/40 hover:text-white'}`}
          >
            <item.icon size={20} fill={item.active ? 'currentColor' : 'none'} />
            <span className="text-[10px] font-headline font-bold uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
