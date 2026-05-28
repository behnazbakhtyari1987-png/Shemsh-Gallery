import React from 'react';

const prices = [
  { name: 'شمش ۱۸ عیار (۱ گرمی)', price: '۴,۸۵۰,۰۰۰', change: '+۰.۵٪' },
  { name: 'شمش ۲۴ عیار (۵ گرمی)', price: '۳۲,۱۰۰,۰۰۰', change: '+۱.۲٪' },
  { name: 'پلاک پارسیان (۵۰۰ سوتی)', price: '۲,۴۲۰,۰۰۰', change: '-۰.۱٪' },
];

export default function PricesTable() {
  return (
    <div className="bg-[#0a3a3a] border border-[#e2bb58]/20 rounded-xl overflow-hidden shadow-2xl">
      <div className="p-4 bg-[#e2bb58] text-[#042c2c] font-bold text-center">
        نرخ لحظه‌ای محصولات (تومان)
      </div>
      <div className="divide-y divide-[#e2bb58]/10">
        {prices.map((item, index) => (
          <div key={index} className="p-4 flex justify-between items-center hover:bg-[#042c2c] transition-colors">
            <span className="text-white/90">{item.name}</span>
            <div className="text-left">
              <div className="text-[#e2bb58] font-mono">{item.price}</div>
              <div className={`text-xs ${item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {item.change}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
