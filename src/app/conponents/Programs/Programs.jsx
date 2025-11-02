"use client";

import { useRef } from "react";
import useInView from "./UseInView";

export default function Programs() {
  const programs = [
    {
      name: "English for Children",
      description:
        "Program khusus anak-anak dengan metode belajar sambil bermain yang menyenangkan dan interaktif.",
      icon: "🧒",
      age: "6-12 tahun",
      level: "Basic to Intermediate",
    },
    {
      name: "English for Teens",
      description:
        "Kursus untuk remaja dengan materi yang relevan dengan dunia mereka dan persiapan akademik.",
      icon: "👦",
      age: "13-18 tahun",
      level: "Beginner to Advanced",
    },
    {
      name: "English for Adults",
      description:
        "Program dewasa fokus pada percakapan sehari-hari, bisnis, dan pengembangan karir.",
      icon: "👨‍💼",
      age: "18+ tahun",
      level: "All Levels",
    },
    {
      name: "Conversation Program",
      description:
        "Khusus meningkatkan kemampuan speaking dan pronunciation dengan native-like fluency.",
      icon: "💬",
      age: "All Ages",
      level: "Intermediate to Advanced",
    },
    {
      name: "Corporate English",
      description:
        "Training bahasa Inggris untuk perusahaan dengan kurikulum khusus kebutuhan bisnis.",
      icon: "🏢",
      age: "Professionals",
      level: "Business Level",
    },
    {
      name: "Online Course",
      description:
        "Kelas fleksibel secara online dengan akses materi 24/7 dan pengajar berpengalaman.",
      icon: "💻",
      age: "All Ages",
      level: "All Levels",
    },
  ];

  const sectionRef = useRef();
  const isInView = useInView(sectionRef);

  return (
    <section
      id="programs"
      className="bg-gray-50 py-20 lg:py-28 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-red-100 rounded-full opacity-50"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-blue-100 rounded-full opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4 opacity-0 animate-fadeUp"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            Program Unggulan
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 opacity-0 animate-fadeUp"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            Program <span className="text-red-600">Kursus</span> Kami
          </h2>
          <p
            className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto opacity-0 animate-fadeUp"
            style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
          >
            Temukan program yang tepat sesuai dengan usia, level, dan kebutuhan
            belajar Anda
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.name}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden opacity-0 ${
                isInView ? "animate-fadeUp" : ""
              }`}
              style={{
                animationDelay: `${800 + index * 150}ms`,
                animationFillMode: "forwards",
              }}
            >
              {/* Program Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
                    {program.icon}
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded">
                      {program.age}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {program.name}
                </h3>

                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  Level: {program.level}
                </div>
              </div>

              {/* Program Description */}
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Program Features */}
                <div className="space-y-2 mb-6">
                  {[
                    "Kelas Interaktif",
                    "Materi Terstruktur",
                    "Progress Report",
                    "Sertifikat Penyelesaian",
                  ].map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <span className="w-4 h-4 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 text-xs">
                        ✓
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <a
                  href={`https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20program%20${encodeURIComponent(
                    program.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-red-600 text-white text-center font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 hover:shadow-lg"
                >
                  Daftar Program Ini
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16 opacity-0 animate-fadeUp"
          style={{ animationDelay: "1700ms", animationFillMode: "forwards" }}
        >
          <p className="text-gray-600 mb-6">
            Tidak yakin program mana yang cocok untuk Anda?
          </p>
          <a
            href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20konsultasi%20tentang%20program%20yang%20cocok%20untuk%20saya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 border-2 border-red-600 text-red-600 font-semibold rounded-xl hover:bg-red-600 hover:text-white transition-all duration-300"
          >
            <span className="mr-2">💬</span>
            Konsultasi Gratis via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
