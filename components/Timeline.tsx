"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const timelineEvents = [
  { year: 1945, title: "Cách mạng Tháng Tám thành công", description: "Chính phủ Hồ Chí Minh ra đời" },
  { year: 1946, title: "Kháng chiến toàn quốc", description: "Bắt đầu cuộc kháng chiến chống thực dân Pháp" },
  { year: 1951, title: "Đại hội II của Đảng", description: "Thành lập Đảng Lao động Việt Nam" },
  { year: 1954, title: "Chiến thắng Điện Biên Phủ", description: "Lừng lẫy năm châu, chấn động địa cầu" },
  { year: 1954, title: "Hiệp định Giơ-ne-vơ", description: "Kết thúc chiến tranh Đông Dương" },
  { year: 1960, title: "Mặt trận Dân tộc Giải phóng miền Nam", description: "Thành lập và đấu tranh giải phóng" },
  { year: 1965, title: "Mỹ đưa quân vào miền Nam", description: "Leo thang chiến tranh xâm lược" },
  { year: 1975, title: "Giải phóng miền Nam", description: "Thống nhất đất nước" },
];

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="py-16 bg-gradient-to-b from-red-50 to-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12 text-red-800"
        >
          Timeline Lịch Sử 1945-1975
        </motion.h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-300" />
          
          {/* Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setActiveIndex(index)}
                    onHoverEnd={() => setActiveIndex(null)}
                    className="bg-white p-6 rounded-lg shadow-lg border-2 border-red-200 cursor-pointer"
                  >
                    <h3 className="text-2xl font-bold text-red-700 mb-2">{event.year}</h3>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{event.title}</h4>
                    <p className="text-gray-600">{event.description}</p>
                  </motion.div>
                </div>
                
                <div className="relative flex items-center justify-center w-2/12">
                  <motion.div
                    animate={{
                      scale: activeIndex === index ? 1.5 : 1,
                      backgroundColor: activeIndex === index ? "#dc2626" : "#fee2e2"
                    }}
                    className="w-6 h-6 rounded-full border-4 border-red-800 z-10"
                  />
                </div>
                
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
