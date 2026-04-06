import { Clock, MapPin, Phone, Star, Users } from 'lucide-react';
import resturantImage from '../assets/restaurant.jpg';
import restaurant1 from '../assets/restaurant1.jpg';
import restaurant2 from '../assets/restaurant2.jpg';
import restaurant3 from '../assets/restaurant3.jpg';
import restaurant4 from '../assets/restaurant4.jpg';
import restaurant5 from '../assets/restaurant5.jpg';
import restaurant6 from '../assets/restaurant6.jpg';
import restaurant7 from '../assets/restaurant7.jpg';
import restaurant8 from '../assets/restaurant8.jpg';
import restaurantMain from '../assets/restaurantMain.jpg';

export function Restaurant() {
  const galleryImages = [restaurant1, restaurant2, restaurant3, restaurant4];

  return (
    <div className="py-16 bg-[#fdfaf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1: Rustiek Restaurant */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#8B4513] mb-4 tracking-wide">Rustiek Restaurant</h1>
          <p className="text-xl text-[#8B4513]">An elegant dining experience at Rustiek Hotel</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img
              src={resturantImage}
              alt="Rustiek Restaurant interior"
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-[#8B4513] hover:text-[#A0522D] fill-current" />
              ))}
            </div>
            <h2 className="text-3xl font-semibold text-[#8B4513] mb-6">Refined Flavours, Timeless Ambience</h2>
            <p className="text-[#5a3922] mb-8 text-lg">
              Welcome to the Rustiek Restaurant, where global cuisine meets local charm. Curated by our executive chefs,
              every dish is crafted to perfection using premium ingredients, ensuring an unforgettable dining experience
              for every guest.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Info icon={<Clock />} label="Opening Hours" text="6:00 AM – 10:00 PM Daily" />
              <Info icon={<MapPin />} label="Location" text="Kasane, Botswana" />
              <Info icon={<Phone />} label="Reservations" text="+26771287788" />
              <Info icon={<Users />} label="Capacity" text="13 for RR, 200 for RGR" />
            </div>
          </div>
        </div>

        {/* Rustiek Restaurant Gallery */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-2">Explore Our Restaurant</h2>
          <p className="text-lg text-[#5a3922]">
            A visual journey through our restaurant’s warm ambiance and refined design
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {galleryImages.map((img, idx) => (
            <img
              key={`restaurant-${idx}`}
              src={img}
              alt={`Rustiek Restaurant view ${idx + 1}`}
              className="w-full h-64 object-cover rounded-xl shadow-md transition-transform hover:scale-105"
            />
          ))}
        </div>

        {/* Section 2: Riverside Garden Restaurant */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#8B4513] mb-4 tracking-wide">Riverside Garden Restaurant</h1>
          <p className="text-xl text-[#8B4513]">Open-air dining in a lush riverside setting</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-[#8B4513] hover:text-[#A0522D] fill-current" />
              ))}
            </div>
            <h2 className="text-3xl font-semibold text-[#8B4513] mb-6">Nature, Flavor & Atmosphere</h2>
            <p className="text-[#5a3922] mb-8 text-lg">
              Located along the peaceful Chobe River, our Riverside Garden is a charming outdoor retreat with lush greenery and a cozy bonfire area perfect for relaxation or stargazing. Enjoy a refreshing drink at the stylish cocktail bar or savor authentic Boma dinners with local cuisine and cultural dance performances, blending nature and hospitality seamlessly.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Info icon={<Clock />} label="Opening Hours" text="12:00 PM – 10:30 PM Daily" />
              <Info icon={<MapPin />} label="Location" text="Kasane Riverside Garden" />
              <Info icon={<Phone />} label="Reservations" text="+26771287788" />
              <Info icon={<Users />} label="Dress Code" text="Garden Smart" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={restaurantMain}
              alt="Riverside Garden Restaurant"
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Riverside Garden Gallery */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-2">Explore Riverside Garden</h2>
          <p className="text-lg text-[#5a3922]">
            Discover the serenity and elegance of dining by the river
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[restaurant5, restaurant6, restaurant7, restaurant8].map((img, idx) => (
            <img
              key={`riverside-${idx}`}
              src={img}
              alt={`Riverside Garden Restaurant view ${idx + 1}`}
              className="w-full h-64 object-cover rounded-xl shadow-md transition-transform hover:scale-105"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Info({ icon, label, text }: { icon: React.ReactNode; label: string; text: string }) {
  return (
    <div className="flex items-center">
      <div className="text-[#8B4513] mr-3">{icon}</div>
      <div>
        <h3 className="font-semibold text-[#8B4513]">{label}</h3>
        <p className="text-[#5a3922]">{text}</p>
      </div>
    </div>
  );
}
