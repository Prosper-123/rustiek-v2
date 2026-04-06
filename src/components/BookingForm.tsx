import { useState, useEffect } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    guestName: '',
    nationality: '',
    idOrPassport: '',
    organization: '',
    address: '',
    telephone: '',
    email: '',
    arrivalDate: '',
    departureDate: '',
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://rustiekbackend.vercel.app/api/book', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setMessage('Thank you for your booking! We will reach out to you shortly to confirm your details.');
        setFormData({
          guestName: '',
          nationality: '',
          idOrPassport: '',
          organization: '',
          address: '',
          telephone: '',
          email: '',
          arrivalDate: '',
          departureDate: '',
        });
      } else {
        setMessage('Something went wrong. Please try again or contact us directly.');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      setMessage('An error occurred while submitting your booking. Please try again later.');
    }

    setTimeout(() => {
      setMessage('');
    }, 5000);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-center text-saddle-brown mb-6">Booking Form</h2>
      <p className="text-lg text-center text-gray-600 mb-4">
        Please fill out the form below, and we will reach out to you shortly to confirm your booking.
      </p>

      {message && <div className="text-green-600 text-center mb-4">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">
                Guest Name
              </label>
              <input
                type="text"
                id="guestName"
                name="guestName"
                value={formData.guestName}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>

            <div>
              <label htmlFor="nationality" className="block text-sm font-medium text-gray-700">
                Nationality
              </label>
              <input
                type="text"
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="idOrPassport" className="block text-sm font-medium text-gray-700">
                Botswana ID or Passport No
              </label>
              <input
                type="text"
                id="idOrPassport"
                name="idOrPassport"
                value={formData.idOrPassport}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>

            <div>
              <label htmlFor="organization" className="block text-sm font-medium text-gray-700">
                Organization
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="telephone" className="block text-sm font-medium text-gray-700">
                Telephone
              </label>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="arrivalDate" className="block text-sm font-medium text-gray-700">
                Arrival Date
              </label>
              <input
                type="date"
                id="arrivalDate"
                name="arrivalDate"
                value={formData.arrivalDate}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>

            <div>
              <label htmlFor="departureDate" className="block text-sm font-medium text-gray-700">
                Departure Date
              </label>
              <input
                type="date"
                id="departureDate"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-2 border border-sienna rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saddle-brown"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-saddle-brown text-white font-bold rounded-lg hover:bg-sienna focus:outline-none focus:ring-2 focus:ring-saddle-brown"
            >
              Submit Booking Request
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
