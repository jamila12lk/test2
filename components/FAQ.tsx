import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

const faqs: FaqItem[] = [
  {
    question: "متى سأرى النتائج الحقيقية؟",
    answer: "بفضل التركيبة المتكاملة، يبدأ معظم المستخدمين بملاحظة إشراقة وتوحيد في اللون خلال 18-25 يوماً من الاستخدام المنتظم. النتائج الكاملة للكلف العميق قد تحتاج إلى 8-12 أسبوعاً."
  },
  {
    question: "هل المنتج آمن للحوامل والمرضعات؟",
    answer: "نعم، بتركيز 1% حمض الترانيكساميك، تعتبر التركيبة آمنة جداً. ومع ذلك، ننصح دائماً باستشارة طبيبك المتابع كإجراء احترازي عام."
  },
  {
    question: "هل يسبب هذا الكريم تقشير قوي للبشرة؟",
    answer: "لا، الكريم مصمم للاستخدام اليومي. يحتوي على 2% حمض جليكوليك فقط، وهو تركيز يجدد الخلايا بلطف شديد دون التسبب في تقشير مزعج أو احمرار."
  },
  {
    question: "كيف أستخدم المنتج في روتيني؟",
    answer: "يستخدم مرة واحدة يومياً في المساء على بشرة نظيفة وجافة. يفضل استخدام واقي شمس في الصباح التالي لضمان الحفاظ على النتائج."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto mt-12">
      {faqs.map((faq, index) => (
        <div key={index} className="mb-4 border border-slate-200 rounded-lg overflow-hidden bg-white">
          <button
            className="w-full flex justify-between items-center p-4 text-right bg-slate-50 hover:bg-slate-100 transition-colors"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span className="font-bold text-slate-800">{faq.question}</span>
            {openIndex === index ? <ChevronUp className="w-5 h-5 text-teal-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>
          
          {openIndex === index && (
            <div className="p-5 text-slate-600 leading-relaxed border-t border-slate-100 animate-fadeIn">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};