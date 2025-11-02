import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-white/50"></div>
      <div className="absolute top-10 left-10 w-20 h-20 bg-red-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center py-20 md:py-32 gap-8 md:gap-12">
          {/* Teks Hero */}
          <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
            <div
              className="opacity-0 animate-fadeUp"
              style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
                🎯 Kursus Bahasa Inggris Terpercaya
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight opacity-0 animate-fadeUp"
              style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
            >
              Belajar Bahasa Inggris{" "}
              <span className="text-red-600">Mudah dan Menyenangkan</span> di
              LinguaLearn
            </h1>

            <p
              className="text-lg md:text-xl text-gray-600 leading-relaxed opacity-0 animate-fadeUp"
              style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
            >
              Bergabunglah dengan kursus kami dan tingkatkan kemampuan bahasa
              Inggris Anda dengan metode pembelajaran yang efektif, interaktif,
              dan menyenangkan.
            </p>

            {/* Keunggulan */}
            <div
              className="flex flex-wrap gap-4 justify-center md:justify-start opacity-0 animate-fadeUp"
              style={{ animationDelay: "800ms", animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2 text-gray-700">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Guru Berpengalaman
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Materi Interaktif
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Kelas Kecil
              </div>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0 animate-fadeUp"
              style={{
                animationDelay: "1000ms",
                animationFillMode: "forwards",
              }}
            >
              <a
                href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20daftar%20kursus%20Bahasa%20Inggris"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span className="mr-2">📱</span>
                Daftar Sekarang via WhatsApp
              </a>

              <a
                href="#programs"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-red-600 hover:text-red-600 transition-all duration-300 hover:scale-105"
              >
                Lihat Program
              </a>
            </div>
          </div>

          {/* Gambar Hero */}
          <div
            className="w-full md:w-1/2 flex justify-center opacity-0 animate-fadeUp"
            style={{ animationDelay: "1200ms", animationFillMode: "forwards" }}
          >
            <div className="relative">
              {/* Fallback jika gambar tidak ada */}
              <div className="w-full max-w-md h-80 md:h-96 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">🎓</div>
                  <h3 className="text-2xl font-bold mb-2">
                    LinguaLearn Learning
                  </h3>
                  <p className="text-red-100">
                    Ilustrasi Belajar Bahasa Inggris
                  </p>
                </div>
              </div>

              {/* Uncomment jika punya gambar */}
              {/* <Image
                src="/images/hero-illustration.png"
                alt="Belajar Bahasa Inggris di LinguaLearn"
                width={500}
                height={500}
                className="rounded-2xl shadow-2xl"
                priority
              /> */}

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full shadow-lg"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fadeUp"
        style={{ animationDelay: "1400ms", animationFillMode: "forwards" }}
      >
        <div className="flex flex-col items-center text-gray-500">
          <span className="text-sm mb-2">Scroll untuk menjelajahi</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
