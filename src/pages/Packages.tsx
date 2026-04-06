import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import livingstone from '../assets/livingstone.jpg';

export function Packages() {
  const navigate = useNavigate();
  const [open, setOpen] = useState('three');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', package: '3night', guests: '', arrival: '', departure: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F9F7F2] text-[#2D2D2D]">

      {/* HERO */}
      <div className="relative h-[80vh] w-full">
        <img 
        src="https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477380/chobe_ksp1ne.jpg" 
        className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience Chobe & Victoria Falls
          </h1>
          <button
            onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#B59E67] text-white px-8 py-3 rounded-md"
          >
            View Packages
          </button>
        </div>
      </div>

      {/* INTRO */}
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="text-xs uppercase tracking-widest text-[#B59E67] font-semibold mb-3">CHOOSE YOUR CHOBE & FALLS EXPERIENCE</p>
        <h2 className="text-4xl font-serif font-bold mb-6">Promotions &amp; Packages</h2>
        <p className="text-lg leading-relaxed mb-4">
          Discover the best of Kasane, Chobe National Park, and Victoria Falls through Rustiek Hotel's curated stay packages. Our experience packages combine luxury accommodation, safari adventures, river cruises, relaxation, and guided excursions into one seamless and memorable stay.
        </p>
        <p className="text-lg leading-relaxed">
          Whether you are visiting for wildlife, relaxation, or adventure, our packages are designed to give you the full Chobe and Victoria Falls experience while enjoying the comfort and riverside atmosphere of Rustiek Hotel.
        </p>
      </div>

      {/* PACKAGES */}
      <div id="packages" className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 pb-20">

        {/* 3 NIGHT */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
          <div className="bg-[#2F5D50] text-white text-center py-2 px-4">
            <p className="text-xs font-bold uppercase tracking-widest">3 Night – Chobe &amp; Victoria Falls Experience</p>
          </div>
          <img 
          src="https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775401588/falls_pgp3vg.png"
          className="h-52 w-full object-cover" 
          alt="Victoria Falls"
          />
          <div className="p-6">
            <h3 className="text-xl font-serif font-bold text-center mb-4">The Ultimate Cross-Border Adventure</h3>
            <div className="flex gap-6 items-start">
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-[#2D2D2D] mb-2">Package Highlights:</p>
                <ul className="text-sm space-y-2 text-gray-700">
                  <li className="flex items-center gap-2"><span>🌊</span> Full Day Victoria Falls Excursion</li>
                  <li className="flex items-center gap-2"><span>🚙</span> 6-hour Chobe Morning Game Drive</li>
                  <li className="flex items-center gap-2"><span>⛵</span> 3-hour Sunset Chobe River Cruise</li>
                  <li className="flex items-center gap-2"><span>🐊</span> Choice of Snake Park or Crocodile Farm</li>
                  <li className="flex items-center gap-2"><span>💆</span> Signature Riverside Massage</li>
                </ul>
              </div>
              <div className="text-right min-w-[110px]">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-3xl font-bold text-[#2D2D2D] leading-tight">$1040</p>
                <p className="text-[10px] uppercase text-gray-500 mb-2">Per Person</p>
                <p className="text-xs text-gray-500">Or</p>
                <p className="text-3xl font-bold text-[#2F5D50] leading-tight">$1600</p>
                <p className="text-[10px] uppercase text-gray-500">Per Couple Sharing</p>
              </div>
            </div>
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 w-full border-2 border-[#2F5D50] text-[#2F5D50] hover:bg-[#2F5D50] hover:text-white font-bold py-3 rounded-lg transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* 2 NIGHT */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
          <div className="bg-[#2F5D50] text-white text-center py-2 px-4">
            <p className="text-xs font-bold uppercase tracking-widest">2 Night – Chobe Safari &amp; Riverside Relaxation</p>
          </div>
          <img
          src="https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477642/elephants_arsqly.jpg" 
          className="h-52 w-full object-cover" 
          />
          <div className="p-6">
            <h3 className="text-xl font-serif font-bold text-center mb-4">A Perfect, Immersive Bush &amp; River Escape</h3>
            <div className="flex gap-6 items-start">
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-[#2D2D2D] mb-2">Package Highlights:</p>
                <ul className="text-sm space-y-2 text-gray-700">
                  <li className="flex items-center gap-2"><span>🚙</span> 6-hour Chobe Morning Game Drive</li>
                  <li className="flex items-center gap-2"><span>⛵</span> 3-hour Sunset Chobe River Cruise</li>
                  <li className="flex items-center gap-2"><span>🐊</span> Choice of Snake Park or Crocodile Farm</li>
                  <li className="flex items-center gap-2"><span>💆</span> Signature Riverside Massage</li>
                </ul>
              </div>
              <div className="text-right min-w-[110px]">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-3xl font-bold text-[#2D2D2D] leading-tight">$700</p>
                <p className="text-[10px] uppercase text-gray-500 mb-2">Per Person</p>
                <p className="text-xs text-gray-500">Or</p>
                <p className="text-3xl font-bold text-[#2F5D50] leading-tight">$1120</p>
                <p className="text-[10px] uppercase text-gray-500">Per Couple Sharing</p>
              </div>
            </div>
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 w-full border-2 border-[#2F5D50] text-[#2F5D50] hover:bg-[#2F5D50] hover:text-white font-bold py-3 rounded-lg transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      {/* OUR CURATED EXPERIENCES */}
      <div className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Curated Experiences</h2>
          <p className="text-lg leading-relaxed mb-4 text-gray-600">
            Discover the best of Kasane, Chobe National Park, and Victoria Falls through Rustiek Hotel's curated stay packages. Our experience packages combine luxury accommodation, safari adventures, river cruises, relaxation, and guided excursions into one seamless and memorable stay.
          </p>
          <p className="text-lg leading-relaxed text-gray-600">
            Whether you are visiting for wildlife, relaxation, or adventure, our packages are designed to give you the full Chobe and Victoria Falls experience while enjoying the comfort and riverside atmosphere of Rustiek Hotel.
          </p>
        </div>
      </div>

      {/* ACTIVITIES */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold text-center mb-4">Experiences Included in Our Packages</h2>
        <p className="text-center text-gray-600 mb-10">Every package is built around these signature Chobe experiences</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { img:"https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775401588/falls_pgp3vg.png",
              label: 'Victoria Falls Day Trip',
              desc: "A full-day guided excursion to one of the world's greatest natural wonders." 
            },
            { 
              img: "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775402570/lion_vi3be3.jpg", 
              label: 'Chobe Game Drive', 
              desc: 'A 6-hour morning game drive through Chobe National Park with expert guides.' 
            },
            { 
              img: "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775402086/boat_cugdrh.jpg", 
              label: 'Sunset Boat Cruise', 
              desc: 'A 3-hour cruise along the Chobe River at golden hour.' 
            },
            { 
              img: "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775401851/massage_j0fd1h.png",
              label: 'Riverside Massage', 
              desc: 'A signature massage experience alongside the Chobe River.' 
            },
            { 
              img: "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775402257/snake_cvtzae.jpg", 
              label: 'Snake Park or Croc Farm',
              desc: "A guided visit to one of Kasane's unique wildlife attractions." 
            },
           { 
            img: "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775402400/luxury_oyie9g.jpg", 
            label: 'Luxury Accommodation', 
            desc: 'Executive or A-Frame rooms with riverside views and premium comfort.' 
            },
          ].map((item, i) => (
            <div key={i} className="rounded-lg overflow-hidden shadow-md bg-white">
              <img src={item.img} className="h-48 w-full object-cover" />
              <div className="p-4">
                <p className="font-bold mb-1">{item.label}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ITINERARY */}
      <div className="max-w-5xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold mb-10 text-center">Itinerary Details</h2>

        <div className="border-b">
          <button
            onClick={() => setOpen(open === 'three' ? '' : 'three')}
            className="w-full flex justify-between py-4 font-semibold"
          >
            3 Night – Chobe & Victoria Falls Experience Package
            <span>{open === 'three' ? '-' : '+'}</span>
          </button>
          {open === 'three' && (
            <div className="pb-6 space-y-5 text-sm">
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">🛬 Day 1 – Arrival</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Arrival and check-in</li>
                  <li>• Lunch at Rustiek Hotel</li>
                  <li>• 3-hour Sunset Boat Cruise on the Chobe River</li>
                  <li>• Dinner at the hotel</li>
                </ul>
              </div>
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">🐘 Day 2 – Chobe Safari & Relaxation</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Breakfast</li>
                  <li>• 6-hour Morning Game Drive in Chobe National Park</li>
                  <li>• Lunch</li>
                  <li>• Choice between: Chobe Snake Park or Chobe Crocodile Farm</li>
                  <li>• Riverside Massage</li>
                  <li>• Dinner</li>
                </ul>
              </div>
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">🌊 Day 3 – Victoria Falls Day Trip</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Victoria Falls Day Trip (includes packed breakfast)</li>
                  <li>• Return to Kasane</li>
                  <li>• Dinner at Rustiek Hotel</li>
                </ul>
              </div>
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">✈️ Day 4 – Departure</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Breakfast</li>
                  <li>• Departure</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="border-b">
          <button
            onClick={() => setOpen(open === 'two' ? '' : 'two')}
            className="w-full flex justify-between py-4 font-semibold"
          >
            2 Night – Chobe Safari & Riverside Relaxation Package
            <span>{open === 'two' ? '-' : '+'}</span>
          </button>
          {open === 'two' && (
            <div className="pb-6 space-y-5 text-sm">
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">🛬 Day 1 – Arrival</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Arrival and check-in</li>
                  <li>• Lunch</li>
                  <li>• 3-hour Sunset Boat Cruise on the Chobe River</li>
                  <li>• Dinner</li>
                </ul>
              </div>
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">🐘 Day 2 – Chobe Experience</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• 6-hour Morning Game Drive in Chobe National Park (includes packed breakfast)</li>
                  <li>• Lunch</li>
                  <li>• Choice between: Chobe Snake Park or Chobe Crocodile Farm</li>
                  <li>• Riverside Massage</li>
                  <li>• Dinner</li>
                </ul>
              </div>
              <div className="border-l-4 border-[#B59E67] pl-4">
                <p className="font-bold text-base mb-1">✈️ Day 3 – Departure</p>
                <ul className="space-y-1 text-gray-700">
                  <li>• Breakfast</li>
                  <li>• Departure</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* WHAT'S INCLUDED */}
      <div className="bg-[#2F5D50] text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">What's Included in Both Packages</h2>
          <p className="text-center text-white/70 mb-10 text-sm">No hidden costs. Everything listed below is covered.</p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            {[
              'Luxury Accommodation (Executive Room or A-Frame Room)',
              'Breakfast daily',
              'Lunch and Dinner as per itinerary',
              'Chobe Game Drive',
              'Sunset Boat Cruise',
              'Chobe Snake Park or Chobe Crocodile Farm',
              'Riverside Massage',
              'Activity transfers where applicable',
              'Victoria Falls Day Trip (3-night package only)',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-[#B59E67] mt-0.5">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONFIRM YOUR STAY */}
      <div className="bg-[#F9F7F2] py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">Confirm Your Stay</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4 text-center">Accommodation Confirmation</p>
              <div className="flex gap-4">
                <div className="flex-1 bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                  <img 
                  src = "https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775400597/exec_y0jhka.jpg" 
                  className="w-full h-40 object-cover" 
                  alt="Executive Suite" 
                  />
                  <div className="p-3 text-center">
                    <p className="font-semibold text-sm text-[#2D2D2D]">Executive Suite</p>
                    <p className="text-xs text-gray-400 mt-0.5">Included in both packages</p>
                  </div>
                </div>
                <div className="flex-1 bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                  <img 
                  src="https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775399650/flot_wgydx7.png" 
                  className="w-full h-40 object-cover" 
                  alt="Flot" 
                />
                  <div className="p-3 text-center">
                    <p className="font-semibold text-sm text-[#2D2D2D]">A-Frame River View</p>
                    <p className="text-xs text-gray-400 mt-0.5">Included in both packages</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4 text-center">Pricing Confirmation</p>
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                <h3 className="text-base font-bold text-center mb-4 text-[#2D2D2D]">Package Pricing</h3>
                <div className="mb-4 pb-4 border-b border-gray-100">
                  <p className="text-sm text-gray-600 mb-1">3 NIGHT – Chobe &amp; Victoria Falls Experience</p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl font-bold text-[#2D2D2D]">$1040</span>
                    <span className="text-xs text-gray-500">per person</span>
                    <span className="text-gray-300 mx-1">|</span>
                    <span className="text-3xl font-bold text-[#2D2D2D]">$1600</span>
                    <span className="text-xs text-gray-500">per couple sharing</span>
                  </div>
                </div>
                <div className="mb-5">
                  <p className="text-sm text-gray-600 mb-1">2 NIGHT – Chobe Safari &amp; Riverside Relaxation</p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl font-bold text-[#2D2D2D]">$700</span>
                    <span className="text-xs text-gray-500">per person</span>
                    <span className="text-gray-300 mx-1">|</span>
                    <span className="text-3xl font-bold text-[#2D2D2D]">$1120</span>
                    <span className="text-xs text-gray-500">per couple sharing</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 bg-[#f0faf5] border border-[#2F5D50]/20 rounded-lg px-3 py-2">
                  <span className="text-[#2F5D50] mt-0.5">✅</span>
                  <p className="text-xs text-[#2F5D50] font-medium">
                    Included: All Meals, Activities, Transfers, Fees &amp; Signature Massage
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOOKING FORM */}
      <div id="booking" className="bg-[#F5F0E8] py-24 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-10">
            <h2 className="text-5xl font-serif font-bold text-[#2D2D2D] mb-2">Your Journey Begins</h2>
            <p className="text-lg text-[#2D2D2D]/60 font-light">Final Enquiries &amp; Bookings</p>
          </div>

          {submitted ? (
            <div className="text-center py-16">
              <p className="text-4xl font-serif font-bold text-[#B59E67] mb-3 uppercase tracking-widest">Thank You</p>
              <p className="text-[#2D2D2D]/70 text-lg">Thank you for choosing Rustiek Hotel. Your Chobe adventure is just moments away.</p>
            </div>
          ) : (
            <div className="bg-white/80 border border-[#C8B98A]/40 rounded-2xl p-8 shadow-lg">

              {/* Form title */}
              <h3 className="text-center text-sm font-bold uppercase tracking-widest text-[#2D2D2D] mb-8">
                Enquiry Form
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Row 1: Name, Email, Phone */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Full Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Email Address</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleFormChange}
                      required
                      type="email"
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Phone Number</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleFormChange}
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    />
                  </div>
                </div>

                {/* Row 2: Arrival, Departure, Package, Guest Type */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Arrival Date</label>
                    <input
                      name="arrival"
                      value={form.arrival}
                      onChange={handleFormChange}
                      type="date"
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Departure Date</label>
                    <input
                      name="departure"
                      value={form.departure}
                      onChange={handleFormChange}
                      type="date"
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Package Choice</label>
                    <select
                      name="package"
                      value={form.package}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    >
                      <option value="3night">3 NIGHT Chobe &amp; Victoria Falls</option>
                      <option value="2night">2 NIGHT Chobe Safari &amp; Relaxation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Guest Type</label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67]"
                    >
                      <option value="" disabled>Select</option>
                      <option value="single">Per Person</option>
                      <option value="couple">Couple Sharing</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Special Requests */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#2D2D2D] mb-1">Special Requests / Questions</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleFormChange}
                    rows={4}
                    className="w-full bg-white border border-[#C8B98A]/60 rounded px-3 py-2 text-sm text-[#2D2D2D] focus:outline-none focus:border-[#B59E67] resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-[#B59E67] hover:bg-[#9d8450] text-white font-bold py-4 rounded-lg transition-colors duration-200 uppercase tracking-widest text-sm"
                >
                  Send My Enquiry
                </button>

                {/* Trust line */}
                <p className="text-center text-xs text-[#2D2D2D]/50">
                  🔒 Secure Enquiry &nbsp;|&nbsp; Your details are never shared. &nbsp;|&nbsp; Response within 24 hours.
                </p>

                {/* WhatsApp & Call */}
                <div className="flex justify-center gap-8 text-sm text-[#2D2D2D]/70">
                  <a href="https://wa.me/26775657083" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#B59E67] transition-colors">
                    <span>💬</span> WhatsApp Us
                  </a>
                  <a href="tel:+26775657083" className="flex items-center gap-2 hover:text-[#B59E67] transition-colors">
                    <span>📞</span> Call Us
                  </a>
                </div>

              </form>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}