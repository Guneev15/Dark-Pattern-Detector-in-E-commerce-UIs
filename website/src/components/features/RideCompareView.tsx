import React, { useState } from 'react';
import { MOCK_RIDES } from '../../data/mockData';
import { Car, Navigation, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export const RideCompareView: React.FC = () => {
  const [pickup, setPickup] = useState('Indiranagar 100ft Road');
  const [dropoff, setDropoff] = useState('Koramangala 5th Block');

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold mb-3">
            <Car className="w-3.5 h-3.5 text-blue-600" />
            <span>Real-Time Cab Fare Comparison</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Compare Cabs: Ola vs Uber vs Rapido
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Surge pricing varies sharply between ride apps. Compare all vehicle classes before booking your trip.
          </p>
        </div>

        {/* Route Input Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md mb-8 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" />
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Enter pickup location"
              className="w-full text-sm font-semibold text-slate-900 border-b border-slate-200 pb-1 focus:outline-hidden focus:border-blue-600"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-rose-500 shrink-0" />
            <input
              type="text"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              placeholder="Enter destination"
              className="w-full text-sm font-semibold text-slate-900 border-b border-slate-200 pb-1 focus:outline-hidden focus:border-blue-600"
            />
          </div>
        </div>

        {/* Rides List */}
        <div className="space-y-4">
          {MOCK_RIDES.map((ride) => (
            <div
              key={ride.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl shrink-0">
                  {ride.rideType === 'Bike' ? '🛵' : ride.rideType === 'Auto' ? '🛺' : '🚗'}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{ride.rideType}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>ETA ~{ride.etaMinutes} mins</span>
                  </div>
                </div>
              </div>

              {/* Fares */}
              <div className="grid grid-cols-3 gap-3 w-full sm:w-auto text-center">
                <div className={`p-2.5 rounded-xl border ${ride.lowestApp === 'Rapido' ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Rapido</div>
                  <div className="text-sm font-black text-slate-900">₹{ride.rapidoFare}</div>
                  {ride.lowestApp === 'Rapido' && <span className="text-[9px] font-bold text-emerald-700">LOWEST</span>}
                </div>
                <div className={`p-2.5 rounded-xl border ${ride.lowestApp === 'Uber' ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Uber</div>
                  <div className="text-sm font-black text-slate-900">₹{ride.uberFare}</div>
                  {ride.lowestApp === 'Uber' && <span className="text-[9px] font-bold text-emerald-700">LOWEST</span>}
                </div>
                <div className={`p-2.5 rounded-xl border ${ride.lowestApp === 'Ola' ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Ola</div>
                  <div className="text-sm font-black text-slate-900">₹{ride.olaFare}</div>
                  {ride.lowestApp === 'Ola' && <span className="text-[9px] font-bold text-emerald-700">LOWEST</span>}
                </div>
              </div>

              <button className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shrink-0 cursor-pointer">
                Book on {ride.lowestApp}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
