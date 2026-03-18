"use client";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-transparent dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-semibold text-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-ping"></span>
              Phiên bản 2.0 đã ra mắt
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
              Xây dựng Website{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Tuyệt Đỉnh
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-white/80 mb-8 max-w-xl">
              Giải pháp toàn diện giúp bạn tạo Landing Page chuyển đổi cao chỉ trong vài phút. Không cần code phức tạp.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition">
                Dùng thử miễn phí <ArrowRight size={20} />
              </button>

              <button className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border px-8 py-4 rounded-full font-bold">
                <PlayCircle size={20} /> Xem Video
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000"
              className="w-full max-w-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}