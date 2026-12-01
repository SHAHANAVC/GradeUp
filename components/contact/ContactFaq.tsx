import { CONTACT_FAQS } from "@/data/faqs";

export function ContactFaq() {
  return (
    <section className="py-14 bg-cream-50 border-t border-cream-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 text-center mb-8">
          Quick Counselling FAQs
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONTACT_FAQS.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl bg-white border border-cream-200 p-5 shadow-xs"
            >
              <h3 className="font-semibold text-sm text-navy-900 mb-2">
                {item.question}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
