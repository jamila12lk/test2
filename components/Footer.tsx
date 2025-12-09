import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">TOSSWONG PRO</h2>
        <p className="mb-8 max-w-md mx-auto">
          صنع بكل فخر في المغرب وفق أعلى معايير الجودة العالمية.
        </p>
        <div className="flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-teal-400 transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-teal-400 transition-colors">اتصل بنا</a>
          <a href="#" className="hover:text-teal-400 transition-colors">الأسئلة الشائعة</a>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 text-xs text-slate-500">
          © 2025 TOSSWONG PRO. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};