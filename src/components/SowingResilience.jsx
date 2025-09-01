import React from 'react';

function SowingResilience() {
  const achievements = [
    {
      number: '500+',
      label: 'Families Supported',
      description: 'Providing sustainable agricultural solutions and training to refugee families.',
    },
    {
      number: '200',
      label: 'Acres Cultivated',
      description: 'Converting unused land into productive agricultural spaces.',
    },
    {
      number: '85%',
      label: 'Self-Sufficiency Rate',
      description: 'Of participating families now grow their own food sustainably.',
    },
  ];

  return (
    <section id="sowing-resilience" className="section-padding bg-white section-brush-top">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary hover:text-secondary transition-colors duration-300">
          Sowing Resilience: Sustainable Agriculture for Climate Action
        </h2>
        <p className="text-xl text-gray-700 text-center mb-12 leading-relaxed">
          In the harsh, dusty plains of Kakuma Refugee Camp, women gather with hoes in hand and children in tow — not just to dig, but to heal. “Sowing Resilience” was born here. More than a project, it’s a movement — a response to hunger, climate crisis, and despair. We’re creating green havens in dry places by teaching women and youth to grow food sustainably, using permaculture and syntropic agroforestry.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/images/pic12.jpg"
              alt="Sowing Resilience"
              className="rounded-lg shadow-lg w-full h-96 object-cover clip-path-blob1"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-secondary hover:text-primary transition-colors duration-300">Project Goals</h3>
            <p className="text-gray-700 text-xl mb-6">
              The Sowing Resilience Project aims to empower refugee communities through sustainable agriculture, providing them with the tools, knowledge, and resources to achieve food security and economic independence.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="w-4 h-4 text-secondary mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700 text-xl">Establish sustainable farming practices</span>
              </li>
              <li className="flex items-start">
                <svg className="w-4 h-4 text-secondary mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700 text-xl">Create income-generating opportunities</span>
              </li>
              <li className="flex items-start">
                <svg className="w-4 h-4 text-secondary mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700 text-xl">Build resilient food systems</span>
              </li>
            </ul>
          </div>
        </div>

        {/* New Achievements Section */}
        <div className="bg-gray-100 section-padding section-brush-top section-brush-bottom">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-2xl font-semibold mb-8 text-primary text-center">Achievements</h3>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 md:order-2">
                <img src="/images/pic12.jpg" alt="Achievement 1" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic2.jpg" alt="Achievement 2" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic11.jpg" alt="Achievement 3" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic13.jpg" alt="Achievement 4" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
              </div>
              {/* Text Achievements */}
              <div className="order-2 md:order-1">
                <ul className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Trained 150+ women in eco-farming techniques.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Built 3 flourishing gardens in barren soil.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Planted 500+ trees and created seed banks.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Inspired healthier meals, stronger women, and greener spaces.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Our Goals Section */}
        <div className="bg-white section-padding section-brush-top section-brush-bottom">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-2xl font-semibold mb-8 text-primary text-center">Our Goals</h3>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 order-1 md:order-2">
                <img src="/images/pic5.jpg" alt="Goal 1" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic6.jpg" alt="Goal 2" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
              </div>
              {/* Text Goals */}
              <div className="order-2 md:order-1">
                <ul className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Train 1,000+ women and youth in hands-on, climate-smart agriculture.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Build 10 working demonstration farms and edible schoolyards.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Distribute drought-resistant seeds, trees, and gardening kits.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Spark a culture of nutrition, environmental care, and resilience in Kakuma Refugee Camp.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Our Focus Section */}
        <div className="bg-white section-padding section-brush-top section-brush-bottom">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-2xl font-semibold mb-8 text-primary text-center">Our Focus</h3>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <img src="/images/pic8.jpg" alt="Focus 1" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic2.jpg" alt="Focus 2" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
                <img src="/images/pic4.jpg" alt="Focus 3" className="rounded-lg shadow-lg object-cover w-full clip-path-blob" />
              </div>
              {/* Text Focus */}
              <div>
                <ul className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Empower women and youth from both host and refugee communities who are eager to learn and lead through permaculture.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Enable families striving for dignity through self-reliance.</span>
                  </li>
                  <li className="flex items-start">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Partner with local schools and community-based organizations to grow sufficient food and a resilient future for school-going children.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6 text-secondary text-center hover:text-primary transition-colors duration-300">Focus Areas</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-primary">Sustainable Farming</h4>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-primary">Market Access</h4>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h4 className="font-semibold text-primary">Skills Training</h4>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-primary">Community Building</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SowingResilience;