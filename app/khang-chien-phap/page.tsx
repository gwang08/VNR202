"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Swords, Trophy } from "lucide-react";

export default function KhangChienPhap() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-red-800 mb-4">
            I. Đẩy Mạnh Cuộc Kháng Chiến Đến Thắng Lợi
          </h1>
          <p className="text-2xl text-gray-600">1951 - 1954</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-red-700 mb-6 flex items-center gap-3">
                <Award className="w-8 h-8" />
                Nội Dung Chính
              </h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Đại hội II của Đảng (1951)
                  </h3>
                  <p className="text-gray-700">
                    Thành lập <strong>Đảng Lao động Việt Nam</strong>, đánh dấu bước phát triển mới trong lãnh đạo cách mạng.
                  </p>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Mặt trận Liên Việt
                  </h3>
                  <p className="text-gray-700">
                    Thống nhất lực lượng kháng chiến toàn dân, tạo sức mạnh đại đoàn kết dân tộc.
                  </p>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Các chiến dịch lớn
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li><strong>Biên giới (1950):</strong> Mở đường cho cuộc kháng chiến</li>
                    <li><strong>Hòa Bình (1951-1952):</strong> Đập tan ý đồ "đánh nhanh thắng nhanh"</li>
                    <li><strong>Tây Bắc (1952-1953):</strong> Bảo vệ căn cứ địa Việt Bắc</li>
                    <li><strong>Điện Biên Phủ (1954):</strong> Chiến thắng lịch sử</li>
                  </ul>
                </div>

                <div className="border-l-4 border-red-700 pl-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Chiến thắng Điện Biên Phủ (7/5/1954)
                  </h3>
                  <p className="text-gray-700">
                    <strong>"Lừng lẫy năm châu, chấn động địa cầu"</strong> - Chấm dứt 9 năm kháng chiến chống thực dân Pháp, buộc Pháp ký Hiệp định Giơ-ne-vơ.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-64">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Victory_in_Battle_of_Dien_Bien_Phu.jpg"
                  alt="Điện Biên Phủ 1954"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Chiến thắng Điện Biên Phủ
                </h3>
                <p className="text-gray-600">
                  Quân và dân ta đã anh dũng chiến đấu 56 ngày đêm, tiêu diệt toàn bộ tập đoàn cứ điểm Điện Biên Phủ.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-xl shadow-lg p-8 text-white">
              <Trophy className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Ý Nghĩa Chiến Thắng</h3>
              <ul className="space-y-2">
                <li>✓ Chấm dứt 9 năm kháng chiến chống Pháp</li>
                <li>✓ Giải phóng miền Bắc hoàn toàn</li>
                <li>✓ Cổ vũ phong trào giải phóng dân tộc thế giới</li>
                <li>✓ Khẳng định vai trò lãnh đạo của Đảng</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Timeline of Battles */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-red-700 mb-8 flex items-center gap-3">
            <Swords className="w-8 h-8" />
            Timeline Các Chiến Dịch
          </h2>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-red-300" />
            
            <div className="space-y-8">
              {[
                { year: "1950", title: "Chiến dịch Biên giới", desc: "Mở đường liên lạc với Trung Quốc" },
                { year: "1951", title: "Chiến dịch Hòa Bình", desc: "Đập tan kế hoạch Đờ Lát-đơ Tát-xi-nhi" },
                { year: "1952", title: "Chiến dịch Tây Bắc", desc: "Bảo vệ căn cứ địa Việt Bắc" },
                { year: "1953", title: "Chiến dịch Đông-Xuân", desc: "Tiến công trên nhiều chiến trường" },
                { year: "1954", title: "Chiến thắng Điện Biên Phủ", desc: "Lừng lẫy năm châu, chấn động địa cầu" }
              ].map((battle, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-bold z-10">
                    {battle.year}
                  </div>
                  <div className="flex-1 bg-red-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{battle.title}</h3>
                    <p className="text-gray-600">{battle.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Historical Significance */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-red-700 mb-8 text-center flex items-center justify-center gap-3">
            <Trophy className="w-10 h-10" />
            Ý Nghĩa Lịch Sử Của Chiến Thắng
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-red-700 mb-4">Đối với Việt Nam</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Chấm dứt 9 năm kháng chiến chống thực dân Pháp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Giải phóng hoàn toàn miền Bắc, lập nền tảng cho xây dựng CNXH</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Khẳng định vai trò lãnh đạo tuyệt đối của Đảng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Tạo tiền đề quan trọng cho cuộc kháng chiến chống Mỹ sau này</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-orange-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-orange-700 mb-4">Đối với Đông Dương</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Cổ vũ mạnh mẽ nhân dân Lào, Campuchia đấu tranh giải phóng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Chấm dứt chiến tranh Đông Dương lần thứ nhất</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Hiệp định Giơ-ne-vơ công nhận độc lập của 3 nước Đông Dương</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Tạo điều kiện thuận lợi cho phong trào cách mạng khu vực</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-yellow-700 mb-4">Đối với thế giới</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">•</span>
                    <span>Cổ vũ phong trào giải phóng dân tộc toàn thế giới</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">•</span>
                    <span>Đánh dấu sự suy tàn của chủ nghĩa thực dân cũ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">•</span>
                    <span>Khẳng định sức mạnh của dân tộc nhỏ bé trước cường quốc</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">•</span>
                    <span>&ldquo;Lừng lẫy năm châu, chấn động địa cầu&rdquo;</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Conclusion Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl shadow-xl p-12 text-white text-center"
        >
          <Trophy className="w-16 h-16 mx-auto mb-6" />
          <blockquote className="text-3xl font-bold mb-6 leading-relaxed">
            &ldquo;Chiến thắng Điện Biên Phủ - Lừng lẫy năm châu, chấn động địa cầu&rdquo;
          </blockquote>
          <p className="text-xl text-white/90 leading-relaxed max-w-4xl mx-auto">
            Từ năm 1951 đến 1954, dưới sự lãnh đạo sáng suốt của Đảng, quân và dân ta đã đẩy mạnh cuộc kháng chiến toàn dân, toàn diện. 
            Chiến thắng Điện Biên Phủ ngày 7/5/1954 đã đi vào lịch sử như một kỳ tích quân sự, buộc thực dân Pháp phải ký 
            Hiệp định Giơ-ne-vơ, công nhận độc lập, chủ quyền của Việt Nam.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
