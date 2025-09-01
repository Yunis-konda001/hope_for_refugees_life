import React from 'react';

function Programs() {
  const programs = [
    {
      title: 'Women Empowerment',
      description: 'Training women in permaculture and small-scale farming, equipping them with tools, seeds, and skills to achieve economic independence.',
      image: '/images/pic10.jpg',
      icon: (
        <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      title: 'Early Childhood Education',
      description: 'Providing young refugee children with access to foundational learning in safe and nurturing environments, despite limited resources.',
      image: '/images/pic1.jpg',
      icon: (
        <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      title: 'Environmental Conservation',
      description: 'Focusing on tree planting, establishing nurseries, and promoting climate-resilient agriculture to combat environmental degradation in refugee camps.',
      image: '/images/pic14.jpg',
      icon: (
        <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="programs" className="section-padding bg-white section-brush-top">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-primary">
          Our Programs
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {programs.map((program, index) => (
            <div key={index} className="card group hover:scale-105 transition-transform duration-300 p-8 bg-white rounded-xl shadow-lg hover:shadow-xl">
              <div className="relative h-96 mb-8 overflow-hidden rounded-lg">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 clip-path-blob"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  {program.icon}
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-6 text-secondary">{program.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Programs;