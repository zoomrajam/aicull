import React from 'react';

export const TestimonialsSection: React.FC = () => {
    const testimonials = [
        {
            quote: "PhotoCull has revolutionized my post-production workflow. I'm saving at least 5-6 hours per wedding. The AI culling is surprisingly accurate and a huge time-saver.",
            name: 'Jessica Miller',
            title: 'Wedding Photographer',
            avatar: 'https://i.pravatar.cc/150?u=jessica'
        },
        {
            quote: "As a commercial photographer, speed is everything. The keyboard shortcuts and overall performance of PhotoCull are second to none. I can't imagine going back.",
            name: 'David Chen',
            title: 'Commercial Photographer',
            avatar: 'https://i.pravatar.cc/150?u=david'
        },
        {
            quote: "The client gallery feature is a game-changer. My clients love the clean interface, and it makes the proofing process so much smoother. Highly recommended!",
            name: 'Sarah Johnson',
            title: 'Portrait Photographer',
            avatar: 'https://i.pravatar.cc/150?u=sarah'
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        Loved by Professionals Worldwide
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what photographers are saying.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-800">
                            <blockquote className="text-gray-600 dark:text-gray-300 mb-6">
                                "{testimonial.quote}"
                            </blockquote>
                            <div className="flex items-center">
                                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
