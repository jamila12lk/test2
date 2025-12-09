import React from 'react';
import { Microscope, Award, TrendingUp } from 'lucide-react';

export const ValueProposition: React.FC = () => {
  return (
    <div className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900">جودة التصنيع وقيمة المنتج</h2>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          نحن لا نبيع مجرد كريم، نحن نقدم تركيبة صيدلانية مدروسة بدقة لضمان استثمارك في بشرتك.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-slate-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Microscope className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">معايير تصنيع دقيقة</h3>
          <p className="text-slate-600 text-sm">
            يتم التصنيع باستخدام تقنيات خلط متطورة (Homogenization) لضمان ثبات المكونات وتوزيعها بشكل متساوٍ، مما يضمن فعالية كل قطرة.
          </p>
        </div>

        <div className="bg-slate-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">مكونات عالية النقاء</h3>
          <p className="text-slate-600 text-sm">
            نستخدم حمض الترانيكساميك ومستخلص الكركم بدرجة نقاء طبية، وليست الدرجات التجارية الرخيصة، لضمان الامتصاص الكامل.
          </p>
        </div>

        <div className="bg-slate-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <TrendingUp className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">اختبارات الثبات</h3>
          <p className="text-slate-600 text-sm">
            المنتج يخضع لاختبارات استقرار وميكروبيولوجيا صارمة لمدة 3 أشهر لضمان أنه آمن وفعال حتى آخر استخدام.
          </p>
        </div>
      </div>
    </div>
  );
};