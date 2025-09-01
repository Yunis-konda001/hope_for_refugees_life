import React from 'react';

function Partners() {
  const partners = [
    {
      name: 'Global Aid Foundation',
      description: 'Supporting humanitarian initiatives worldwide',
    },
    {
      name: 'EduCare International',
      description: 'Advancing education for displaced communities',
    },
    {
      name: 'Green Earth Alliance',
      description: 'Promoting environmental sustainability',
    },
    {
      name: 'Women Empowerment Network',
      description: 'Advocating for women\'s rights and opportunities',
    },
  ];

  return (
    <section id="partners" className="section-padding bg-white section-brush-top">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
          Our Partners
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="card text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary">{partner.name}</h3>
              <p className="text-gray-700 text-xl">{partner.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-700 text-lg mb-6">
            We are grateful for the support of our partners who help make our mission possible.
            Together, we create lasting impact in refugee communities.
          </p>
          <a href="#contact" className="btn-primary inline-block">
            Become a Partner
          </a>
        </div>
      </div>
    </section>
  );
}

export default Partners;