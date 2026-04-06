import { useState, useEffect } from 'react';
import { ArrowRight, Wifi, Tv, Coffee, Bath, Utensils, ParkingMeter as Parking } from 'lucide-react';
import { Link } from 'react-router-dom';

const aFrame1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775481789/frame-1_qm1oov.jpg';
const aFrame2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775481814/frame-2_h2dzq1.jpg';
const aFrame3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775481830/frame-3_pbrgps.jpg';
const aFrame4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775481898/frame-4_r6tgkd.jpg';
const aFrame5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775481908/frame-5_eqstfw.jpg'; 

const executive1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482149/executive-1_n476c9.jpg';
const executive2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482171/executive-2_z6j0sp.jpg';

const standard1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482248/standard-1_yejn84.jpg';
const standard2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482261/standard-2_dbjpvl.jpg';
const standard3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482276/standard-3_dkvaqk.jpg';
const standard4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482303/standard-4_qbtqgo.jpg';

const floating1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482584/floating-1_tzykga.jpg';
const floating2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482585/floating-2_psuwsa.jpg';
const floating3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482594/floating-3_z77yl3.jpg';

const categorizedRooms = {
  'Floating Rooms': [
    {
      id: 14,
      name: 'Floating Room Paired',
      description: 'Unique room experience above water',
      extendedDescription: 'Step onto your shared terrace and be captivated by the breathtaking views of the Chobe River. This unique room is paired with another of its type - sharing the same platform: creating an intimate ambience perfect for 2 couples or a family. Witness mesmerizing sunrises and sunsets as the light dances across the water. This room features a king-size bed, perfect for a restful nights sleep. The en-suite bathroom features an open shower, providing a refreshing and invigorating experience. Our floating rooms combine the comfort of modern amenities with the tranquility of nature.',
      price: 2600,
      images: [floating1, floating2, floating3],
    },
    {
      id: 15,
      name: 'Floating Room Paired',
      description: 'Unique room experience above water',
      extendedDescription: 'Step onto your shared terrace and be captivated by the breathtaking views of the Chobe River. This unique room is paired with another of its type - sharing the same platform: creating an intimate ambience perfect for 2 couples or a family. Witness mesmerizing sunrises and sunsets as the light dances across the water. This room features a king-size bed, perfect for a restful nights sleep. The en-suite bathroom features an open shower, providing a refreshing and invigorating experience. Our floating rooms combine the comfort of modern amenities with the tranquility of nature.',
      price: 2600,
      images: [floating2, floating3, floating1],
    },
    {
      id: 16,
      name: 'Floating Room Stand-Alone',
      description: 'Unique room experience above water',
      extendedDescription: 'Step onto your private terrace and be captivated by the breathtaking views of the Chobe River.The stand-alone floating room provides privacy as you witness the mesmerizing sunrises and sunsets across the river. This room features a king-size bed, perfect for a restful night',
      price: 2600,
      images: [floating3, floating1, floating2],
    },
  ],
  'A-Frame Rooms': [
    {
      id: 1,
      name: 'A-Frame Presidential Room',
      description: 'Cozy wooden cabin with natural ambiance',
      extendedDescription: 'Upstairs: Find a cozy bedroom haven with a comfortable king-bed, inviting you to sink into slumber after a day of exploration. The en-suite bathroom features a serene bathtub, toilet, and basin, perfect for unwinding after a day of adventure. Downstairs: Descend the stairs to discover a large living area, complete with a kitchenette and dining area for whipping up light meals or enjoying a refreshing beverage. An open shower adds a touch of modern elegance to the space.Enjoy the serenity of nature...',
      price: 2080,
      images: [aFrame1, aFrame2, aFrame3],
    },
    {
      id: 2,
      name: 'A-Frame Queen En-Suite',
      description: 'Cozy wooden cabin with natural ambiance',
      extendedDescription: 'Upstairs: Find a cozy bedroom haven with a comfortable queen-size bed, inviting you to sink into slumber after a day of exploration. The en-suite bathroom features a serene bathtub, toilet, and basin, perfect for unwinding after a day of adventure. Downstairs: Descend the stairs to discover a charming living area, complete with a kitchenette for whipping up light meals or enjoying a refreshing beverage. An open shower adds a touch of modern elegance to the space.Enjoy the serenity of nature...',
      price: 2080,
      images: [aFrame2, aFrame3, aFrame4],
    },
    {
      id: 3,
      name: 'A-Frame Queen En-Suite',
      description: 'Cozy wooden cabin with natural ambiance',
      extendedDescription: 'Upstairs: Find a cozy bedroom haven with a comfortable queen-size bed, inviting you to sink into slumber after a day of exploration. The en-suite bathroom features a serene bathtub, toilet, and basin, perfect for unwinding after a day of adventure. Downstairs: Descend the stairs to discover a charming living area, complete with a kitchenette for whipping up light meals or enjoying a refreshing beverage. An open shower adds a touch of modern elegance to the space.Enjoy the serenity of nature...',
      price: 2080,
      images: [aFrame3, aFrame4, aFrame5], 
    },
    {
      id: 4,
      name: 'A-Frame King En-Suite',
      description: 'Cozy wooden cabin with natural ambiance',
      extendedDescription: 'Upstairs: Find a cozy bedroom haven with a luxurious super king-size bed, inviting you to sink into slumber after a day of exploration. The en-suite bathroom features a serene bathtub, toilet, and basin, perfect for unwinding after a day of adventure. Step out onto the balcony to embrace the humble atmosphere. Downstairs: Descend the stairs to discover a charming living area, complete with a kitchenette for whipping up light meals or enjoying a refreshing beverage. An open shower adds a touch of modern elegance to the space.Enjoy the serenity of nature...',
      price: 2080,
      images: [aFrame4, aFrame5, aFrame1], 
    },
    {
      id: 5,
      name: 'A-Frame King En-Suite',
      description: 'Cozy wooden cabin with natural ambiance',
      extendedDescription: 'Upstairs: Find a cozy bedroom haven with a luxurious super king-size bed, inviting you to sink into slumber after a day of exploration. The en-suite bathroom features a serene bathtub, toilet, and basin, perfect for unwinding after a day of adventure. Step out onto the balcony to embrace the humble atmosphere. Downstairs: Descend the stairs to discover a charming living area, complete with a kitchenette for whipping up light meals or enjoying a refreshing beverage. An open shower adds a touch of modern elegance to the space.Enjoy the serenity of nature...',
      price: 2080,
      images: [aFrame5, aFrame1, aFrame2], 
    },
  ],
  'Executive Rooms': [
    {
      id: 6,
      name: 'Executive Room Shower',
      description: 'Modern comfort with premium amenities',
      extendedDescription: 'For those seeking a luxurious single-story retreat, the executive en-suite room offers a perfect haven. This spacious room features a plush super king-size bed, perfect for a restful nights sleep. Unwind in Style: The en-suite bathroom features a modern open shower, providing a refreshing and invigorating experience. A dedicated dining area allows you to savour delicious meals in the comfort of your room.',
      price: 1680,
      images: [executive1, executive2],
    },
    {
      id: 7,
      name: 'Executive Room Bath Tub ',
      description: 'Modern comfort with premium amenities',
      extendedDescription: 'For those seeking a luxurious single-story retreat, the executive en-suite room offers a perfect haven. This spacious room features a plush super king-size bed, perfect for a restful nights sleep. Unwind in Style: The en-suite bathroom features a closed bathtub, providing a refreshing and invigorating experience.Our Executive Rooms provide a stylish...',
      price: 1680,
      images: [executive2, executive1],
    }
  ],
  'Standard Rooms': [
    {
      id: 9,
      name: 'Standard Twin Ensuite',
      description: 'Affordable room with essential comforts',
      extendedDescription: 'The standard room offers a comfortable and convenient haven. This charming space features 2 single beds and a dressing table, ideal for getting ready for a day of exploration. The en-suite bathroom features a convenient shower, ensuring a refreshing start to your day.Our Standard Rooms offer great value...',
      price: 1300,
      images: [standard2, standard3],
    },
    {
      id: 10,
      name: 'Standard Twin Ensuite',
      description: 'Affordable room with essential comforts',
      extendedDescription: 'The standard room offers a comfortable and convenient haven. This charming space features 2 single beds and a dressing table, ideal for getting ready for a day of exploration. The en-suite bathroom features a convenient shower, ensuring a refreshing start to your day.Our Standard Rooms offer great value...',
      price: 1300,
      images: [standard3, standard4],
    },
    {
      id: 11,
      name: 'Standard Double Ensuite',
      description: 'Affordable room with essential comforts',
      extendedDescription: 'The standard room offers a comfortable and convenient haven. This charming space features a queen-size bed and a dressing table, ideal for getting ready for a day of exploration. The en-suite bathroom features a convenient shower, ensuring a refreshing start to your day.Our Standard Rooms offer great value...',
      price: 1300,
      images: [standard4, standard1],
    },
    {
      id: 12,
      name: 'Standard Double Ensuite',
      description: 'Affordable room with essential comforts',
      extendedDescription: 'The standard room offers a comfortable and convenient haven. This charming space features a queen-size bed and a dressing table, ideal for getting ready for a day of exploration. The en-suite bathroom features a convenient shower, ensuring a refreshing start to your day.Our Standard Rooms offer great value...',
      price: 1300,
      images: [standard1, standard3],
    },
  ],
};

