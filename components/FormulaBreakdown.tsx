import React from 'react';
import { Beaker, Droplets, Sun, Shield, Leaf } from 'lucide-react';
import { Ingredient } from '../types';

const ingredients: Ingredient[] = [
  {
    name: "Tranexamic Acid",
    inci: "Tranexamic Acid",
    percentage: "1.00%",
    role: "نجم التركيبة (Anti-Melasma)",
    description: "أقوى مادة فعالة لعلاج الكلف والتصبغات المستعصية. بتركيز 1% يمنحك فعالية قصوى دون تهيج البشرة، مما يجعله آمناً للاستخدام اليومي مقارنة بالتراكيز العالية التجارية.",
    icon: "star"
  },
  {
    name: "Niacinamide",
    inci: "Niacinamide",
    percentage: "4.00%",
    role: "تفتيح وترميم",
    description: "يعمل على تفتيح البشرة وتقوية حاجز الحماية الطبيعي، كما يساعد في تنظيم إفراز الدهون وتقليل ظهور المسام الواسعة.",
    icon: "shield"
  },
  {
    name: "Alpha Arbutin",
    inci: "Alpha-Arbutin",
    percentage: "2.00%",
    role: "توهج وإشراق",
    description: "بديل آمن للهيدروكينون، يستهدف البقع الداكنة وآثار الحبوب القديمة ليعطي توحيداً آمناً للون البشرة.",
    icon: "sun"
  },
  {
    name: "Glycolic Acid",
    inci: "Glycolic Acid",
    percentage: "2.00%",
    role: "تقشير ناعم",
    description: "يقوم بتقشير الطبقة السطحية الميتة بلطف شديد، مما يسمح لباقي المكونات بالتغلغل بشكل أعمق وأسرع.",
    icon: "droplet"
  },
  {
    name: "Turmeric Extract",
    inci: "Curcuma Longa Root Extract",
    percentage: "1.00%",
    role: "مضاد التهاب طبيعي",
    description: "مستخلص نقي يهدئ البشرة ويمنع حدوث التهابات جديدة قد تتحول إلى تصبغات، ويضيف نضارة فورية.",
    icon: "leaf"
  }
];

export const FormulaBreakdown: React.FC = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
      {ingredients.map((item, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
          <div className="h-2 bg-gradient-to-r from-teal-400 to-blue-500"></div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-teal-50 transition-colors">
                {item.icon === 'star' && <Beaker className="w-6 h-6 text-teal-600" />}
                {item.icon === 'shield' && <Shield className="w-6 h-6 text-blue-600" />}
                {item.icon === 'sun' && <Sun className="w-6 h-6 text-yellow-500" />}
                {item.icon === 'droplet' && <Droplets className="w-6 h-6 text-cyan-500" />}
                {item.icon === 'leaf' && <Leaf className="w-6 h-6 text-green-500" />}
              </div>
              <span className="bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded">
                {item.percentage}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-1">{item.name}</h3>
            <p className="text-xs text-slate-400 font-mono mb-3">{item.inci}</p>
            <div className="mb-3">
               <span className="text-teal-600 font-semibold text-sm">{item.role}</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
      
      {/* Card for Base Ingredients */}
      <div className="bg-slate-50 rounded-xl border border-dashed border-slate-300 p-6 flex flex-col justify-center items-center text-center">
        <h3 className="font-bold text-slate-700 mb-2">قاعدة الترطيب الغنية</h3>
        <p className="text-sm text-slate-500 mb-4">
          يحتوي أيضاً على زبدة الشيا، الجليسرين، البانثينول وفيتامين E لضمان عدم جفاف البشرة أثناء العلاج.
        </p>
        <span className="text-xs bg-slate-200 px-3 py-1 rounded-full text-slate-600">ترطيب عميق + حماية</span>
      </div>

      {/* Full INCI List - Essential for compliance */}
      <div className="md:col-span-2 lg:col-span-3 mt-8 bg-slate-100 p-6 rounded-lg text-left dir-ltr">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Ingredients List (INCI)</h4>
        <p className="text-xs text-slate-400 font-mono leading-relaxed" dir="ltr">
          Aqua, Glycerin, Niacinamide, Propanediol, Cetearyl Alcohol, Butyrospermum Parkii Butter, Glyceryl Stearate, PEG-100 Stearate, Caprylic/Capric Triglyceride, Alpha-Arbutin, Glycolic Acid, Tranexamic Acid, Curcuma Longa Root Extract, Ascorbic Acid, Panthenol, Phenoxyethanol, Ethylhexylglycerin, Oryza Sativa Extract, Tocopheryl Acetate, Xanthan Gum.
        </p>
      </div>
    </div>
  );
};