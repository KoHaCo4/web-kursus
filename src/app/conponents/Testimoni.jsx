"use client";

import Image from "next/image";
import { IoStar, IoPersonCircle } from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ahmad Rizki",
      age: 12,
      program: "English for Children",
      text: "LinguaLearn sangat menyenangkan! Saya cepat belajar bahasa Inggris dan sekarang lebih percaya diri berbicara dengan guru native.",
      rating: 5,
      image: null,
    },
    {
      name: "Siti Nurhaliza",
      age: 20,
      program: "English for Adults",
      text: "Pengajar di LinguaLearn sangat profesional dan sabar. Metode belajarnya mudah dipahami dan materi yang diajarkan sangat relevan.",
      rating: 5,
      image: null,
    },
    {
      name: "Budi Santoso",
      age: 30,
      program: "Online Course",
      text: "Sebagai karyawan, fleksibilitas belajar online di LinguaLearn sangat membantu. Progress belajar saya terpantau dengan baik.",
      rating: 4,
      image: null,
    },
    {
      name: "Rina Wijaya",
      age: 25,
      program: "Conversation Program",
      text: "Suasana belajar yang nyaman dan interaktif. Saya bisa praktek langsung dengan pengajar dan teman sekelas.",
      rating: 5,
      image: null,
    },
    {
      name: "David Chen",
      age: 35,
      program: "Corporate English",
      text: "Training untuk tim kami sangat efektif. Dalam 3 bulan sudah terlihat peningkatan yang signifikan dalam komunikasi bisnis.",
      rating: 5,
      image: null,
    },
    {
      name: "Maya Sari",
      age: 17,
      program: "English for Teens",
      text: "Persiapan untuk kuliah di luar negeri jadi lebih mudah berkat bimbingan dari pengajar LinguaLearn yang berpengalaman.",
      rating: 4,
      image: null,
    },
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex justify-center space-x-1 mb-3">
        {[...Array(5)].map((_, index) => (
          <IoStar
            key={index}
            className={`w-4 h-4 ${
              index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section
      id="testimonials"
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
            Testimoni Siswa
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 opacity-0 animate-fadeUp"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            Apa Kata <span className="text-red-600">Siswa</span> Kami?
          </h2>
          <p
            className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto opacity-0 animate-fadeUp"
            style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
          >
            Pengalaman langsung dari siswa yang telah merasakan manfaat belajar
            di LinguaLearn
          </p>
        </div>

        {/* Testimonials Swiper */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation, A11y, Autoplay]}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 32,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            centeredSlides={false}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: ".testimonial-pagination",
              bulletClass:
                "w-2 h-2 bg-gray-300 rounded-full inline-block mx-1 cursor-pointer",
              bulletActiveClass: "bg-red-600",
            }}
            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}
            spaceBetween={32}
            grabCursor={true}
            speed={800}
            className="pb-16"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 h-full hover:shadow-xl transition-all duration-300 group">
                  {/* Rating Stars */}
                  {renderStars(testimonial.rating)}

                  {/* Testimonial Text */}
                  <div className="relative mb-6">
                    <div className="text-6xl text-red-100 absolute -top-4 -left-2 opacity-80">
                      "
                    </div>
                    <p className="text-gray-600 leading-relaxed relative z-10 text-lg">
                      {testimonial.text}
                    </p>
                    <div className="text-6xl text-red-100 absolute -bottom-8 -right-2 opacity-80 transform rotate-180">
                      "
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {testimonial.image ? (
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={60}
                          height={60}
                          className="w-15 h-15 rounded-full object-cover border-2 border-red-100"
                        />
                      ) : (
                        <div className="w-15 h-15 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center border-2 border-red-100">
                          <IoPersonCircle className="w-12 h-12 text-red-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-lg truncate">
                        {testimonial.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-sm text-gray-500">
                          {testimonial.age} tahun
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm text-red-600 font-medium truncate">
                          {testimonial.program}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Pagination */}
          <div className="testimonial-pagination flex justify-center space-x-2 mt-8"></div>

          {/* Custom Navigation */}
          <div className="hidden lg:flex justify-center space-x-4 mt-8">
            <button className="testimonial-prev w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-red-600 hover:border-red-600 transition-all duration-300 shadow-sm hover:shadow-md">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="testimonial-next w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-red-600 hover:border-red-600 transition-all duration-300 shadow-sm hover:shadow-md">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { number: "4.9/5", label: "Rating Average" },
            { number: "500+", label: "Happy Students" },
            { number: "95%", label: "Completion Rate" },
            { number: "98%", label: "Would Recommend" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="opacity-0 animate-fadeUp"
              style={{
                animationDelay: `${800 + index * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              <div className="text-2xl md:text-3xl font-bold text-red-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
