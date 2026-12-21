import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import seoFaqs from '../../data/seo-faqs.json';

const faqs = seoFaqs;

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer,
        },
    })),
};

export const FAQ: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-accent/10 rounded-full mb-4 rainbow-text-clip font-bold">
                        <HelpCircle size={24} />
                    </div>
                    <h2 className="text-4xl font-sans font-bold mb-4 text-[#202124]">Frequently Asked Questions</h2>
                    <p className="text-gray-600 mb-4">
                        Common queries about Life Republic Township, All 16 Internal Clusters, Pricing, and MahaRERA Possession.
                    </p>
                    <Link
                        to="/faqs"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 hover:underline"
                    >
                        <span>Explore All 110+ Cluster &amp; Township FAQs</span>
                        <ArrowRight size={14} />
                    </Link>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <details
                            key={index}
                            open={index < 2}
                            className="group border border-gray-200 rounded-xl overflow-hidden hover:border-amber-600/40 transition-colors bg-[#F8F9FA]/70"
                        >
                            <summary className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer list-none font-semibold text-lg text-[#202124]">
                                <span>{faq.question}</span>
                                <ChevronDown className="text-[#5F6368] shrink-0 transition-transform duration-300 group-open:rotate-180" />
                            </summary>
                            <div className="faq-answer px-6 pb-6 text-gray-700 leading-relaxed border-t border-gray-200 pt-4 text-sm sm:text-base">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};
