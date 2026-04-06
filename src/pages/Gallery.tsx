import { useState } from 'react';
const premises900 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485107/premises900_rumr28.jpg';
const premises901 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485125/premises901_zvanvz.jpg';
const premises902 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485143/premises902_a4rgkk.jpg';

const frame1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484286/frame1_jlwr9i.jpg';
const frame2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484289/frame2_u0pycb.jpg';
const frame3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484301/frame3_enupmw.jpg';
const frame4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484362/frame4_hq1p69.jpg';
const frame5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484768/frame5_t1r2l2.jpg';
const frame6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484358/frame6_hk7wvf.jpg';
const frame7 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484304/frame7_z8tpwt.jpg';
const frame8 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484772/frame8_qryhim.jpg';
const frame9 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484774/frame9_if5d1j.jpg';
const frame10 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484370/frame10_ncqgck.jpg';
const frame11 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775484782/frame11_svsosm.jpg';

const executive1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485629/executive1_ncoy6t.jpg';
const executive2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485619/executive2_by0iav.jpg';
const executive3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485620/executive3_x5nw1f.jpg';
const executive4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485606/executive4_utdg9r.jpg';
const executive5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485606/executive5_nk0iwu.jpg';
const executive6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485505/executive6_clnxhy.jpg';
const executive7 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485509/executive7_r6iyyp.jpg';
const executive8 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485490/executive8_w1awrs.jpg';
const executive9 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485480/executive9_owxefy.jpg';
const executive10 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485371/executive10_sozcj2.jpg';
const executive11 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775485623/executive11_zsnk5f.jpg';

const floating1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486057/floating1_i9us0y.jpg';
const floating2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486085/floating2_ioktwl.jpg';
const floating3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486063/floating3_yqv9zn.jpg';
const floating4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486075/floating4_ufitjm.jpg';
const floating5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486071/floating5_f3tk0u.jpg';
const floating6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486079/floating6_hpoyv4.jpg';
const floating7 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486082/floating7_sywspw.jpg';

const premises1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486462/premises1_rqq104.jpg';
const premises2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486458/premises2_mv7o7q.jpg';
const premises3 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486679/premises3_sgdnou.jpg';
const premises4 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486441/premises4_ksqsrx.jpg';
const premises5 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486452/premises5_y4av12.jpg';
const premises6 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486473/premises6_vkkk0f.jpg';
const premises7 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486446/premises7_caatxa.jpg';
const premises8 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486339/premises8_brey9p.jpg';
const premises9 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486407/premises9_rf4mub.jpg';
const premises10 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486397/premises10_nbhsuz.jpg';
const premises11 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775486392/premises11_gvlt9h.jpg';
const premises12 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775487032/premises12_fsbzi4.jpg';
const premises13 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775487045/premises13_ly8egw.jpg';

const standard1 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775487134/standard1_cvuhtk.jpg';
const standard2 = 'https://res.cloudinary.com/dvfky6upl/image/upload/q_auto/f_auto/v1775487145/standard2_rx6zsa.jpg';

