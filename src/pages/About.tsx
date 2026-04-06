import { Award, Users, Globe, Shield } from 'lucide-react';

const stats = [
  { label: 'Years of Excellence', value: '20+' },
  { label: 'Luxury Rooms', value: '150' },
  { label: 'Staff Members', value: '50+' },
  { label: 'Happy Guests', value: '30K+' },
];

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for excellence in every detail, from service to amenities.',
  },
  {
    icon: Users,
    title: 'Hospitality',
    description: 'Genuine care and personalized attention for every guest.',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description: 'Committed to environmental responsibility and sustainable practices.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Operating with transparency and maintaining the highest ethical standards.',
  },
];

export function About() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">About Rustiek</h1>
          <p className="text-xl text-[#A0522D]">A-Frame Your Dreams, Float Above the Ordinary</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img
              src="https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775487310/about_vzdbrv.jpg"
              alt="Hotel exterior"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Our Story</h2>
            <p className="text-[#A0522D] mb-6">
              As you envision your dream Botswana getaway, allow us to introduce Rustiek Hotel, your idyllic escape opening soon in Kasane. Nestled on the very banks of the Chobe River, our intimate 9-bedroom haven offers unparalleled access to the region’s natural wonders. Imagine waking up to the gentle murmur of the river and stepping outside your A-frame en-suite room onto a walkway that leads directly to the water’s edge.
            </p>
            <p className="text-[#A0522D]">
              And for an unforgettable culinary adventure, our exquisite restaurant welcomes day trippers seeking a delectable taste of local cuisine amidst breathtaking river scenery. We believe our unique offerings will create an unforgettable Kasane experience. We eagerly await your bookings and look forward to welcoming you with exceptional service in the very near future.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-[#8B4513] mb-2">{stat.value}</div>
              <div className="text-[#A0522D]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Vision and Mission Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-8 text-center">Our Vision & Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-[#8B4513] mb-4">Vision</h3>
              <p className="text-[#A0522D]">
                To be the leading provider of intimate and immersive experiences in Kasane, Botswana, where guests connect with nature’s wonder and create lasting memories.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#8B4513] mb-4">Mission</h3>
              <p className="text-[#A0522D]">
                To create a sanctuary on the Chobe River where guests can unwind in stylish A-frame accommodations, explore the region’s natural wonders with expert guidance, and savour delicious local cuisine in an unmatched riverside setting.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <value.icon className="h-12 w-12 text-[#8B4513]" />
                </div>
                <h3 className="text-xl font-semibold text-[#8B4513] mb-2">{value.title}</h3>
                <p className="text-[#A0522D]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
