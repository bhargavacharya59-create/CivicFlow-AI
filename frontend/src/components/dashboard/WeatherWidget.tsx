'use client';

import { Droplets, Wind, Thermometer, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const hourly = [
  { time: '9AM',  temp: 28, icon: '☀️' },
  { time: '12PM', temp: 32, icon: '🌤️' },
  { time: '3PM',  temp: 31, icon: '⛅' },
  { time: '6PM',  temp: 29, icon: '🌦️' },
  { time: '9PM',  temp: 26, icon: '🌧️' },
];

export default function WeatherWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white border-0"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-blue-100">Mumbai, Maharashtra</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-5xl font-light">28°</span>
            <span className="text-blue-200 pb-2">Partly Cloudy</span>
          </div>
        </div>
        <span className="text-5xl">⛅</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2">
          <Droplets size={14} className="text-blue-200" />
          <div>
            <p className="text-xs text-blue-200">Humidity</p>
            <p className="text-sm font-semibold">72%</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2">
          <Wind size={14} className="text-blue-200" />
          <div>
            <p className="text-xs text-blue-200">Wind</p>
            <p className="text-sm font-semibold">14 km/h</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-2">
          <Eye size={14} className="text-blue-200" />
          <div>
            <p className="text-xs text-blue-200">AQI</p>
            <p className="text-sm font-semibold text-yellow-300">Moderate</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-4 pt-3 border-t border-white/20">
        {hourly.map(h => (
          <div key={h.time} className="flex flex-col items-center gap-1">
            <span className="text-[10px] text-blue-200">{h.time}</span>
            <span className="text-lg">{h.icon}</span>
            <span className="text-xs font-medium">{h.temp}°</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
