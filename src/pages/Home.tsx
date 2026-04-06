import { Bed, Utensils, Wine, Award, Heart } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';

import { Link } from 'react-router-dom';

const hero1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775478145/hero1_utibrj.jpg';
const hero2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775478142/hero2_a4ovg8.jpg';
const hero3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775478139/hero3_zziool.jpg';

const activity1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477642/elephants_arsqly.jpg';
const activity2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477380/chobe_ksp1ne.jpg';
const activity3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775477661/livingstone_ozruqu.jpg';
const activity4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479549/vicfalls_timvmq.jpg';

const gallery1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479041/home-gallery-01_cveeq3.jpg';
const gallery2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479041/home-gallery-02_bsyutl.jpg';
const gallery3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479043/home-gallery-03_ul7cnn.jpg';
const gallery4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479042/home-gallery-04_zejphv.jpg';
const gallery5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775479043/home-gallery-05_fpykjd.jpg';
const gallery6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775400597/exec_y0jhka.jpg';

export function Home() {

  return (
    <div className="relative">

      {/* Hero Carousel */}
      <div className="h-[90vh] relative">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation]}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          navigation
          effect="fade"
          preloadImages={false}
          lazy={{ loadPrevNext: false }}
          speed={400}
          watchSlidesProgress
          className="h-full"
        >
          {[hero1, hero2, hero3].map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="h-[90vh] bg-cover bg-center relative"
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Hero Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl leading-tight">
            A-FRAME YOUR DREAMS
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-4 drop-shadow-lg font-light">
            Float Above the Ordinary
          </p>
          <p className="text-lg md:text-xl text-white mb-10 max-w-3xl drop-shadow-lg">
            Experience riverside luxury on the banks of the Chobe River in Kasane, Botswana
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/packages"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-[#B59E67] hover:bg-[#9d8450] text-white font-semibold py-4 px-10 rounded-lg shadow-lg transition duration-300 transform hover:scale-105"
            >
              View Packages
            </Link>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="border-2 border-white text-white hover:bg-white hover:text-[#B59E67] font-semibold py-4 px-10 rounded-lg transition duration-300"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <section className="bg-[#F9F7F2] py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-serif font-bold text-[#2D2D2D] mb-4">Welcome to Rustiek</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#B59E67] to-transparent mx-auto mb-8" />
            <p className="text-xl text-[#5e3e28] font-light">
              Where Luxury Meets Nature on the Chobe River
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-lg text-[#5e3e28] leading-8 mb-6">
                Rustiek Hotel is an intimate riverside sanctuary nestled on the banks of the <span className="font-semibold">Chobe River</span> in Kasane, Botswana. Our thoughtfully designed 16-room property offers a perfect balance of luxury comfort and natural immersion.
              </p>
              <p className="text-lg text-[#5e3e28] leading-8 mb-6">
                Step directly from your accommodation onto a private walkway leading to the water's edge. Witness world-class wildlife, breathtaking sunsets, and the timeless rhythms of African nature. Each day brings new adventures and unforgettable moments.
              </p>
              <p className="text-lg text-[#5e3e28] leading-8">
                We specialize in curated experiences combining safari adventures, river cruises, fine dining, and warm hospitality that creates lasting memories.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition">
                <Award className="h-12 w-12 text-[#B59E67] mx-auto mb-4" />
                <h4 className="font-semibold text-[#2D2D2D] mb-2">Award Winning</h4>
                <p className="text-sm text-[#5e3e28]">Recognized for excellence</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition">
                <Heart className="h-12 w-12 text-[#B59E67] mx-auto mb-4" />
                <h4 className="font-semibold text-[#2D2D2D] mb-2">Guest Love</h4>
                <p className="text-sm text-[#5e3e28]">5-star rated stays</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/packages"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-[#B59E67] hover:bg-[#9d8450] text-white font-semibold py-3 px-10 rounded-lg shadow-md transition duration-300 transform hover:scale-105"
            >
              Explore Packages
            </Link>
            <Link
              to="/rooms"
              onClick={() => window.scrollTo(0, 0)}
              className="border-2 border-[#B59E67] text-[#B59E67] hover:bg-[#B59E67] hover:text-white font-semibold py-3 px-10 rounded-lg transition duration-300"
            >
              View Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-[#2D2D2D] mb-4">Why Choose Rustiek?</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#B59E67] to-transparent mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Bed, title: 'Luxurious Rooms', desc: 'Beautifully designed A-frames and Executive Suites with river views and modern comforts' },
              { icon: Utensils, title: 'Fine Dining', desc: 'Award-winning cuisine prepared by master chefs using fresh, local ingredients' },
              { icon: Wine, title: 'Premium Bar', desc: 'Carefully curated selection of wines, spirits, and craft cocktails' },
            ].map((feature, i) => (
              <div key={i} className="bg-[#F9F7F2] p-10 rounded-xl hover:shadow-xl transition transform hover:scale-105">
                <feature.icon className="h-16 w-16 text-[#B59E67] mb-4" />
                <h3 className="text-2xl font-serif font-bold text-[#2D2D2D] mb-3">{feature.title}</h3>
                <p className="text-[#5e3e28] text-lg leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="bg-[#F9F7F2] py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-[#2D2D2D] mb-4">Adventures Await</h2>
            <p className="text-xl text-[#5e3e28] max-w-3xl mx-auto">
              From thrilling game drives in Chobe National Park to serene sunset cruises on the Chobe River, discover unforgettable African experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { img: activity1, title: 'Game Drives', desc: 'Wildlife encounters' },
              { img: activity2, title: 'Boat Cruises', desc: 'River experiences' },
              { img: activity3, title: 'Livingstone', desc: 'Day trips' },
              { img: activity4, title: 'Victoria Falls', desc: 'Adventure tours' },
            ].map((activity, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-lg group hover:shadow-2xl transition transform hover:scale-105">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={activity.img}
                    alt={activity.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-semibold">{activity.title}</h3>
                    <p className="text-sm opacity-90">{activity.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/activities"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-[#B59E67] hover:bg-[#9d8450] text-white font-semibold py-4 px-10 rounded-lg shadow-lg transition duration-300"
            >
              Explore All Activities
            </Link>
          </div>
        </div>
      </section>

      {/* Signature Moments */}
      <section className="bg-white py-28 px-6" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 800px' }}>
        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-30px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
          .animate-scaleIn { animation: scaleIn 0.8s ease-out forwards; }
          .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
          .moment-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); will-change: transform; transform: translateZ(0); }
          .moment-card:hover { transform: translateY(-8px) translateZ(0); }
        `}</style>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-serif font-bold text-[#2D2D2D] mb-4 animate-fadeInUp">Signature Moments at Rustiek</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#B59E67] to-transparent mx-auto mb-6 animate-scaleIn" />
            <p className="text-xl text-[#5e3e28] max-w-2xl mx-auto animate-slideInLeft">
              Discover the essence of riverside luxury through our curated spaces and unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: gallery1, title: 'Riverside Serenity', desc: 'Wake to the gentle sounds of the Chobe River from your private sanctuary', delay: '0s' },
              { img: activity1, title: 'Wildlife Encounters', desc: "Witness Africa's magnificent creatures in their natural habitat", delay: '0.1s' },
              { img: gallery2, title: 'Luxury Comfort', desc: 'Beautifully appointed suites designed for your ultimate relaxation', delay: '0.2s' },
              { img: activity2, title: 'River Adventures', desc: 'Explore the Chobe River with expert guides and golden hour sunsets', delay: '0.3s' },
              { img: gallery6, title: 'Culinary Excellence', desc: 'Indulge in exquisite cuisine crafted with passion and local flavors', delay: '0.4s' },
              { img: gallery3, title: "Nature's Palette", desc: "Immerse yourself in the unspoiled beauty of Botswana's wilderness", delay: '0.5s' },
            ].map((moment, i) => (
              <div
                key={i}
                className="moment-card bg-[#F9F7F2] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl group animate-fadeInUp"
                style={{ animationDelay: moment.delay }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={moment.img}
                    alt={moment.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-[#2D2D2D] mb-2 transition group-hover:text-amber-600">{moment.title}</h3>
                  <p className="text-[#5e3e28] text-sm leading-relaxed">{moment.desc}</p>
                  <div className="mt-4 pt-4 border-t border-[#E8E0D5]">
                    <div className="flex gap-1">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="h-1 w-1 rounded-full bg-[#B59E67] opacity-60" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              to="/packages"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-block bg-[#B59E67] hover:bg-[#9d8450] text-white font-semibold py-4 px-12 rounded-lg shadow-lg transition duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-28 px-6 bg-white" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-[#2D2D2D] mb-4">Gallery</h2>
            <p className="text-xl text-[#5e3e28]">A visual journey through Rustiek</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[gallery1, gallery2, gallery3, gallery4, gallery5, gallery6].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105" style={{ willChange: 'transform', transform: 'translateZ(0)' }}>
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#B59E67] py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-white mb-6">Ready for Your Rustiek Experience?</h2>
          <p className="text-xl text-white mb-10 opacity-90">
            Book your stay today and discover why guests fall in love with Rustiek Hotel
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/packages"
              onClick={() => window.scrollTo(0, 0)}
              className="bg-white text-[#B59E67] hover:bg-[#F9F7F2] font-semibold py-4 px-10 rounded-lg shadow-lg transition duration-300"
            >
              View Our Packages
            </Link>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="border-2 border-white text-white hover:bg-white hover:text-[#B59E67] font-semibold py-4 px-10 rounded-lg transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}