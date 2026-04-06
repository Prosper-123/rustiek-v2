import { useState } from 'react';
import premises900 from '../assets/premises900.jpg';
import premises901 from '../assets/premises901.jpg';
import premises902 from '../assets/premises902.jpg';

import frame1 from '../assets/A-FRAME/frame1.jpg';
import frame2 from '../assets/A-FRAME/frame2.jpg';
import frame3 from '../assets/A-FRAME/frame3.jpg';
import frame4 from '../assets/A-FRAME/frame4.jpg';
import frame5 from '../assets/A-FRAME/frame5.jpg';
import frame6 from '../assets/A-FRAME/frame6.jpg';
import frame7 from '../assets/A-FRAME/frame7.jpg';
import frame8 from '../assets/A-FRAME/frame8.jpg';
import frame9 from '../assets/A-FRAME/frame9.jpg';
import frame10 from '../assets/A-FRAME/frame10.jpg';
import frame11 from '../assets/A-FRAME/frame11.jpg';

import executive1 from '../assets/EXECUTIVE ROOM/executive1.jpg';
import executive2 from '../assets/EXECUTIVE ROOM/executive2.jpg';
import executive3 from '../assets/EXECUTIVE ROOM/executive3.jpg';
import executive4 from '../assets/EXECUTIVE ROOM/executive4.jpg';
import executive5 from '../assets/EXECUTIVE ROOM/executive5.jpg';
import executive6 from '../assets/EXECUTIVE ROOM/executive6.jpg';
import executive7 from '../assets/EXECUTIVE ROOM/executive7.jpg';
import executive8 from '../assets/EXECUTIVE ROOM/executive8.jpg';
import executive9 from '../assets/EXECUTIVE ROOM/executive9.jpg';
import executive10 from '../assets/EXECUTIVE ROOM/executive10.jpg';
import executive11 from '../assets/EXECUTIVE ROOM/executive11.jpg';

import floating1 from '../assets/FLOATING ROOMS/floating1.jpg';
import floating2 from '../assets/FLOATING ROOMS/floating2.jpg';
import floating3 from '../assets/FLOATING ROOMS/floating3.jpg';
import floating4 from '../assets/FLOATING ROOMS/floating4.jpg';
import floating5 from '../assets/FLOATING ROOMS/floating5.jpg';
import floating6 from '../assets/FLOATING ROOMS/floating6.jpg';
import floating7 from '../assets/FLOATING ROOMS/floating7.jpg';

import premises1 from '../assets/PREMISES/premises1.jpg';
import premises2 from '../assets/PREMISES/premises2.jpg';
import premises3 from '../assets/PREMISES/premises3.jpg';
import premises4 from '../assets/PREMISES/premises4.jpg';
import premises5 from '../assets/PREMISES/premises5.jpg';
import premises6 from '../assets/PREMISES/premises6.jpg';
import premises7 from '../assets/PREMISES/premises7.jpg';
import premises8 from '../assets/PREMISES/premises8.jpg';
import premises9 from '../assets/PREMISES/premises9.jpg';
import premises10 from '../assets/PREMISES/premises10.jpg';
import premises11 from '../assets/PREMISES/premises11.jpg';
import premises12 from '../assets/PREMISES/premises12.jpg';
import premises13 from '../assets/PREMISES/premises13.jpg';

import standard1 from '../assets/STANDARD ROOMS/standard1.jpg';
import standard2 from '../assets/STANDARD ROOMS/standard2.jpg';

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
