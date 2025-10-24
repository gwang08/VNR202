"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Building2, Sword, MapPin, Scale, Lightbulb, Factory, Wheat, GraduationCap, Users, Target, Shield } from "lucide-react";

export default function CachMangHaiMien() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            III. Sự Lãnh Đạo Đối Với Cách Mạng Hai Miền
          </h1>
          <p className="text-2xl text-gray-600">1954 - 1965</p>
        </motion.div>

        {/* Two Regions Comparison */}
  <div className="grid lg:grid-cols-2 gap-8 mb-16 items-stretch">
          {/* Miền Bắc */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-xl overflow-hidden h-full flex flex-col"
          >
            <div className="relative h-48">
              <Image
                src="https://i.ytimg.com/vi/QUBeTk_u5I8/maxresdefault.jpg"
                alt="Miền Bắc xây dựng CNXH"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-8 text-white flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-10 h-10" />
                <h2 className="text-3xl font-bold">Miền Bắc</h2>
              </div>
              
              <h3 className="text-2xl font-semibold mb-4 text-yellow-300">
                Xây dựng Chủ nghĩa Xã hội
              </h3>
              
              <div className="space-y-4 flex-1">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Factory className="w-5 h-5" />
                    <h4 className="font-bold">Cải tạo quan hệ sản xuất</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Cải cách ruộng đất (1953-1956)</li>
                    <li>• Hợp tác hóa nông nghiệp</li>
                    <li>• Cải tạo công thương nghiệp tư bản</li>
                    <li>• Xây dựng nền kinh tế xã hội chủ nghĩa</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-5 h-5" />
                    <h4 className="font-bold">Xây dựng hậu phương vững chắc</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Phát triển công nghiệp, nông nghiệp</li>
                    <li>• Xây dựng lực lượng quốc phòng mạnh</li>
                    <li>• Phát triển giáo dục, y tế, văn hóa</li>
                    <li>• Chuẩn bị lực lượng chi viện miền Nam</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-5 h-5" />
                    <h4 className="font-bold">Văn hóa - Giáo dục</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Xóa mù chữ toàn diện</li>
                    <li>• Phổ cập giáo dục tiểu học</li>
                    <li>• Đào tạo cán bộ khoa học kỹ thuật</li>
                    <li>• Xây dựng nền văn hóa mới</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-400 text-blue-900 rounded-lg font-semibold text-center">
                Nhiệm vụ: Làm hậu phương vững chắc cho cách mạng cả nước
              </div>
            </div>
          </motion.div>

          {/* Miền Nam */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-red-600 to-orange-600 rounded-xl shadow-xl overflow-hidden h-full flex flex-col"
          >
            <div className="relative h-48">
              <Image
                src="https://tuyenquang.dcs.vn/Image/Large/2024923183157_147963.gif"
                alt="Miền Nam đấu tranh"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-8 text-white flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <Sword className="w-10 h-10" />
                <h2 className="text-3xl font-bold">Miền Nam</h2>
              </div>
              
              <h3 className="text-2xl font-semibold mb-4 text-yellow-300">
                Đấu tranh Giải phóng
              </h3>
              
              <div className="space-y-4 flex-1">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5" />
                    <h4 className="font-bold">Đấu tranh chính trị</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Đấu tranh đòi thi hành Hiệp định Giơ-ne-vơ</li>
                    <li>• Chống chính quyền Ngô Đình Diệm</li>
                    <li>• Vận động quần chúng đấu tranh</li>
                    <li>• Xây dựng lực lượng cách mạng</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sword className="w-5 h-5" />
                    <h4 className="font-bold">Đấu tranh vũ trang</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Tự vệ vũ trang chống khủng bố</li>
                    <li>• Kết hợp đấu tranh chính trị & vũ trang</li>
                    <li>• Xây dựng căn cứ địa</li>
                    <li>• Phát triển lực lượng du kích</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wheat className="w-5 h-5" />
                    <h4 className="font-bold">Phong trào Đồng Khởi (1959-1960)</h4>
                  </div>
                  <ul className="space-y-1 text-sm">
                    <li>• Khởi nghĩa ở Bến Tre (17/1/1960)</li>
                    <li>• Phong trào lan rộng khắp miền Nam</li>
                    <li>• Lật đổ chính quyền địa phương</li>
                    <li>• Giải phóng nhiều vùng nông thôn</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5" />
                    <h4 className="font-bold">Mặt trận Dân tộc Giải phóng (1960)</h4>
                  </div>
                  <p className="text-sm">
                    Thành lập ngày 20/12/1960, tập hợp mọi lực lượng yêu nước, đấu tranh giải phóng miền Nam.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-400 text-red-900 rounded-lg font-semibold text-center">
                Nhiệm vụ: Giải phóng miền Nam, thống nhất đất nước
              </div>
            </div>
          </motion.div>
        </div>

        {/* Đường lối của Đảng */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-xl p-8 mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-8 h-8 text-purple-600" />
            <h2 className="text-3xl font-bold text-gray-800">
              Đường Lối Cách Mạng Hai Miền
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-purple-700 mb-4">
                Quan điểm của Đảng
              </h3>
              
              <div className="border-l-4 border-purple-500 pl-4">
                <p className="text-gray-700 leading-relaxed">
                  Đảng xác định rõ: <strong>Cách mạng Việt Nam là một khối thống nhất</strong>, 
                  nhưng hai miền có hai nhiệm vụ chiến lược khác nhau, bổ sung cho nhau.
                </p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-bold text-purple-900 mb-3">Nguyên tắc lãnh đạo:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Thống nhất lãnh đạo của Trung ương Đảng</li>
                  <li>✓ Hai miền cùng tiến lên xã hội chủ nghĩa</li>
                  <li>✓ Miền Bắc là căn cứ vững chắc cho cả nước</li>
                  <li>✓ Miền Nam tiến hành cách mạng giải phóng</li>
                  <li>✓ Kết hợp chặt chẽ hai nhiệm vụ chiến lược</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-green-700 mb-4">
                Mối quan hệ hai miền
              </h3>
              
              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-2">🔄 Miền Bắc → Miền Nam</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Là hậu phương lớn, chi viện vật chất, tinh thần</li>
                    <li>• Cung cấp lương thực, vũ khí, y tế</li>
                    <li>• Cử cán bộ, bộ đội chi viện</li>
                    <li>• Mở đường Hồ Chí Minh vận chuyển</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-bold text-red-900 mb-2">🔄 Miền Nam → Miền Bắc</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Tiền tuyến chống đế quốc Mỹ xâm lược</li>
                    <li>• Giữ vai trò quyết định thống nhất nước</li>
                    <li>• Cổ vũ tinh thần cách mạng miền Bắc</li>
                    <li>• Tạo điều kiện miền Bắc xây dựng CNXH</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Phản bác quan điểm "nội chiến" */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-xl p-8 text-white mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Scale className="w-10 h-10 text-yellow-400" />
            <h2 className="text-3xl font-bold">
              Phản Biện Quan Điểm &quot;Nội Chiến&quot;
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col">
              <h3 className="text-2xl font-bold text-red-400 mb-4">
                ❌ Quan điểm sai trái
              </h3>
              <div className="bg-red-900/30 p-6 rounded-lg border-2 border-red-500 flex-1 flex flex-col justify-center">
                <p className="text-lg mb-4">
                  Một số quan điểm cho rằng giai đoạn 1954-1965 ở Việt Nam là &quot;nội chiến&quot; 
                  giữa hai miền Nam - Bắc.
                </p>
                <p className="text-red-300">
                  Đây là quan điểm sai lầm, xuyên tạc bản chất cuộc đấu tranh của nhân dân Việt Nam!
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="text-2xl font-bold text-green-400 mb-4">
                ✅ Sự thật lịch sử
              </h3>
              <div className="bg-green-900/30 p-6 rounded-lg border-2 border-green-500 flex-1 flex flex-col justify-center">
                <p className="text-lg mb-4 font-semibold">
                  Đây là cuộc <span className="text-yellow-300">kháng chiến giải phóng dân tộc, 
                  mang tính chính nghĩa</span>, do Đảng lãnh đạo!
                </p>
              </div>
            </div>
          </div>

            <div className="mt-8 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-yellow-300" />
              <h3 className="text-2xl font-bold text-yellow-300">Căn cứ lịch sử:</h3>
            </div>            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-yellow-400 text-gray-900 rounded-full flex items-center justify-center font-bold">1</div>
                  <h4 className="font-bold text-yellow-300">Nguồn gốc xung đột</h4>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Mỹ và chính quyền Sài Gòn phá vỡ Hiệp định Giơ-ne-vơ</li>
                  <li>• Từ chối tổ chức tổng tuyển cử thống nhất nước (1956)</li>
                  <li>• Chính quyền Ngô Đình Diệm khủng bố nhân dân</li>
                  <li>• Nhân dân miền Nam tự vệ, bảo vệ tính mạng</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-yellow-400 text-gray-900 rounded-full flex items-center justify-center font-bold">2</div>
                  <h4 className="font-bold text-yellow-300">Bản chất cuộc đấu tranh</h4>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Nhân dân miền Nam đấu tranh giải phóng dân tộc</li>
                  <li>• Chống đế quốc Mỹ xâm lược và tay sai</li>
                  <li>• Đòi độc lập, tự do, thống nhất đất nước</li>
                  <li>• Không phải xung đột nội bộ giữa hai miền</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-yellow-400 text-gray-900 rounded-full flex items-center justify-center font-bold">3</div>
                  <h4 className="font-bold text-yellow-300">Vai trò của Đảng</h4>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Đảng thống nhất lãnh đạo cách mạng cả nước</li>
                  <li>• Đường lối đúng đắn cho cả hai miền</li>
                  <li>• Không chia rẽ, không đối lập hai miền</li>
                  <li>• Mục tiêu: thống nhất đất nước, độc lập dân tộc</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-yellow-400 text-gray-900 rounded-full flex items-center justify-center font-bold">4</div>
                  <h4 className="font-bold text-yellow-300">Ủng hộ quốc tế</h4>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Các nước xã hội chủ nghĩa ủng hộ</li>
                  <li>• Phong trào yêu chuộng hòa bình thế giới</li>
                  <li>• Các dân tộc bị áp bức ủng hộ</li>
                  <li>• Công luận quốc tế lên án Mỹ</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-400 text-gray-900 p-6 rounded-lg font-semibold text-center text-lg flex items-start gap-3">
              <Lightbulb className="w-6 h-6 flex-shrink-0 mt-1" />
              <p><strong>Kết luận:</strong> Cuộc đấu tranh 1954-1975 là cuộc kháng chiến giải phóng dân tộc chính nghĩa, 
              thống nhất dưới sự lãnh đạo của Đảng, chống đế quốc Mỹ xâm lược và tay sai - 
              KHÔNG PHẢI là &quot;nội chiến&quot;!</p>
            </div>
          </div>
        </motion.div>

        {/* Key Evidences Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Bằng Chứng Lịch Sử Không Thể Chối Cãi
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600">
              <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                <Target className="w-6 h-6" />
                Sự lãnh đạo thống nhất
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Đảng Lao động Việt Nam là <strong>duy nhất lãnh đạo</strong> cả hai miền, 
                với đường lối chung là giải phóng miền Nam, thống nhất đất nước. 
                Không có hai đảng khác nhau ở hai miền như một số nước nội chiến thực sự.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-600">
              <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Sự ủng hộ của nhân dân
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Phong trào <strong>Đồng Khởi</strong> năm 1960 tại Bến Tre chứng minh 
                nhân dân miền Nam <strong>tự nguyện đấu tranh</strong>, không phải bị kích động. 
                Hàng triệu người tham gia phong trào giải phóng.
              </p>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl border-l-4 border-orange-600">
              <h3 className="text-xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                Vai trò của Mỹ
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Mỹ <strong>can thiệp trực tiếp</strong> vào miền Nam từ 1954: 
                lập chính quyền Ngô Đình Diệm, cố vấn quân sự, viện trợ kinh tế. 
                Đây là <strong>cuộc xâm lược nước ngoài</strong>, không phải nội chiến.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-600">
              <h3 className="text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
                <Scale className="w-6 h-6" />
                Hiệp định Giơ-ne-vơ
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Hiệp định công nhận <strong>Việt Nam là một nước thống nhất</strong>, 
                việc phân chia vĩ tuyến 17 chỉ là <strong>tạm thời</strong>. 
                Mỹ-Diệm phá vỡ hiệp định, từ chối tổng tuyển cử 1956.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-amber-100 to-orange-100 p-8 rounded-xl border-2 border-orange-400">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Kết Luận Lịch Sử
            </h3>
            <p className="text-lg text-gray-800 leading-relaxed text-center max-w-4xl mx-auto">
              Cuộc đấu tranh của nhân dân Việt Nam giai đoạn 1954-1965 là 
              <strong className="text-orange-700"> cuộc kháng chiến giải phóng dân tộc chính nghĩa</strong>, 
              chống đế quốc Mỹ xâm lược và chính quyền tay sai, nhằm thực hiện 
              <strong className="text-orange-700"> quyền tự quyết dân tộc</strong> và 
              <strong className="text-orange-700"> thống nhất đất nước</strong>. 
              Đây <strong className="text-red-700">KHÔNG PHẢI</strong> là nội chiến!
            </p>
          </div>
        </motion.div>

        {/* Conclusion Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-xl p-12 text-white text-center"
        >
          <Shield className="w-16 h-16 mx-auto mb-6" />
          <blockquote className="text-3xl font-bold mb-6 leading-relaxed">
            &ldquo;Hai miền - Một đất nước, một Đảng lãnh đạo, một mục tiêu: Độc lập - Tự do - Thống nhất&rdquo;
          </blockquote>
          <p className="text-xl text-white/90 leading-relaxed max-w-4xl mx-auto">
            Giai đoạn 1954-1965, dưới sự lãnh đạo thống nhất của Đảng, hai miền có hai nhiệm vụ khác nhau 
            nhưng cùng hướng tới mục tiêu chung. Miền Bắc xây dựng chủ nghĩa xã hội làm hậu phương vững chắc, 
            miền Nam đấu tranh giải phóng. Đây không phải &ldquo;nội chiến&rdquo; mà là cuộc kháng chiến 
            giải phóng dân tộc chính nghĩa!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
