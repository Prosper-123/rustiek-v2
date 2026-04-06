import { useNavigate } from 'react-router-dom';

const chobe = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477380/chobe_ksp1ne.jpg';
const elephants = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477642/elephants_arsqly.jpg';
const livingstone = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477661/livingstone_ozruqu.jpg';
const vicfalls = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479549/vicfalls_timvmq.jpg';

const activities = [
  {
    title: 'Chobe Game Drive',
    description:
      'Explore Chobe National Park on an unforgettable safari! Ride in a custom open-air vehicle for close encounters with wildlife. Expert guides will show you diverse landscapes teeming with majestic elephants, graceful giraffes, and a variety of antelope. As the golden sunset paints the savanna, keep your eyes peeled for lounging lions and camouflaged leopards. This exhilarating adventure promises an unparalleled experience in the heart of Africa’s wilderness.',
    image: elephants,
  },
  {
    title: 'Chobe Boat Cruise',
    description:
      'Explore Chobe National Park on an unforgettable safari! Ride in a custom open-air vehicle for close encounters with wildlife. Expert guides will show you diverse landscapes teeming with majestic elephants, graceful giraffes, and a variety of antelope. As the golden sunset paints the savanna, keep your eyes peeled for lounging lions and camouflaged leopards. This exhilarating adventure promises an unparalleled experience in the heart of Africa’s wilderness.',
    image: chobe,
  },
  {
    title: 'Victoria Falls Transfers',
    description:
      'Witness the awe-inspiring Victoria Falls on a thrilling day trip arranged by our expert concierge. Relax and take in the scenery as we handle all your transfers, border crossings, and logistics. Get up close to the mighty cascade, while knowing you can return to the comfort and luxury of our hotel by nightfall.',
    image: vicfalls,
  },
  {
    title: 'Livingstone Transfers',
    description:
      'Embark on a captivating day trip to Livingstone, Zambia, facilitated by our expert team. Relax and enjoy the ride as we arrange all transfers and border crossings. Immerse yourself in Livingstone’s rich history, from iconic landmarks to captivating museums, all while our staff ensures a seamless and unforgettable Zambian adventure. Return to our hotel feeling refreshed and enriched by this cultural exploration.',
    image: livingstone,
  },
];

export function Activities() {
  const navigate = useNavigate();
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">Activities & Experiences</h1> {/* SaddleBrown */}
          <p className="text-xl text-[#A0522D]">
            Rustiek Hotel, your idyllic escape in Kasane.
          </p> {/* Sienna */}
        </div>

        <div className="space-y-16">
          {activities.map((activity, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              } bg-white rounded-lg shadow-lg overflow-hidden`}
            >
              <div className="lg:w-1/2 h-80">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-[#8B4513] mb-3">{activity.title}</h2> {/* SaddleBrown */}
                <p className="text-[#A0522D] mb-6">{activity.description}</p> {/* Sienna */}
                <button
                  onClick={() => navigate('/contact')}
                  className="inline-block bg-[#8B4513] text-white px-6 py-2 rounded-md hover:bg-[#A0522D] transition duration-300 self-start"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
