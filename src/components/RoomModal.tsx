import React from 'react';
import { X } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  images: string[];
  amenities: string[];
}

interface RoomModalProps {
  room: Room;
  onClose: () => void;
}

export const RoomModal: React.FC<RoomModalProps> = ({ room, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-4">
      <div className="bg-white rounded-lg overflow-hidden max-w-2xl w-full relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-700 hover:text-red-500"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">{room.name}</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {room.images.map((img, idx) => (
              <img key={idx} src={img} alt={`${room.name} ${idx + 1}`} className="rounded-lg h-40 object-cover w-full" />
            ))}
          </div>
          <p className="text-gray-700 mb-4">{room.description}</p>

          <h4 className="font-semibold text-gray-800 mb-2">Amenities</h4>
          <ul className="list-disc list-inside text-gray-600 mb-4">
            {room.amenities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="text-xl font-bold text-indigo-600">
            Price per Night: P{room.price}
          </div>
        </div>
      </div>
    </div>
  );
};
