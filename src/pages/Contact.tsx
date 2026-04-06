import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <div className="bg-gray-50">
      {/* Main Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-saddle-brown mb-4">Contact Us</h1>
          <p className="text-xl text-sienna">We're here to assist you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-saddle-brown mb-6">Get in Touch</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-saddle-brown mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-saddle-brown focus:border-saddle-brown"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-saddle-brown mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-saddle-brown focus:border-saddle-brown"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-saddle-brown mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-saddle-brown focus:border-saddle-brown"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-saddle-brown mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-saddle-brown focus:border-saddle-brown"
                  placeholder="Your message here..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-saddle-brown text-white py-2 px-4 rounded-md hover:bg-sienna transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-saddle-brown mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-saddle-brown mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-saddle-brown">Address</h3>
                    <p className="text-sienna">
                      Rustiek Hotel<br />
                      P.O Box 1106, Kasane, Botswana<br />
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-saddle-brown mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-saddle-brown">Phone</h3>
                    <p className="text-sienna">
                      Front Desk: +267 62 401 68<br />
                      Reservations: +267 71 287 788
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-saddle-brown mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-saddle-brown">Email</h3>
                    <p className="text-sienna">reservations@rustiekhotel.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-saddle-brown mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-saddle-brown">Hours</h3>
                    <p className="text-sienna">
                      Front Desk: 24/7<br />
                      Reservations: Mon-Sun 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Map */}
      <div className="w-full">
        <iframe
          title="Rustiek Hotel Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.720080636175!2d25.144348521401675!3d-17.804847988224616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x195a9dc15ad3dee9%3A0x82175df6c18a77c5!2sRustiek%20Hotel!5e0!3m2!1sen!2sbw!4v1744522966607!5m2!1sen!2sbw"
          className="w-full h-[500px] border-t-4 border-saddle-brown"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
