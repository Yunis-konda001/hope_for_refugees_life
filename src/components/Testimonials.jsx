import React from 'react';

function Testimonials() {
  const testimonials = [
    {
      quote: "The support and training I received helped me start my own small business. Now I can provide for my family and feel hopeful about our future.",
      name: "Fatima H.",
      role: "Program Participant",
      image: "/images/fatma.jpg"
    },
    {
      quote: "The early childhood education program has been transformative for my children. They are learning, growing, and building confidence every day.",
      name: "Ahmed K.",
      role: "Parent",
      image: "/images/andrea.jpg"
    },
    {
      quote: "Through the environmental program, we've learned sustainable farming practices that help us grow food while protecting our environment.",
      name: "Maria S.",
      role: "Community Leader",
      image: "/images/pic9.jpg"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gray-100 section-brush-top">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
          Voices of Impact
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card text-center">
              <div className="relative w-20 h-20 mx-auto mb-6 overflow-hidden rounded-full">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mb-6">
                <svg
                  className="w-8 h-8 text-secondary mx-auto mb-4 opacity-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-700 italic mb-4">{testimonial.quote}</p>
              </div>
              <div>
                <p className="font-semibold text-secondary">{testimonial.name}</p>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;