import React, { useState } from 'react';
import { Bus, User, Booking } from '../types';
import SeatLayout from './SeatLayout';
import { saveBooking } from '../services/storage';
import { CheckCircle, CreditCard, User as UserIcon, Calendar, MapPin, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BookingFlowProps {
  bus: Bus;
  user: User | null;
  date: string;
  onLoginReq: () => void;
  onCancel: () => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ bus, user, date, onLoginReq, onCancel }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Seats, 2: Details, 3: Payment
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengers, setPassengers] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const toggleSeat = (id: string) => {
    if (selectedSeats.includes(id)) {
      setSelectedSeats(prev => prev.filter(s => s !== id));
      setPassengers(prev => prev.filter((_, i) => i !== selectedSeats.indexOf(id)));
    } else {
      if (selectedSeats.length >= 6) {
        alert("Maximum 6 seats per booking");
        return;
      }
      setSelectedSeats(prev => [...prev, id]);
      setPassengers(prev => [...prev, { name: '', age: '', gender: 'Male' }]);
    }
  };

  const updatePassenger = (index: number, field: string, value: string) => {
    const newP = [...passengers];
    newP[index] = { ...newP[index], [field]: value };
    setPassengers(newP);
  };

  const handleSeatConfirm = () => {
    if (!user) {
      onLoginReq();
      return;
    }
    if (selectedSeats.length === 0) return;
    setStep(2);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      const booking: Booking = {
        id: crypto.randomUUID(),
        userId: user!.id,
        busId: bus.id,
        busDetails: bus,
        date: date,
        selectedSeats: selectedSeats,
        totalAmount: selectedSeats.length * bus.price,
        passengerDetails: passengers,
        status: 'confirmed',
        bookedAt: new Date().toISOString()
      };
      saveBooking(booking);
      setIsProcessing(false);
      navigate('/bookings'); // Redirect to bookings page
    }, 2000);
  };

  // --- Step 1: Seat Selection ---
  if (step === 1) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
           <h3 className="font-semibold text-lg text-gray-800">Select Seats</h3>
           <div className="text-indigo-600 font-medium">
             {selectedSeats.length > 0 ? `${selectedSeats.length} seats • ₹${selectedSeats.length * bus.price}` : '₹' + bus.price + '/seat'}
           </div>
        </div>
        
        <div className="p-6">
          <SeatLayout bus={bus} selectedSeats={selectedSeats} onToggleSeat={toggleSeat} />
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between">
           <button onClick={onCancel} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg">Cancel</button>
           <button 
             onClick={handleSeatConfirm}
             disabled={selectedSeats.length === 0}
             className={`px-6 py-2 rounded-lg font-medium text-white transition-all ${selectedSeats.length > 0 ? 'bg-indigo-600 hover:bg-indigo-700 shadow-md' : 'bg-gray-300 cursor-not-allowed'}`}
           >
             Continue to Passenger Details
           </button>
        </div>
      </div>
    );
  }

  // --- Step 2: Passenger Details ---
  if (step === 2) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
         <div className="p-4 border-b border-gray-100 bg-gray-50">
           <h3 className="font-semibold text-lg text-gray-800">Passenger Details</h3>
        </div>
        <div className="p-6 space-y-6">
          {selectedSeats.map((seat, idx) => (
            <div key={seat} className="p-4 border border-gray-200 rounded-lg">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500">
                 <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Seat {seat}</span>
                 <span>Passenger {idx + 1}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input 
                  type="text" placeholder="Name" 
                  className="border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={passengers[idx].name}
                  onChange={(e) => updatePassenger(idx, 'name', e.target.value)}
                />
                <input 
                  type="number" placeholder="Age" 
                  className="border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={passengers[idx].age}
                  onChange={(e) => updatePassenger(idx, 'age', e.target.value)}
                />
                 <select 
                  className="border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={passengers[idx].gender}
                  onChange={(e) => updatePassenger(idx, 'gender', e.target.value)}
                >
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                 </select>
              </div>
            </div>
          ))}
          
          <div className="bg-yellow-50 p-4 rounded-lg text-sm text-yellow-800 flex gap-2">
            <UserIcon className="h-4 w-4 mt-0.5" />
            <div>
              <span className="font-semibold">Contact Details:</span>
              <div className="text-gray-600">{user?.email} | {user?.phone}</div>
              <div className="text-xs text-gray-500 mt-1">Ticket will be sent to these details.</div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between">
           <button onClick={() => setStep(1)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg">Back</button>
           <button 
             onClick={() => setStep(3)}
             className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium shadow-md"
           >
             Proceed to Pay
           </button>
        </div>
      </div>
    );
  }

  // --- Step 3: Payment Mock ---
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 max-w-2xl mx-auto">
      <div className="p-6 border-b border-gray-100 bg-indigo-600 text-white">
          <h3 className="font-bold text-xl flex items-center gap-2">
            <CreditCard className="h-6 w-6" /> Payment Gateway
          </h3>
          <p className="opacity-80 text-sm mt-1">Secure Transaction</p>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-end mb-8 pb-4 border-b border-gray-100">
           <div>
             <div className="text-sm text-gray-500">Total Amount</div>
             <div className="text-3xl font-bold text-gray-800">₹{selectedSeats.length * bus.price}</div>
           </div>
           <div className="text-right">
             <div className="text-sm text-gray-500">For {selectedSeats.length} Seats</div>
             <div className="text-sm font-medium text-indigo-600">{bus.operator}</div>
           </div>
        </div>

        <div className="space-y-4">
           <div className="p-4 border border-indigo-200 bg-indigo-50 rounded-lg cursor-pointer flex items-center justify-between ring-2 ring-indigo-500">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-6 bg-gray-800 rounded"></div>
                 <span className="font-medium text-gray-700">Credit / Debit Card</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-indigo-600"></div>
           </div>
           {/* Mock Form */}
           <div className="grid grid-cols-2 gap-4">
             <input type="text" placeholder="Card Number" className="col-span-2 border p-3 rounded-lg bg-gray-50" disabled value="4242 4242 4242 4242" />
             <input type="text" placeholder="MM/YY" className="border p-3 rounded-lg bg-gray-50" disabled value="12/28" />
             <input type="text" placeholder="CVV" className="border p-3 rounded-lg bg-gray-50" disabled value="***" />
           </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 flex justify-between items-center">
         <button onClick={() => setStep(2)} className="text-gray-500 hover:text-gray-800">Back</button>
         <button 
           onClick={handlePayment}
           disabled={isProcessing}
           className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold shadow-lg flex items-center gap-2 transition-all"
         >
           {isProcessing ? <Loader2 className="animate-spin h-5 w-5" /> : <CheckCircle className="h-5 w-5" />}
           {isProcessing ? 'Processing...' : 'Pay & Book'}
         </button>
      </div>
    </div>
  );
};

export default BookingFlow;
