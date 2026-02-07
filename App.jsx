import React, { useState, useEffect } from 'react';
import { 
  Bike, 
  MapPin, 
  Calendar, 
  User, 
  Shield, 
  CreditCard, 
  Tag, 
  ChevronRight, 
  LogOut, 
  Menu, 
  X,
  CheckCircle,
  Navigation,
  Clock,
  Users
} from 'lucide-react';

// --- MOCK DATA ---

const INITIAL_OFFERS = [
  { id: 1, brand: "Surat Superbikes", title: "15% Off Servicing", desc: "Get discount on general service for 300cc+ bikes.", code: "RIDER15", image: "🔧" },
  { id: 2, brand: "GearUp Gujarat", title: "Free Gloves", desc: "With purchase of any LS2 or MT Helmet.", code: "FREEGLOVE", image: "🧤" },
  { id: 3, brand: "Cafe Racer Vesu", title: "Biker Breakfast", desc: "Flat 20% off on Sunday breakfast for club members.", code: "SUNRIDE", image: "☕" },
];

const INITIAL_RIDES = [
  { 
    id: 1, 
    title: "Dumas Beach Sunrise Run", 
    date: "2024-11-12", 
    time: "06:00 AM", 
    location: "Dumas Beach, Surat", 
    distance: "35 km", 
    type: "OPEN", 
    participants: 12,
    image: "🌅"
  },
  { 
    id: 2, 
    title: "Saputara Hill Climb", 
    date: "2024-11-19", 
    time: "05:00 AM", 
    location: "Start: Vesu Cross Rd", 
    distance: "160 km", 
    type: "VIP", 
    participants: 8,
    image: "⛰️"
  },
  { 
    id: 3, 
    title: "Night Ride to Hazira", 
    date: "2024-11-25", 
    time: "10:00 PM", 
    location: "Start: Adajan", 
    distance: "45 km", 
    type: "OPEN", 
    participants: 24,
    image: "🌃"
  },
  { 
    id: 4, 
    title: "Statue of Unity Mega Ride", 
    date: "2024-12-05", 
    time: "04:30 AM", 
    location: "Start: Kamrej Toll", 
    distance: "300 km", 
    type: "VIP", 
    participants: 5,
    image: "🏍️"
  },
];

// --- COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-gray-800 rounded-xl border border-gray-700 overflow-hidden ${className}`}>
    {children}
  </div>
);

const Badge = ({ type }) => {
  const isVip = type === 'VIP';
  return (
    <span className={`px-2 py-1 text-xs font-bold rounded uppercase tracking-wider ${isVip ? 'bg-amber-500/20 text-amber-500' : 'bg-green-500/20 text-green-500'}`}>
      {type}
    </span>
  );
};

