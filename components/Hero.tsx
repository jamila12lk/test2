import React from 'react';
import { ArrowLeft, Star, ShieldCheck, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-slate-900 text-white min-h-[90vh] flex items-center">
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>

      <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-sm font-semibold">
            <Star className="w-4 h-4 fill-current" />
            <span>التركيبة الأقوى والأكثر مبيعاً في 2025</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            TOSSWONG <span className="text-teal-400">PRO</span>
            <br />
            الحل العلمي للكلف والتصبغات
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-lg">
            تركيبة طبية متطورة بتركيز <span className="text-white font-bold">1% Tranexamic Acid</span> و <span className="text-white font-bold">4% Niacinamide</span>. نتائج مرئية خلال 18 يوماً، صنعت خصيصاً للبشرة المغربية.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-500/30">
              اطلب المنتج الآن
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="bg-transparent border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all">
              اكتشف التركيبة
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-700/50 mt-8">
            <div className="flex flex-col gap-1">
              <ShieldCheck className="w-6 h-6 text-teal-400" />
              <span className="text-sm text-slate-400">مرخص وآمن</span>
            </div>
            <div className="flex flex-col gap-1">
              <Zap className="w-6 h-6 text-teal-400" />
              <span className="text-sm text-slate-400">نتائج سريعة</span>
            </div>
            <div className="flex flex-col gap-1">
              <Star className="w-6 h-6 text-teal-400" />
              <span className="text-sm text-slate-400">جودة ممتازة</span>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          {/* Placeholder for Product Image */}
          <div className="relative z-10 w-80 mx-auto transform hover:scale-105 transition-duration-500">
             <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-slate-200 to-slate-400 shadow-2xl relative overflow-hidden flex items-center justify-center border border-white/20">
                <span className="text-slate-900 font-bold text-2xl opacity-20 rotate-45">TOSSWONG PRO BOTTLE</span>
                <img src="https://picsum.photos/400/600" alt="Product Bottle" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50" />
             </div>
             {/* Floating Elements */}
             <div className="absolute -top-6 -right-6 bg-white text-slate-900 p-4 rounded-xl shadow-xl animate-bounce">
                <span className="block text-2xl font-bold text-teal-600">1%</span>
                <span className="text-xs font-bold uppercase">Tranexamic</span>
             </div>
          </div>
          {/* Glow effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-teal-500/20 blur-[100px] rounded-full -z-10"></div>
        </div>
      </div>
    </div>
  );
};