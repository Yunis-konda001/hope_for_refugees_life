import React from 'react';

function WhoWeAre() {
  return (
    <section id="who-we-are" className="section-padding bg-gray-100 section-brush-top">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-primary hover:text-secondary transition-colors duration-300">
          Who We Are
        </h2>

        <p className="text-xl text-gray-700 text-center mb-12 leading-relaxed">
          Hope For Refugee Life is a community-based organization founded in 2022 to address food security, early childhood education, and environmental conservation. The organization empowers women through sustainable agriculture and syntropic agroforestry, with a strong emphasis on permaculture practices in Kakuma Refugee Camp and the host community.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/images/pic2.jpg"
              alt="Our Mission"
              className="rounded-lg shadow-lg w-full h-[400px] object-cover clip-path-blob"
            />
          </div>
          <div>
            <h3 className="text-2xl mb-4 text-secondary hover:text-primary transition-colors duration-300">Our Mission</h3>
            <p className="text-gray-700 mb-6">
            To build a self-reliant, sustainable and hopeful refugee community.
            </p>
            {/* <p className="text-gray-700">
              Through innovative programs and partnerships, we create lasting impact that transforms lives and builds resilient communities.
            </p> */}
          </div>
        </div>
       

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-semibold mb-4 text-secondary">Our Vision</h3>
            <p className="text-gray-700 mb-6">
            A future where refugee and host communities are empowered, self-sufficient, and recognized as agents of change within their communities.
            </p>
            {/* <p className="text-gray-700">
              We strive to be a catalyst for positive change, fostering inclusive communities where diversity is celebrated and everyone has the chance to thrive.
            </p> */}
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/images/pic3.jpg"
              alt="Our Vision"
              className="rounded-lg shadow-lg w-full h-[400px] object-cover clip-path-blob"
            />
          </div>
        </div>


        <h3 className="text-2xl font-semibold mb-8 text-center text-secondary hover:text-primary transition-colors duration-300">Core Values</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 section-brush-top section-brush-bottom">
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Empowerment</h4>
            <p className="text-gray-700 text-lg text-xl">
              We uplift women and children by giving them the tools to lead and transform their lives.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Sustainability</h4>
            <p className="text-gray-700 text-lg text-xl">
              We grow with nature, protecting the earth for today and tomorrow.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Inclusion</h4>
            <p className="text-gray-700 text-lg text-xl">
              Everyone matters. We welcome all voices and celebrate diversity.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Collaboration</h4>
            <p className="text-gray-700 text-lg text-xl">
              Together, we go further. We build strong bonds with communities and partners.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Innovation</h4>
            <p className="text-gray-700 text-lg text-xl">
              We embrace fresh ideas to solve challenges and grow stronger every day.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Accountability</h4>
            <p className="text-gray-700 text-lg text-xl">
              We stay honest, take responsibility, and keep our promises.
            </p>
          </div>
          <div className="card p-10 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-60">
            <h4 className="text-2xl font-semibold mb-6 text-secondary">Resilience</h4>
            <p className="text-gray-700 text-lg text-xl">
              We rise through every challenge—stronger, wiser, and united.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;