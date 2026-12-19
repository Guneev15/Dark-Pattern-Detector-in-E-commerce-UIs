import React, { useState } from 'react';
import { MOCK_FLIGHTS } from '../../data/mockData';
import { Plane, Search, ArrowRight, ShieldCheck, Calendar, Users } from 'lucide-react';

export const FlightCompareView: React.FC = () => {
  const [fromCity, setFromCity] = useState('New Delhi (DEL)');
  const [toCity, setToCity] = useState('Mumbai (BOM)');

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold mb-3">
            <Plane className="w-3.5 h-3.5 text-blue-600" />
            <span>Real Fares Without Hidden Surcharges</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Compare Flight Fares Across Booking Sites
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            One search across MakeMyTrip, EaseMyTrip, Cleartrip and IndiGo official portal to reveal the true lowest ticket price.
          </p>
        </div>

        {/* Search Filter Strip */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-md mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase">From</label>
            <input
              type="text"
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="w-full mt-1 font-bold text-sm text-slate-900 border-b border-slate-200 pb-1 focus:outline-hidden focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase">To</label>
            <input
              type="text"
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="w-full mt-1 font-bold text-sm text-slate-900 border-b border-slate-200 pb-1 focus:outline-hidden focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase">Date</label>
            <div className="mt-1 font-semibold text-sm text-slate-800 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Tomorrow (Economy)</span>
            </div>
          </div>
          <div>
            <button className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer">
              <Search className="w-4 h-4" />
              <span>Search Flights</span>
            </button>
          </div>
        </div>

        {/* Flight Cards Comparison */}
        <div className="space-y-4">
          {MOCK_FLIGHTS.map((flight) => (
            <div
              key={flight.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              {/* Flight timings */}
              <div className="flex items-center gap-6 w-full lg:w-auto">
                <div className="w-12 h-12 rounded-xl bg-slate-100 p-2 flex items-center justify-center font-bold text-slate-800 shrink-0">
                  ✈️
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-900 text-base">{flight.airline}</h3>
                    <span className="text-xs text-slate-400 font-mono">({flight.flightNumber})</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm font-semibold text-slate-800">
                    <span>{flight.departure}</span>
                    <span className="text-xs text-slate-400">── {flight.duration} ──</span>
                    <span>{flight.arrival}</span>
                  </div>
                  <span className="text-[11px] text-emerald-600 font-medium">{flight.stops}</span>
                </div>
              </div>

              {/* Price across OTAs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto text-center">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-semibold uppercase">EaseMyTrip</div>
                  <div className="text-sm font-black text-emerald-600">₹{flight.prices.easemytrip}</div>
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1 rounded-xs">LOWEST</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-semibold uppercase">MakeMyTrip</div>
                  <div className="text-sm font-black text-slate-800">₹{flight.prices.makemytrip}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-semibold uppercase">Cleartrip</div>
                  <div className="text-sm font-black text-slate-800">₹{flight.prices.cleartrip}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-semibold uppercase">IndiGo Direct</div>
                  <div className="text-sm font-black text-slate-800">₹{flight.prices.goindigo}</div>
                </div>
              </div>

              {/* Booking CTA */}
              <div className="w-full lg:w-auto text-right">
                <div className="text-xs text-slate-500">Best rate on {flight.lowestProvider}</div>
                <div className="text-xl font-black text-slate-900">₹{flight.lowestPrice}</div>
                <button className="mt-2 w-full lg:w-auto px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer">
                  Book at Lowest →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
