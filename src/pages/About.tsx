import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateAboutPageSchema } from '../utils/schemaGenerator';

export const About: React.FC = () => {
    return (
        <div className="pt-4">
                        <SEO
                title="About Kolte Patil Life Republic | 390+ Acre Township in Hinjewadi"
                description="Learn about Life Republic, a 390-acre integrated township by Kolte Patil in Hinjewadi, Pune. Committed to sustainable living with world-class amenities like 150ft wide roads, schools, and fire stations."
                keywords="Kolte Patil Developers, Life Republic Township Details, About Life Republic Hinjewadi, Integrated Township Pune, Kolte Patil History, Township in West Pune"
                canonical="/about"
                schema={generateAboutPageSchema()}
            />
            <section className="bg-[#E5C07B] pt-4 pb-16">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-6"
                    >
                        About Kolte Patil Life Republic Township Hinjewadi
                    </motion.h1>
                    <p className="text-xl text-[#202124]/85 font-medium max-w-3xl mx-auto">
                        A 390+ acre integrated township ecosystem in Marunji–Hinjewadi, Pune engineered for balanced urban living.
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-8 text-[#3C4043] leading-relaxed text-lg">
                        <p>
                            <strong>Kolte Patil Life Republic Township Hinjewadi</strong> is a 390+ acre integrated township located in the heart of Pune's IT hub. It is a community being built for thinking minds. It is built with the core values of creativity, sensitivity, and sustainability.
                        </p>
                        <p>
                            <strong>Transforming Hinjewadi Real Estate:</strong> Life Republic has redefined the property landscape in West Pune. By offering a mix of affordable luxury and premium residences, it has become a preferred choice for IT professionals and investors looking for long-term asset appreciation.
                        </p>
                        <p>
                            As one of the most sought-after addresses, <strong>Kolte Patil Life Republic Township Hinjewadi</strong> offers a wide range of residential options including 2, 3 & 4 BHK flats, villas, and row houses. It is widely regarded as the <strong>best township in Hinjewadi Pune for investment</strong> due to its consistent ROI and professional governance.
                        </p>
                        <p>
                            Whether you are looking for <strong>ready to move flats in Hinjewadi township</strong> or evaluating long-term township appreciation, Life Republic provides RERA-registered transparency across dedicated residential clusters. Explore the <Link to="/township-guide" className="font-semibold text-[#202124] underline">Township Masterplan Guide</Link>, inspect our <Link to="/editorial-policy" className="font-semibold text-[#202124] underline">MahaRERA Verification Methodology</Link>, check <Link to="/amenities" className="font-semibold text-[#202124] underline">Township Amenities</Link>, or compare <Link to="/projects" className="font-semibold text-[#202124] underline">all 16 clusters</Link>.
                        </p>
                    </div>

                    <div className="mt-16">
                        <EcosystemDirectory
                            theme="light"
                            heading="All 16 Residential Clusters Inside Kolte Patil Life Republic"
                            subheading="From smart 2 BHK towers and Sector R10 canvas homes to 24K row houses, villas, and bungalow plots — explore every MahaRERA-registered cluster."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};
