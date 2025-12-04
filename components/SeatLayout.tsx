import React from 'react';
import { Bus } from '../types';

interface SeatLayoutProps {
  bus: Bus;
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
}

const SeatLayout: React.FC<SeatLayoutProps> = ({ bus, selectedSeats, onToggleSeat }) => {
  const isSleeper = bus.type.toLowerCase().includes('sleeper');
  const lowerDeckRows = isSleeper ? 5 : 10;
  
  // Helper to render a single seat
  const renderSeat = (row: number, col: number, deck: 'lower' | 'upper' = 'lower') => {
    // Deterministic random booked status based on bus ID and position
    const seatId = `${deck}-${row}-${col}`;
    const seed = bus.id.charCodeAt(bus.id.length - 1) + row + col;
    const isBooked = (seed % 7) === 0; // Approx 15% booked
    const isSelected = selectedSeats.includes(seatId);
    
    // Ladies seat logic (random)
    const isLadies = !isBooked && (seed % 11) === 0;

    let seatClass = "w-8 h-8 rounded border flex items-center justify-center text-[10px] cursor-pointer transition-all duration-200 ";
    
    if (isSleeper) {
      seatClass = "w-16 h-8 rounded border flex items-center justify-center text-[10px] cursor-pointer transition-all duration-200 "; // Rectangle for sleeper
    }

    if (isBooked) {
      seatClass += "bg-gray-300 border-gray-400 text-gray-500 cursor-not-allowed";
    } else if (isSelected) {
      seatClass += "bg-green-500 border-green-600 text-white shadow-md transform scale-105";
    } else if (isLadies) {
      seatClass += "bg-pink-100 border-pink-300 text-pink-700 hover:bg-pink-200";
    } else {
      seatClass += "bg-white border-gray-300 hover:border-indigo-500 hover:shadow-sm";
    }

    return (
      <div 
        key={seatId}
        onClick={() => !isBooked && onToggleSeat(seatId)}
        className={seatClass}
        title={isBooked ? "Booked" : `Seat ${row}${String.fromCharCode(65+col)}`}
      >
        {isSleeper ? (
           <div className="w-full h-1 bg-current opacity-20 absolute top-1"></div>
        ) : null}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 justify-center p-4 bg-gray-50 rounded-xl border border-gray-200">
      
      {/* Lower Deck */}
      <div className="flex flex-col items-center">
        <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2 tracking-wider">Lower Deck</h4>
        <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm relative">
          <div className="absolute -right-2 top-2 w-8 h-8 border-r-4 border-gray-300 rounded-r-lg opacity-50" title="Driver"></div>
          
          <div className="flex flex-col gap-3">
             {/* 2 + 1 Layout usually */}
             {Array.from({ length: lowerDeckRows }).map((_, row) => (
                <div key={`row-${row}`} className="flex gap-8">
                  <div className="flex gap-2">
                    {renderSeat(row, 0)}
                    {renderSeat(row, 1)}
                  </div>
                  <div className="flex gap-2">
                    {renderSeat(row, 2)}
                  </div>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Upper Deck (Only for sleeper usually, but visualizing for all for demo consistency or if sleeper) */}
      {isSleeper && (
        <div className="flex flex-col items-center">
          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2 tracking-wider">Upper Deck</h4>
          <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="flex flex-col gap-3">
              {Array.from({ length: lowerDeckRows }).map((_, row) => (
                  <div key={`row-up-${row}`} className="flex gap-8">
                    <div className="flex gap-2">
                      {renderSeat(row, 0, 'upper')}
                      {renderSeat(row, 1, 'upper')}
                    </div>
                    <div className="flex gap-2">
                      {renderSeat(row, 2, 'upper')}
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-col gap-3 justify-center md:ml-4 text-xs text-gray-600">
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-white border border-gray-300 rounded"></div> Available</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 border border-gray-400 rounded"></div> Booked</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-500 rounded"></div> Selected</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-pink-100 border border-pink-300 rounded"></div> Ladies</div>
      </div>
    </div>
  );
};

export default SeatLayout;