const allImages = [
  // A Frame Rooms
  { url: frame1, title: 'A Frame Preview 1', category: 'A Frame Rooms' },
  { url: frame2, title: 'A Frame Preview 2', category: 'A Frame Rooms' },
  { url: frame3, title: 'A Frame Preview 3', category: 'A Frame Rooms' },
  { url: frame4, title: 'A Frame Preview 4', category: 'A Frame Rooms' },
  { url: frame5, title: 'A Frame Preview 5', category: 'A Frame Rooms' },
  { url: frame6, title: 'A Frame Preview 6', category: 'A Frame Rooms' },
  { url: frame7, title: 'A Frame Preview 7', category: 'A Frame Rooms' },
  { url: frame8, title: 'A Frame Preview 8', category: 'A Frame Rooms' },
  { url: frame9, title: 'A Frame Preview 9', category: 'A Frame Rooms' },
  { url: frame10, title: 'A Frame Preview 10', category: 'A Frame Rooms' },
  { url: frame11, title: 'A Frame Preview 11', category: 'A Frame Rooms' },

  // Executive Rooms
  { url: executive1, title: 'Executive Room Preview 1', category: 'Executive Rooms' },
  { url: executive2, title: 'Executive Room Preview 2', category: 'Executive Rooms' },
  { url: executive3, title: 'Executive Room Preview 3', category: 'Executive Rooms' },
  { url: executive4, title: 'Executive Room Preview 4', category: 'Executive Rooms' },
  { url: executive5, title: 'Executive Room Preview 5', category: 'Executive Rooms' },
  { url: executive6, title: 'Executive Room Preview 6', category: 'Executive Rooms' },
  { url: executive7, title: 'Executive Room Preview 7', category: 'Executive Rooms' },
  { url: executive8, title: 'Executive Room Preview 8', category: 'Executive Rooms' },
  { url: executive9, title: 'Executive Room Preview 9', category: 'Executive Rooms' },
  { url: executive10, title: 'Executive Room Preview 10', category: 'Executive Rooms' },
  { url: executive11, title: 'Executive Room Preview 11', category: 'Executive Rooms' },

  // Floating Rooms
  { url: floating1, title: 'Floating Room Preview 1', category: 'Floating Rooms' },
  { url: floating2, title: 'Floating Room Preview 2', category: 'Floating Rooms' },
  { url: floating3, title: 'Floating Room Preview 3', category: 'Floating Rooms' },
  { url: floating4, title: 'Floating Room Preview 4', category: 'Floating Rooms' },
  { url: floating5, title: 'Floating Room Preview 5', category: 'Floating Rooms' },
  { url: floating6, title: 'Floating Room Preview 6', category: 'Floating Rooms' },
  { url: floating7, title: 'Floating Room Preview 7', category: 'Floating Rooms' },

  // Premises
  { url: premises1, title: 'Premises View 1', category: 'Premises' },
  { url: premises2, title: 'Premises View 2', category: 'Premises' },
  { url: premises3, title: 'Premises View 3', category: 'Premises' },
  { url: premises4, title: 'Premises View 4', category: 'Premises' },
  { url: premises5, title: 'Premises View 5', category: 'Premises' },
  { url: premises6, title: 'Premises View 6', category: 'Premises' },
  { url: premises7, title: 'Premises View 7', category: 'Premises' },
  { url: premises8, title: 'Premises View 8', category: 'Premises' },
  { url: premises9, title: 'Premises View 9', category: 'Premises' },
  { url: premises10, title: 'Premises View 10', category: 'Premises' },
  { url: premises11, title: 'Premises View 11', category: 'Premises' },
  { url: premises12, title: 'Premises View 12', category: 'Premises' },
  { url: premises13, title: 'Premises View 13', category: 'Premises' },

  // Standard Rooms
  { url: standard1, title: 'Standard Room Preview 1', category: 'Standard Rooms' },
  { url: standard2, title: 'Standard Room Preview 2', category: 'Standard Rooms' },

  // Pool (keep all images here)
  { url:premises900, title: 'Pool View 1', category: 'Pool' },
  { url:premises901, title: 'Pool View 2', category: 'Pool' },
  { url:premises902, title: 'Pool View 3', category: 'Pool' },
];

const categories = [
  'A Frame Rooms',
  'Executive Rooms',
  'Floating Rooms',
  'Premises',
  'Standard Rooms',
  'Pool',
];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Pool');

  const filteredImages = allImages.filter(
    (img) => img.category === selectedCategory
  );

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#8B4513] mb-4">Photo Gallery</h1>
          <p className="text-xl text-[#A0522D]">Experience the luxury through our lens</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#8B4513] text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-[#DEB887]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-80 object-cover transform transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-6">
                  <span className="text-[#A0522D] text-sm font-medium mb-2">{image.category}</span>
                  <h3 className="text-white text-xl font-semibold">{image.title}</h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-600 mt-10">
            No images available for this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
