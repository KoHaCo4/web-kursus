import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Tentang Kami", href: "#about" },
    { name: "Program", href: "#programs" },
    { name: "Testimoni", href: "#testimonials" },
    { name: "Kontak", href: "#contact" },
  ];

  const socialMedia = [
    {
      icon: <FaFacebookF className="w-4 h-4" />,
      href: "https://facebook.com/lingualearncourse",
      name: "Facebook",
    },
    {
      icon: <FaInstagram className="w-4 h-4" />,
      href: "https://instagram.com/lingualearncourse",
      name: "Instagram",
    },
    {
      icon: <FaWhatsapp className="w-4 h-4" />,
      href: "https://wa.me/6281234567890",
      name: "WhatsApp",
    },
  ];

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="w-4 h-4" />,
      text: "Jl. Kyai H. Ahmad Dahlan No.12, Pati Wetan/Dosoman, Pati Wetan, Kec. Pati, Kabupaten Pati, Jawa Tengah 59119",
    },
    {
      icon: <FaWhatsapp className="w-4 h-4" />,
      text: "+62 812-3456-7890",
      href: "https://wa.me/6281234567890",
    },
    {
      icon: <FaPhone className="w-4 h-4" />,
      text: "(0295) 123-456",
      href: "tel:+62295123456",
    },
    {
      icon: <FaEnvelope className="w-4 h-4" />,
      text: "info@lingualearncourse.com",
      href: "mailto:info@lingualearncourse.com",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-600 text-white rounded-lg px-3 py-2 font-bold text-xl">
                  LL
                </div>
                <span className="text-xl font-bold">LinguaLearn Course</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Tempat kursus Bahasa Inggris terpercaya di Pati dengan metode
                pembelajaran yang menyenangkan dan efektif untuk semua usia.
              </p>

              {/* Social Media */}
              <div className="flex space-x-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-600 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white">
                Menu Cepat
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-red-400 transition-colors duration-300 text-sm flex items-center"
                    >
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white">
                Kontak Kami
              </h3>
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 text-red-400 mt-0.5">
                      {contact.icon}
                    </div>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        target={
                          contact.href.startsWith("http") ? "_blank" : "_self"
                        }
                        rel={
                          contact.href.startsWith("http")
                            ? "noopener noreferrer"
                            : ""
                        }
                        className="text-gray-300 hover:text-red-400 transition-colors duration-300 text-sm leading-relaxed"
                      >
                        {contact.text}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {contact.text}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-6 text-white">
                Jam Operasional
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Senin - Jumat</span>
                  <span className="text-white">08:00 - 17:00</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Sabtu</span>
                  <span className="text-white">08:00 - 15:00</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Minggu</span>
                  <span className="text-red-400">Tutup</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6">
                <a
                  href="https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20konsultasi%20tentang%20kursus%20Bahasa%20Inggris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-4 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                >
                  <FaWhatsapp className="w-4 h-4 mr-2" />
                  Konsultasi Gratis
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} LinguaLearn English Course. All rights
                reserved.
              </p>
            </div>

            {/* Additional Links */}
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Kebijakan Privasi
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Syarat & Ketentuan
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20tanya%20tentang%20kursus%20Bahasa%20Inggris"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-50 animate-bounce"
        aria-label="Chat via WhatsApp"
      >
        <FaWhatsapp className="w-6 h-6" />
      </a>
    </footer>
  );
}