const Button = ({ children, onClick, variant = 'primary', className = "", disabled = false }) => {
  const baseStyle = "w-full py-3 px-4 rounded-lg font-bold transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/50",
    secondary: "bg-gray-700 hover:bg-gray-600 text-white",
    outline: "border border-gray-600 text-gray-300 hover:border-gray-500",
    vip: "bg-gradient-to-r from-amber-600 to-yellow-500 text-black shadow-lg shadow-amber-900/50"
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  // State
  const [user, setUser] = useState(null); // { name, isVip, joinedRides: [] }
  const [activeTab, setActiveTab] = useState('home');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStep, setPaymentStep] = useState('idle'); // idle, processing, success
  const [rides, setRides] = useState(INITIAL_RIDES);

  // -- Handlers --

  const handleLogin = (e) => {
    e.preventDefault();
    const name = e.target.username.value;
    if (name.trim()) {
      setUser({
        name: name,
        isVip: false, // Default to free user
        joinedRides: []
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
  };

  const handleJoinRide = (ride) => {
    if (ride.type === 'VIP' && !user.isVip) {
      alert("🔒 This ride is locked for VIP Members. Please upgrade to join!");
      setShowPaymentModal(true);
      return;
    }

    if (user.joinedRides.includes(ride.id)) {
      // Leave ride
      setUser(prev => ({
        ...prev,
        joinedRides: prev.joinedRides.filter(id => id !== ride.id)
      }));
    } else {
      // Join ride
      setUser(prev => ({
        ...prev,
        joinedRides: [...prev.joinedRides, ride.id]
      }));
    }
  };

  const handlePayment = () => {
    setPaymentStep('processing');
    // Simulate API call / UPI handshake
    setTimeout(() => {
      setPaymentStep('success');
      setTimeout(() => {
        setUser(prev => ({ ...prev, isVip: true }));
        setShowPaymentModal(false);
        setPaymentStep('idle');
      }, 1500);
    }, 2000);
  };

  // -- Screens --

  const LoginScreen = () => (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-orange-900/50 mb-4 transform rotate-3">
            <Bike size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter">SURAT RIDERS</h1>
          <p className="text-gray-400 mt-2">Join the brotherhood. Ride as one.</p>
        </div>

        <Card className="p-6 backdrop-blur-sm bg-gray-800/80">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Rider Name / Handle</label>
              <input 
                name="username"
                type="text" 
                placeholder="e.g. GhostRider_07" 
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                required
              />
            </div>
            <Button type="submit">Start Engine</Button>
          </form>
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">By joining, you agree to club safety rules.</p>
          </div>
        </Card>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Welcome, {user.name}</h2>
          <p className="text-gray-400 text-sm">Let's ride today.</p>
        </div>
        <div onClick={() => setActiveTab('profile')} className="cursor-pointer">
           <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${user.isVip ? 'border-amber-500 bg-amber-900/30' : 'border-gray-600 bg-gray-800'}`}>
             <User size={20} className={user.isVip ? 'text-amber-500' : 'text-gray-400'} />
           </div>
        </div>
      </div>

      {/* Membership CTA (Only if free) */}
      {!user.isVip && (
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-orange-700 p-6 shadow-lg">
          <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform translate-x-4"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2 text-amber-100">
              <Shield size={18} />
              <span className="font-bold tracking-wide text-xs uppercase">Premium Access</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Unlock VIP Rides</h3>
            <p className="text-orange-100 text-sm mb-4">Get exclusive access to long rides, partner discounts, and the inner circle.</p>
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="bg-black/30 backdrop-blur-md hover:bg-black/40 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all"
            >
              Become a Member (₹999) <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Upcoming Ride Highlight */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold text-white">Next Big Ride</h3>
          <span className="text-orange-500 text-sm font-medium cursor-pointer" onClick={() => setActiveTab('rides')}>View All</span>
        </div>
        <Card className="group cursor-pointer hover:border-orange-500/50 transition-all">
          <div className="h-32 bg-gray-700 relative overflow-hidden">
            {/* Abstract Map Background */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-500 via-gray-900 to-black"></div>
            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 grayscale group-hover:grayscale-0 transition-all duration-500">
              {rides[1].image}
            </div>
            <div className="absolute top-3 left-3">
               <Badge type={rides[1].type} />
            </div>
          </div>
          <div className="p-4">
            <h4 className="text-xl font-bold text-white mb-1">{rides[1].title}</h4>
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
              <span className="flex items-center gap-1"><Calendar size={14} /> {rides[1].date}</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {rides[1].distance}</span>
            </div>
            <Button variant={user.isVip ? 'primary' : 'outline'} onClick={() => setActiveTab('rides')}>
              {user.isVip ? 'View Details' : 'Unlock Ride'}
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 flex flex-col items-center justify-center py-6">
          <span className="text-3xl font-black text-white">{user.joinedRides.length}</span>
          <span className="text-gray-500 text-xs uppercase tracking-wider mt-1">Rides Joined</span>
        </Card>
        <Card className="p-4 flex flex-col items-center justify-center py-6">
          <span className="text-3xl font-black text-white">{INITIAL_OFFERS.length}</span>
          <span className="text-gray-500 text-xs uppercase tracking-wider mt-1">Active Offers</span>
        </Card>
      </div>
    </div>
  );

  const RidesScreen = () => (
    <div className="space-y-4 pb-24">
      <h2 className="text-2xl font-bold text-white mb-6">Upcoming Rides</h2>
      
      {rides.map((ride) => {
        const isJoined = user.joinedRides.includes(ride.id);
        const isLocked = ride.type === 'VIP' && !user.isVip;

        return (
          <Card key={ride.id} className={`transition-all ${isLocked ? 'opacity-75' : ''}`}>
            <div className="flex">
              {/* Left Date Box */}
              <div className="w-20 bg-gray-900 flex flex-col items-center justify-center p-2 border-r border-gray-700">
                <span className="text-xs text-gray-500 uppercase">{new Date(ride.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-2xl font-bold text-white">{new Date(ride.date).getDate()}</span>
                <div className="mt-2 text-2xl">{ride.image}</div>
              </div>
              
              {/* Right Details */}
              <div className="flex-1 p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-white leading-tight">{ride.title}</h3>
                  <Badge type={ride.type} />
                </div>
                
                <div className="space-y-1 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-2"><Clock size={14} className="text-orange-500"/> {ride.time}</div>
                  <div className="flex items-center gap-2"><Navigation size={14} className="text-orange-500"/> {ride.location}</div>
                  <div className="flex items-center gap-2"><Users size={14} className="text-orange-500"/> {ride.participants} Riders going</div>
                </div>

                <Button 
                  onClick={() => handleJoinRide(ride)}
                  variant={isJoined ? 'outline' : (isLocked ? 'vip' : 'primary')}
                  className={isJoined ? "border-green-500/50 text-green-500" : ""}
                >
                  {isJoined ? (
                    <> <CheckCircle size={18} /> Joined </>
                  ) : (
                    isLocked ? "Unlock (VIP Only)" : "Join Ride"
                  )}
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );

  const OffersScreen = () => (
    <div className="space-y-4 pb-24">
      <h2 className="text-2xl font-bold text-white mb-2">Partner Offers</h2>
      <p className="text-gray-400 text-sm mb-6">Exclusive deals for Surat Riders.</p>

      {INITIAL_OFFERS.map(offer => (
        <Card key={offer.id} className="relative">
          <div className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
                  {offer.image}
                </div>
                <div>
                  <h3 className="font-bold text-white">{offer.brand}</h3>
                  <span className="text-xs text-orange-500 font-medium bg-orange-500/10 px-2 py-0.5 rounded">Partner</span>
                </div>
              </div>
            </div>
            
            <h4 className="text-xl font-bold text-white mb-2">{offer.title}</h4>
            <p className="text-gray-400 text-sm mb-4">{offer.desc}</p>

            <div className="bg-gray-900 rounded-lg p-3 flex justify-between items-center border border-dashed border-gray-700">
              <div className="flex items-center gap-2 text-gray-500">
                <Tag size={16} />
                <span className="text-xs font-mono">CODE:</span>
              </div>
              <span className="font-mono font-bold text-orange-500 tracking-widest">{offer.code}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const ProfileScreen = () => (
    <div className="space-y-6 pb-24">
      <h2 className="text-2xl font-bold text-white">Rider Profile</h2>

      {/* ID Card Style */}
      <div className={`rounded-xl p-6 relative overflow-hidden border ${user.isVip ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-amber-500/50' : 'bg-gray-800 border-gray-700'}`}>
        {user.isVip && (
          <div className="absolute top-0 right-0 p-3">
            <div className="bg-amber-500 text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-amber-500/20">
              VIP Member
            </div>
          </div>
        )}
        
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${user.isVip ? 'bg-amber-900 border-amber-500' : 'bg-gray-700 border-gray-600'}`}>
             <User size={40} className="text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">{user.name}</h3>
            <p className="text-gray-400 text-sm">Surat Chapter</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-gray-700 pt-4">
           <div>
             <span className="block text-gray-500 text-xs uppercase">Status</span>
             <span className={`font-bold ${user.isVip ? 'text-amber-500' : 'text-gray-300'}`}>
               {user.isVip ? 'Club Member' : 'Free Rider'}
             </span>
           </div>
           <div>
             <span className="block text-gray-500 text-xs uppercase">Rides</span>
             <span className="text-white font-bold">{user.joinedRides.length} Attended</span>
           </div>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-2">
        {!user.isVip && (
          <button 
            onClick={() => setShowPaymentModal(true)}
            className="w-full bg-gradient-to-r from-amber-600 to-yellow-600 text-black font-bold p-4 rounded-xl flex items-center justify-between hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-center gap-3">
              <CreditCard size={20} />
              <span>Get Membership (₹999)</span>
            </div>
            <ChevronRight size={20} />
          </button>
        )}

        <button 
          onClick={handleLogout}
          className="w-full bg-gray-800 text-red-400 font-medium p-4 rounded-xl flex items-center justify-between border border-gray-700 hover:bg-gray-700"
        >
          <div className="flex items-center gap-3">
            <LogOut size={20} />
            <span>Logout</span>
          </div>
        </button>
      </div>
      
      <div className="text-center text-gray-600 text-xs mt-10">
        App Version 1.0.0 • Made for Surat Riders
      </div>
    </div>
  );

  // -- Modal --
  
  const PaymentModal = () => {
    if (!showPaymentModal) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm">
        <div className="bg-gray-900 w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border border-gray-700 p-6 animate-in slide-in-from-bottom duration-300">
          
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Membership Payment</h3>
            <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
          </div>

          {paymentStep === 'idle' && (
            <>
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-amber-500 font-bold uppercase text-sm">Total Amount</span>
                  <span className="text-3xl font-black text-white">₹999</span>
                </div>
                <p className="text-gray-400 text-sm">Lifetime membership for Surat Riders Club.</p>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm text-gray-400">Select Payment Method:</p>
                <button onClick={handlePayment} className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white p-4 rounded-xl flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-xs font-bold text-blue-800">GPay</div>
                    <span className="font-medium">Google Pay</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-500"/>
                </button>
                <button onClick={handlePayment} className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white p-4 rounded-xl flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded bg-indigo-600 flex items-center ju
