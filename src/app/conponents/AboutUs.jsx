import Image from "next/image";

export default function AboutUs() {
  const features = [
    {
      title: "Metode Modern",
      description:
        "Belajar dengan metode terbaru yang mudah dipahami dan disesuaikan dengan kebutuhan siswa.",
      icon: "🎯",
    },
    {
      title: "Pengajar Profesional",
      description:
        "Tenaga pengajar berpengalaman, bersertifikat, dan ahli di bidangnya.",
      icon: "👨‍🏫",
    },
    {
      title: "Fleksibel",
      description:
        "Kelas tersedia online dan offline dengan jadwal yang dapat disesuaikan.",
      icon: "⏰",
    },
    {
      title: "Lingkungan Nyaman",
      description:
        "Suasana belajar yang menyenangkan, kondusif, dan mendukung perkembangan siswa.",
      icon: "🏡",
    },
  ];

  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-28 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-red-100 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-100 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className="text-center mb-16 opacity-0 animate-fadeUp"
          style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
        >
          <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
            Tentang LinguaLearn
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Mengapa Memilih <span className="text-red-600">LinguaLearn</span>?
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Kami adalah lembaga pendidikan yang berfokus pada pengajaran bahasa
            Inggris dengan metode inovatif yang membuat belajar menjadi
            menyenangkan dan efektif.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Gambar Tentang Kami */}
          <div
            className="w-full lg:w-1/2 opacity-0 animate-fadeUp"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            <div className="relative">
              {/* Fallback jika gambar tidak ada */}
              <div className="w-full h-80 md:h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🏫</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    LinguaLearn Learning Center
                  </h3>
                  <p className="text-gray-600">
                    Ilustrasi lingkungan belajar kami
                  </p>
                </div>
              </div>

              {/* Uncomment jika punya gambar */}
              {/* <Image
                src="/images/about-illustration.png"
                alt="Tentang Kami - LinguaLearn Learning Center"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              /> */}

              {/* Stats Badge */}
              <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">5+</div>
                  <div className="text-sm">Tahun Pengalaman</div>
                </div>
              </div>
            </div>
          </div>

          {/* Konten Tentang Kami */}
          <div className="w-full lg:w-1/2">
            {/* Main Description */}
            <div
              className="opacity-0 animate-fadeUp"
              style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Transformasi Pembelajaran Bahasa Inggris
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Di LinguaLearn, kami percaya bahwa belajar bahasa Inggris harus
                menjadi pengalaman yang menyenangkan dan bermakna. Dengan
                pendekatan modern dan kurikulum yang terstruktur, kami membantu
                siswa mencapai fluency dengan percaya diri.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:translate-y-1 border border-gray-100 opacity-0 animate-fadeUp"
                  style={{
                    animationDelay: `${800 + index * 100}ms`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional CTA */}
            <div
              className="mt-8 opacity-0 animate-fadeUp"
              style={{
                animationDelay: "1200ms",
                animationFillMode: "forwards",
              }}
            >
              <a
                href="#programs"
                className="inline-flex items-center px-6 py-3 border-2 border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300"
              >
                Jelajahi Program Kami
                <span className="ml-2">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "500+", label: "Siswa Aktif" },
            { number: "98%", label: "Kepuasan Siswa" },
            { number: "50+", label: "Pengajar Ahli" },
            { number: "10+", label: "Program Kursus" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="opacity-0 animate-fadeUp"
              style={{
                animationDelay: `${1400 + index * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-red-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
