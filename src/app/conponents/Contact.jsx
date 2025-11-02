export default function Contact() {
  const contactInfo = [
    {
      icon: "📱",
      title: "WhatsApp",
      detail: "+62 812-3456-7890",
      link: "https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20tanya%20tentang%20kursus%20Bahasa%20Inggris",
      description: "Chat langsung dengan admin kami",
    },
    {
      icon: "📞",
      title: "Telepon",
      detail: "(021) 1234-5678",
      link: "tel:+622112345678",
      description: "Senin - Jumat, 08:00 - 17:00",
    },
    {
      icon: "✉️",
      title: "Email",
      detail: "info@lingualearncourse.com",
      link: "mailto:info@lingualearncourse.com",
      description: "Kami akan balas dalam 24 jam",
    },
    {
      icon: "📍",
      title: "Alamat",
      detail: "Jl. Contoh Alamat No. 123, Jakarta",
      link: "https://maps.google.com/?q=LinguaLearn+ETS+KURSUS+BAHASA+INGGRIS",
      description: "Kunjungi kantor kami",
    },
  ];

  const businessHours = [
    { day: "Senin - Jumat", time: "08:00 - 17:00" },
    { day: "Sabtu", time: "08:00 - 15:00" },
    { day: "Minggu", time: "Tutup" },
  ];

  return (
    <section
      id="contact"
      className="bg-white py-20 lg:py-28 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-red-50 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-50 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4 opacity-0 animate-fadeUp"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            Hubungi Kami
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 opacity-0 animate-fadeUp"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            Mari <span className="text-red-600">Berbincang</span>
          </h2>
          <p
            className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto opacity-0 animate-fadeUp"
            style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
          >
            Siap membantu Anda memulai perjalanan belajar bahasa Inggris dengan
            cara yang tepat
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((contact, index) => (
                <a
                  key={contact.title}
                  href={contact.link}
                  target={contact.link.startsWith("http") ? "_blank" : "_self"}
                  rel={
                    contact.link.startsWith("http") ? "noopener noreferrer" : ""
                  }
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-red-200 transition-all duration-300 group opacity-0 animate-fadeUp"
                  style={{
                    animationDelay: `${800 + index * 100}ms`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-xl group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                      {contact.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">
                        {contact.title}
                      </h3>
                      <p className="text-red-600 font-semibold text-sm mb-1">
                        {contact.detail}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {contact.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div
              className="bg-gray-50 rounded-2xl p-6 opacity-0 animate-fadeUp"
              style={{
                animationDelay: "1200ms",
                animationFillMode: "forwards",
              }}
            >
              <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Jam Operasional
              </h3>
              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center text-sm"
                  >
                    <span className="text-gray-600">{schedule.day}</span>
                    <span
                      className={`font-medium ${
                        schedule.time === "Tutup"
                          ? "text-red-600"
                          : "text-gray-900"
                      }`}
                    >
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary CTA */}
            <div
              className="text-center md:text-left opacity-0 animate-fadeUp"
              style={{
                animationDelay: "1400ms",
                animationFillMode: "forwards",
              }}
            >
              <a
                href="https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20konsultasi%20dan%20daftar%20kursus%20Bahasa%20Inggris"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span className="mr-3">💬</span>
                Konsultasi Gratis via WhatsApp
              </a>
            </div>
          </div>

          {/* Google Maps */}
          <div
            className="opacity-0 animate-fadeUp"
            style={{ animationDelay: "1000ms", animationFillMode: "forwards" }}
          >
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 h-full">
              <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Lokasi Kami
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                Kunjungi kantor LinguaLearn untuk konsultasi langsung dan
                melihat fasilitas belajar kami
              </p>

              <div className="rounded-xl overflow-hidden shadow-md h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m1sdasd2!1m3!1d3962.144323009087!2d111.04425846990678!3d-6.752247693270248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70d257b9f7f6bb%3A0x1aa1a32a1ea7270c!2sLinguaLearn%20ETS%20KURSUS%20BAHASA%20INGGRIS!5e0!3m2!1sid!2sid!4v1759641812678!5m2!1sid!2sid"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen={true}
                  title="Lokasi LinguaLearn English Course"
                ></iframe>
              </div>

              {/* Quick Action */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:border-red-600 hover:text-red-600 transition-all duration-300"
                >
                  <span className="mr-2">🗺️</span>
                  Buka di Maps
                </a>
                <a
                  href="https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20tanya%20arah%20menuju%20kantor%20LinguaLearn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-all duration-300"
                >
                  <span className="mr-2">💬</span>
                  Tanya Arah
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 text-center opacity-0 animate-fadeUp"
          style={{ animationDelay: "1600ms", animationFillMode: "forwards" }}
        >
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Siap Mulai Belajar?</h3>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Jangan tunda lagi kemampuan bahasa Inggris Anda. Daftar sekarang
              dan dapatkan konsultasi gratis untuk menentukan program yang
              tepat.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20LinguaLearn,%20saya%20ingin%20daftar%20kursus%20Bahasa%20Inggris%20dan%20konsultasi%20program%20yang%20cocok"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-red-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="mr-3">🎓</span>
              Daftar Sekarang - Gratis Konsultasi!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
