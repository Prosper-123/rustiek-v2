import { Wine, Clock, MapPin, Phone } from 'lucide-react';
const barImage = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482880/bar_wfajp4.jpg';
const bar1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482874/bar1_bo7o9d.jpg';
const bar2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482883/bar2_uesu16.jpg';
const bar3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482941/bar3_whpsiz.jpg';
const bar4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482895/bar4_spw8lh.jpg';
const barMain = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482904/barMain_rpf7cj.jpg';
const bar5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482947/bar5_uwjgyq.jpg';
const bar6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482917/bar6_jhlqgj.jpg';
const bar7 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482921/bar7_dibbw4.jpg';
const bar8 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775482900/bar8_p64fwb.jpg';

export function Bar() {
  return (
    <div className="py-16 bg-gradient-to-br from-[#fefae0] via-[#fdf6e3] to-[#fffaf0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1: Sky Lounge */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">The Sky Lounge</h1>
          <p className="text-xl text-[#5c4033]">Experience sophisticated ambiance and crafted cocktails</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img
              src={barImage}
              alt="Bar interior"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Welcome to Sophistication</h2>
            <p className="text-[#5c4033] mb-8">
              Perched on the top floor with panoramic city views, our Sky Lounge offers an unparalleled drinking experience.
              Our master mixologists craft exceptional cocktails using premium spirits and fresh ingredients.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Info icon={<Clock />} label="Hours" text="6:00 AM - 10:00 PM" />
              <Info icon={<MapPin />} label="Location" text="Kasane, Botswana" />
              <Info icon={<Phone />} label="Reservations" text="+26771287788" />
              <Info icon={<Wine />} label="Capacity" text="13 for RR, 200 for RGR" />
            </div>
          </div>
        </div>

        {/* Sky Lounge Gallery */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Explore Our Lounge</h2>
          <p className="text-[#5c4033] mb-6">A visual journey through our bar’s vibrant atmosphere and elegant design</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[bar1, bar2, bar3, bar4].map((img, idx) => (
            <img
              key={`sky-${idx}`}
              src={img}
              alt={`Sky Lounge view ${idx + 1}`}
              className="rounded-xl shadow-md w-full h-64 object-cover transition-transform hover:scale-105 duration-300"
            />
          ))}
        </div>

        {/* Section 2: Riverside Bar */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">Riverside Bar</h1>
          <p className="text-xl text-[#5c4033]">Enjoy refreshing cocktails surrounded by natural beauty</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Relax by the Water</h2>
            <p className="text-[#5c4033] mb-8">
              Set alongside the tranquil riverbanks, the Riverside Bar is the perfect escape for a laid-back afternoon or romantic evening.
              Sip on handcrafted cocktails while enjoying the lush garden views and soothing sounds of nature.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Info icon={<Clock />} label="Hours" text="12:00 PM - 11:00 PM" />
              <Info icon={<MapPin />} label="Location" text="Kasane Riverside" />
              <Info icon={<Phone />} label="Reservations" text="+26771287788" />
              <Info icon={<Wine />} label="Dress Code" text="Casual Chic" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={barMain}
              alt="Riverside Bar"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Riverside Bar Gallery */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Explore Riverside Bar</h2>
          <p className="text-[#5c4033] mb-6">Capture the charm and calm of our riverside haven</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[bar5, bar6, bar7, bar8].map((img, idx) => (
            <img
              key={`riverside-${idx}`}
              src={img}
              alt={`Riverside Bar view ${idx + 1}`}
              className="rounded-xl shadow-md w-full h-64 object-cover transition-transform hover:scale-105 duration-300"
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
        <p className="text-[#5c4033]">{text}</p>
      </div>
    </div>
  );
}
