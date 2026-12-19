import React from 'react';
import { MOCK_HOTELS } from '../../data/mockData';
import { Building, Star, MapPin, ExternalLink } from 'lucide-react';

export const HotelCompareView: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold mb-3">
            <Building className="w-3.5 h-3.5 text-purple-600" />
            <span>Multi-Portal Hotel Price Compare</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Compare Hotel Bookings: Booking.com vs Agoda vs MMT
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Rooms at the same property are often priced ₹1,000 - ₹3,000 cheaper on international aggregators compared to domestic portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_HOTELS.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all"
            >
              <div className="h-52 w-full overflow-hidden relative">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-xs font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{hotel.rating} / 5</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-extrabold text-slate-900">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{hotel.location}</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-center mb-4">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Agoda</div>
                    <div className="text-sm font-black text-emerald-600">₹{hotel.prices.agoda}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">MakeMyTrip</div>
                    <div className="text-sm font-black text-slate-800">₹{hotel.prices.makemytrip}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Booking.com</div>
                    <div className="text-sm font-black text-slate-800">₹{hotel.prices.booking}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-xs text-slate-500">Best offer on {hotel.lowestProvider}</span>
                    <div className="text-xl font-black text-slate-950">₹{hotel.lowestPrice} <span className="text-xs font-normal text-slate-400">/ night</span></div>
                  </div>
                  <button className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer">
                    <span>Reserve Room</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