function RoomModal({ room, onClose }) {
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.id === 'overlay') onClose();
    };
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, [onClose]);

  return (
    <div
      id="overlay"
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
    >
      <div className="bg-white p-6 rounded-lg w-[90%] max-w-2xl shadow-xl relative z-50">
        <h2 className="text-xl font-bold mb-4 text-[#8B4513]">{room.name}</h2>
        <div className="relative">
          <img
            src={room.images[0]}
            alt={`Room preview`}
            className="w-full h-64 object-cover rounded-md"
          />
        </div>
        <div className="mt-4 text-[#4B4B4B]">
          <p>{room.extendedDescription}</p>
        </div>
        <div className="text-right mt-6">
          <Link
            to="/book"
            className="inline-block px-4 py-2 bg-[#8B4513] text-white rounded-md hover:bg-[#A0522D]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="py-16 bg-[#FAF3E0]">
      {selectedRoom && (
        <RoomModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">Luxury Accommodations</h1>
          <p className="text-xl text-[#4B4B4B] mb-12">
            Choose from our carefully curated selection of rooms and suites
          </p>
        </div>

        {Object.entries(categorizedRooms).map(([category, roomList]) => (
          <div key={category} className="mb-16">
            <h2 className="text-3xl font-semibold text-[#8B4513] mb-6">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {roomList.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300"
                  onClick={() => setSelectedRoom(room)}
                >
                  <div className="h-64 relative">
                    <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold text-[#2C2C2C] mb-2">{room.name}</h3>
                    <p className="text-[#4B4B4B] mb-6">{room.description}</p>
                    <div className="flex justify-center">
                      <span className="text-[#8B4513] text-sm font-medium">Tap to Preview</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#8B4513] mb-6">All Rooms Include</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[Wifi, Tv, Coffee, Bath, Utensils, Parking].map((Icon, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <Icon className="h-8 w-8 text-[#8B4513] mb-2" />
                <span className="text-sm text-[#4B4B4B]">
                  {['Free Wi-Fi', 'Smart TV', 'Coffee Maker', 'Luxury Bath', 'Room Service', 'Free Parking'][idx]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}