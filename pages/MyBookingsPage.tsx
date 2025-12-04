import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser, getUserBookings } from '../services/storage';
import { Calendar, MapPin, Ticket, Clock, CheckCircle } from 'lucide-react';

const MyBookingsPage: React.FC = () => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const bookings = getUserBookings(user.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 min-h-[80vh]">
      <h1 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
        <Ticket className="h-8 w-8 text-indigo-600" />
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Ticket className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-medium text-gray-800 mb-2">No bookings yet</h3>
          <p className="text-gray-500 mb-6">Looks like you haven't planned a trip yet.</p>
          <a href="/" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Book a Bus</a>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
               <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex justify-between items-center">
                 <span className="text-sm font-medium text-gray-500">Booking ID: {booking.id.split('-')[0]}...</span>
                 <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium uppercase tracking-wide">
                   <CheckCircle className="h-3 w-3" /> {booking.status}
                 </span>
               </div>
               
               <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between mb-6">
                    <div>
                      <h3 className="font-bold text-xl text-indigo-900 mb-1">{booking.busDetails.origin} to {booking.busDetails.destination}</h3>
                      <p className="text-gray-600 font-medium">{booking.busDetails.operator}</p>
                      <p className="text-gray-500 text-sm">{booking.busDetails.type}</p>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                       <div className="flex items-center gap-2 text-gray-800 justify-end font-medium">
                         <Calendar className="h-4 w-4 text-indigo-600" />
                         {booking.date}
                       </div>
                       <div className="flex items-center gap-2 text-gray-800 justify-end mt-1">
                         <Clock className="h-4 w-4 text-indigo-600" />
                         {booking.busDetails.departureTime}
                       </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                    <div>
                       <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3">Passengers</h4>
                       <div className="space-y-2">
                         {booking.passengerDetails.map((p, i) => (
                           <div key={i} className="flex justify-between text-sm">
                             <span className="text-gray-800 font-medium">{p.name} ({p.age}, {p.gender})</span>
                             <span className="text-gray-500">Seat {booking.selectedSeats[i]}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                    
                    <div className="md:text-right">
                      <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3">Payment Summary</h4>
                      <div className="text-3xl font-bold text-gray-900">₹{booking.totalAmount}</div>
                      <p className="text-xs text-gray-500 mt-1">Paid via Credit Card</p>
                    </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
