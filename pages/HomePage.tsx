import React, { useState } from 'react';
import { CITIES, getMockBuses } from '../constants';
import { Bus, TravelInsight } from '../types';
import { Search, MapPin, Calendar, Sparkles, Filter, Clock, Star, AlertCircle } from 'lucide-react';
import { getTravelInsight } from '../services/gemini';
import BookingFlow from '../components/BookingFlow';
import { getCurrentUser } from '../services/storage';

interface HomePageProps {
  onOpenAuth: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOpenAuth }) => {
  // Search State
  const [origin, setOrigin] = useState('Mumbai');
  const [destination, setDestination] = useState('Pune');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Results State
  const [buses, setBuses] = useState<Bus[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // AI State
  const [insight, setInsight] = useState<TravelInsight | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Booking State
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (origin === destination) {
      alert("Source and Destination cannot be same");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    setSelectedBus(null);
    setInsight(null);

    // Simulate API delay for buses
    setTimeout(() => {
      const results = getMockBuses(origin, destination);
      setBuses(results);
      setIsLoading(false);
    }, 800);

    // Fetch AI Insights
    if (process.env.API_KEY) {
      setIsAiLoading(true);
      const aiData = await getTravelInsight(origin, destination);
      setInsight(aiData);
      setIsAiLoading(false);
    }
  };

  const handleBookClick = (bus: Bus) => {
    setSelectedBus(bus);
    // Scroll to booking section
    setTimeout(() => {
      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <div className="bg-indigo-900 text-white pt-16 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Journey Through India<span className="text-indigo-300">.</span>
          </h1>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Book bus tickets with AI-powered travel insights. Safe, reliable, and seamless.
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-4xl mx-auto transform translate-y-8 md:translate-y-12 text-gray-800">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              
              <div className="relative">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">From</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select 
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 appearance-none outline-none font-medium"
                  >
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="relative">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">To</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-indigo-500" />
                  <select 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 appearance-none outline-none font-medium"
                  >
                    {CITIES.filter(c => c !== origin).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="relative">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Date</label>
                <div className="relative">
                   <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                   <input 
                     type="date" 
                     value={date}
                     min={new Date().toISOString().split('T')[0]}
                     onChange={(e) => setDate(e.target.value)}
                     className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                   />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2"
              >
                <Search className="h-5 w-5" />
                Search Buses
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 mt-20 md:mt-24 min-h-[50vh]">
        
        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 opacity-75">
             <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
             <p className="mt-4 text-gray-500 font-medium">Finding the best routes for you...</p>
          </div>
        )}

        {/* AI Insight Card */}
        {hasSearched && !isLoading && (
          <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {isAiLoading ? (
               <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 flex items-center gap-4">
                 <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
                 <span className="text-indigo-800 text-sm font-medium">Asking Gemini for travel advice...</span>
               </div>
             ) : insight ? (
               <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-3 opacity-20">
                   <Sparkles className="h-24 w-24" />
                 </div>
                 <div className="relative z-10">
                   <h3 className="flex items-center gap-2 font-bold text-lg mb-2">
                     <Sparkles className="h-5 w-5 text-yellow-300" />
                     Gemini AI Travel Insight
                   </h3>
                   <p className="text-indigo-100 mb-3 text-lg leading-relaxed">{insight.summary}</p>
                   <div className="flex flex-wrap gap-4 text-sm font-medium text-white/90">
                      <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-2">
                        🌤 {insight.weather}
                      </span>
                      {insight.tips.map((tip, i) => (
                        <span key={i} className="bg-white/20 px-3 py-1 rounded-full">💡 {tip}</span>
                      ))}
                   </div>
                 </div>
               </div>
             ) : null}
          </div>
        )}

        {/* Results & Booking Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Bus List */}
          {hasSearched && !isLoading && (
            <div className={`flex-1 space-y-4 ${selectedBus ? 'hidden lg:block lg:w-1/3' : 'w-full'}`}>
               <div className="flex items-center justify-between mb-2">
                 <h2 className="text-xl font-bold text-gray-800">{buses.length} Buses found</h2>
                 <button className="text-indigo-600 text-sm font-medium flex items-center gap-1 hover:underline">
                   <Filter className="h-4 w-4" /> Filter
                 </button>
               </div>
               
               {buses.length === 0 ? (
                 <div className="text-center py-10 bg-white rounded-xl shadow-sm border border-gray-100">
                   <AlertCircle className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                   <p className="text-gray-500">No buses found for this route.</p>
                 </div>
               ) : (
                 buses.map(bus => (
                   <div 
                    key={bus.id}
                    className={`bg-white p-5 rounded-xl border transition-all hover:shadow-md cursor-pointer ${selectedBus?.id === bus.id ? 'border-indigo-600 ring-1 ring-indigo-600 shadow-md' : 'border-gray-200'}`}
                    onClick={() => handleBookClick(bus)}
                   >
                     <div className="flex justify-between items-start mb-4">
                       <div>
                         <h3 className="font-bold text-lg text-gray-900">{bus.operator}</h3>
                         <p className="text-sm text-gray-500">{bus.type}</p>
                       </div>
                       <div className="text-right">
                         <span className="block text-xl font-bold text-gray-900">₹{bus.price}</span>
                         <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">Available</span>
                       </div>
                     </div>

                     <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div>
                          <span className="block font-bold text-gray-800 text-base">{bus.departureTime}</span>
                          <span className="text-xs text-gray-400">{bus.origin}</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                          <span className="text-xs text-gray-400 mb-1">{bus.duration}</span>
                          <div className="w-full h-px bg-gray-300 relative">
                             <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                             <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="block font-bold text-gray-800 text-base">{bus.arrivalTime}</span>
                          <span className="text-xs text-gray-400">{bus.destination}</span>
                        </div>
                     </div>

                     <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex gap-2">
                           <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-medium">
                             <Star className="h-3 w-3 fill-yellow-500 stroke-yellow-500" /> {bus.rating}
                           </span>
                           {bus.amenities.slice(0, 2).map((a, i) => (
                             <span key={i} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">{a}</span>
                           ))}
                        </div>
                        <button className="text-indigo-600 font-semibold text-sm hover:underline">Select Seats</button>
                     </div>
                   </div>
                 ))
               )}
            </div>
          )}

          {/* Booking Section */}
          <div id="booking-section" className={`flex-grow transition-all duration-300 ${selectedBus ? 'block opacity-100' : 'hidden opacity-0'}`}>
             {selectedBus && (
               <div className="sticky top-24">
                  <div className="mb-4 flex items-center justify-between lg:hidden">
                    <button onClick={() => setSelectedBus(null)} className="text-indigo-600 font-medium">← Back to Results</button>
                  </div>
                  <BookingFlow 
                    bus={selectedBus}
                    user={getCurrentUser()}
                    date={date}
                    onLoginReq={onOpenAuth}
                    onCancel={() => setSelectedBus(null)}
                  />
               </div>
             )}
          </div>
        </div>

        {!hasSearched && (
          <div className="text-center py-20">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform">
                   <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-4">
                     <Sparkles className="h-6 w-6" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">AI Recommendations</h3>
                   <p className="text-gray-500 text-sm">Get weather updates and travel tips for your destination powered by Gemini AI.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform">
                   <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
                     <Clock className="h-6 w-6" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Live Tracking</h3>
                   <p className="text-gray-500 text-sm">Track your bus in real-time and share location with loved ones for safety.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform">
                   <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-4">
                     <Star className="h-6 w-6" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Premium Operators</h3>
                   <p className="text-gray-500 text-sm">We only partner with top-rated bus operators to ensure maximum comfort.</p>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
