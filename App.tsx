import React from 'react';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { FormulaBreakdown } from './components/FormulaBreakdown';
import { WhyOnePercent } from './components/WhyOnePercent';
import { ValueProposition } from './components/ValueProposition';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      
      {/* Hero Section */}
      <Hero />

      {/* Intro / Problem & Solution */}
      <Section className="text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            هل تعانين من التصبغات العنيدة؟
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            الكلف، آثار الحبوب، واللون غير الموحد مشاكل تحتاج إلى حل علمي وليس مجرد تجميل مؤقت. 
            <br/>
            نقدم لكِ <strong>TOSSWONG PRO</strong>، التركيبة التي تجمع بين "الخمسة الكبار" في عالم التفتيح بنسب مدروسة وآمنة.
          </p>
        </div>
      </Section>

      {/* Formula Breakdown */}
      <Section id="formula" className="bg-slate-50">
        <div className="text-center mb-10">
          <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">سر الفعالية</span>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">التركيبة الكاملة (The Full Formula)</h2>
          <p className="text-slate-500 mt-2">شفافية كاملة في المكونات والنسب</p>
        </div>
        <FormulaBreakdown />
      </Section>

      {/* Scientific Deep Dive (1% vs 4%) */}
      <Section id="science">
        <WhyOnePercent />
      </Section>

      {/* Manufacturing & Value */}
      <Section id="value" className="bg-white">
        <ValueProposition />
      </Section>

      {/* FAQ */}
      <Section id="faq" className="bg-slate-50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">أسئلة شائعة</h2>
        </div>
        <FAQ />
      </Section>

      {/* Final CTA */}
      <Section dark className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">استعيدي إشراقة بشرتك الآن</h2>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          التركيبة الأقوى والأكثر أماناً متاحة الآن. لا تضيعي الوقت في تجربة منتجات بتركيز ضعيف.
        </p>
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-teal-500/50 transition-all transform hover:-translate-y-1">
          اطلب العبوة الآن - الدفع عند الاستلام
        </button>
      </Section>

      <Footer />
    </div>
  );
}