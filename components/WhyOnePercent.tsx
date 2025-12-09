import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const data = [
  {
    name: '1% (TOSSWONG)',
    فعالية: 90,
    أمان: 100,
    تهيج: 5,
  },
  {
    name: '2%',
    فعالية: 95,
    أمان: 85,
    تهيج: 20,
  },
  {
    name: '3-4%',
    فعالية: 98,
    أمان: 40,
    تهيج: 80,
  },
];

export const WhyOnePercent: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <div className="p-8 md:p-12 bg-slate-50 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">لماذا اخترنا 1% حمض الترانيكساميك؟</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            قد تعتقد أن التركيز الأعلى يعني نتائج أفضل، لكن العلم يقول عكس ذلك في مستحضرات التجميل المنزلية.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-green-100 shadow-sm">
              <div className="mt-1">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">1% (النسبة الذهبية)</h4>
                <p className="text-sm text-slate-500 mt-1">فعالية ممتازة وآمنة 100% للاستخدام اليومي المستمر دون مخاطر.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-red-100 shadow-sm opacity-70">
              <div className="mt-1">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">3-4% (خطر التهيج)</h4>
                <p className="text-sm text-slate-500 mt-1">قد يسبب احمراراً والتهاباً، مما يؤدي أحياناً إلى نتائج عكسية وتصبغ ما بعد الالتهاب.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 bg-white">
          <h4 className="text-center font-semibold text-slate-500 mb-8">مقارنة الفعالية مقابل الأمان</h4>
          <div className="h-[300px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend />
                <Bar dataKey="فعالية" fill="#0d9488" name="الفعالية" radius={[4, 4, 0, 0]} />
                <Bar dataKey="أمان" fill="#3b82f6" name="الأمان" radius={[4, 4, 0, 0]} />
                <Bar dataKey="تهيج" fill="#ef4444" name="خطر التهيج" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400 mt-4">
            بيانات استرشادية بناءً على دراسات السلامة الجلدية 2025
          </p>
        </div>
      </div>
    </div>
  );
};