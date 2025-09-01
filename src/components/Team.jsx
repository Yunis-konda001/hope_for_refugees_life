import React from 'react';

function Team() {
  const teamMembers = [
    {
      name: 'Andrea Millo',
      role: 'CEO & Founder',
      image: '/images/malilo.jpg',
      description: 'Andrea brings over 5 years of experience in humanitarian work and leads the organization with vision, passion, and commitment to lasting change.',
    },
    {
      name: 'Mandela chalingi lotilo',
      role: 'Program Manager & Communication Officer',
      image: '/images/mandela.jpg',
      description: 'Mandela manages our programs and communication efforts, making sure projects run smoothly and stories from the community are shared effectively.',
    },
    {
      name: 'Philip Pitia',
      role: 'Facilitator',
      image: '/images/John.jpg',
      description: 'Philip supports learning sessions and workshops, guiding participants and creating a positive space for growth and collaboration.',
    },
    // {
    //   name: 'Wahiba Musa',
    //   role: 'Community Outreach Manager',
    //   image: '/images/Wahiba.jpg',
    //   description: 'Wahiba works closely with local communities and partners, building strong connections that help extend our impact on the ground.',
    // },
  ];

  return (
    <section id="team" className="section-padding bg-white section-brush-bottom">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
          Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="card text-center group">
              <div className="relative mb-6 overflow-hidden rounded-lg h-64">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 clip-path-blob"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-2">{member.name}</h3>
              <p className="text-primary font-medium mb-4">{member.role}</p>
              <p className="text-gray-700 text-lg">{member.description}</p>
              <div className="mt-4 flex justify-center space-x-4">
                <a href="#" className="text-gray-600 hover:text-secondary transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-600 hover:text-secondary transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;