"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Globe, Lightbulb, Award } from "lucide-react";

export default function YNghiaLichSu() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-red-800 mb-4">
            II. Ý Nghĩa Lịch Sử & Kinh Nghiệm Lãnh Đạo
          </h1>
          <p className="text-2xl text-gray-600">1945 - 1954</p>
        </motion.div>

        {/* Main Content Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-blue-800">
                Vai Trò Lãnh Đạo Của Đảng
              </h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Khẳng định vai trò <strong>lãnh đạo tuyệt đối của Đảng</strong> trong cuộc kháng chiến chống thực dân Pháp. 
                Đảng đã xây dựng đường lối đúng đắn, động viên toàn dân tộc đứng lên chống giặc ngoại xâm.
              </p>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-900 font-semibold">
                  &quot;Đảng là người lãnh đạo, là bộ tham mưu, là người tổ chức lực lượng toàn dân đi tới thắng lợi&quot;
                </p>
              </div>
              
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Xây dựng đường lối kháng chiến đúng đắn, sáng tạo</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Động viên, tổ chức toàn dân tham gia kháng chiến</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Lãnh đạo các chiến dịch quân sự lớn đến thắng lợi</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-green-800">
                Kết Hợp Sức Mạnh Dân Tộc & Quốc Tế
              </h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Bài học về việc <strong>kết hợp sức mạnh dân tộc với sức mạnh thời đại</strong>, 
                vừa dựa vào lực lượng của nhân dân vừa tranh thủ sự ủng hộ quốc tế.
              </p>
              
              <div className="space-y-3">
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-bold text-gray-800 mb-1">Sức mạnh dân tộc</h3>
                  <p className="text-gray-600 text-sm">
                    Toàn dân đoàn kết, quyết tâm chống giặc ngoại xâm, phát huy sức mạnh của khối đại đoàn kết dân tộc.
                  </p>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-bold text-gray-800 mb-1">Sức mạnh quốc tế</h3>
                  <p className="text-gray-600 text-sm">
                    Tranh thủ sự ủng hộ của các nước xã hội chủ nghĩa, phong trào cộng sản và công nhân quốc tế, 
                    các dân tộc yêu cầu hòa bình trên thế giới.
                  </p>
                </div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-900">
                  💡 <strong>Bài học:</strong> Kết hợp chủ nghĩa yêu nước với chủ nghĩa quốc tế, 
                  vừa tự lực cánh sinh vừa tranh thủ sự ủng hộ từ bên ngoài.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Experiences Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl shadow-xl p-8 text-white mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Lightbulb className="w-10 h-10" />
            <h2 className="text-3xl font-bold">Kinh Nghiệm Quý Báu</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5" />
                  <h3 className="text-xl font-bold">Toàn Dân Kháng Chiến</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Phát huy sức mạnh của toàn dân tộc, mọi tầng lớp nhân dân đều tham gia kháng chiến. 
                  &quot;Già, trẻ, gái, trai ai cũng có nhiệm vụ chiến đấu chống giặc.&quot;
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5" />
                  <h3 className="text-xl font-bold">Toàn Diện Kháng Chiến</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Kháng chiến trên tất cả các mặt: quân sự, chính trị, kinh tế, văn hóa, ngoại giao. 
                  Kết hợp đấu tranh vũ trang với đấu tranh chính trị.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5" />
                  <h3 className="text-xl font-bold">Dựa Vào Dân Để Thắng Giặc</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Tư tưởng &quot;Dân là gốc, dân là nguồn sức mạnh vô tận&quot;. Đảng luôn gắn bó mật thiết với nhân dân, 
                  lấy lợi ích của nhân dân làm mục tiêu phấn đấu.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5" />
                  <h3 className="text-xl font-bold">Kháng Chiến Lâu Dài</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Xác định đường lối kháng chiến trường kỳ, từng bước đẩy lùi địch, 
                  tích lũy lực lượng để giành thắng lợi cuối cùng.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Historical Significance - Expanded */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-8 h-8 text-orange-600" />
            <h2 className="text-3xl font-bold text-gray-800">Ý Nghĩa Lịch Sử Sâu Sắc</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-700 mb-4">
                Đối với Việt Nam
              </h3>
              <ul className="space-y-3 text-gray-700 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>Chấm dứt 9 năm kháng chiến chống thực dân Pháp, giành lại độc lập dân tộc</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>Giải phóng hoàn toàn miền Bắc, tạo nền tảng vững chắc xây dựng CNXH</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>Khẳng định vai trò lãnh đạo tuyệt đối của Đảng Cộng sản Việt Nam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>Tạo tiền đề quan trọng cho cuộc kháng chiến chống Mỹ cứu nước sau này</span>
                </li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-red-700 mb-4">
                Đối với Đông Dương
              </h3>
              <ul className="space-y-3 text-gray-700 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">•</span>
                  <span>Cổ vũ mạnh mẽ nhân dân Lào, Campuchia đấu tranh giải phóng dân tộc</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">•</span>
                  <span>Chấm dứt chiến tranh Đông Dương lần thứ nhất, mở ra kỷ nguyên hòa bình</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">•</span>
                  <span>Hiệp định Giơ-ne-vơ 1954 công nhận độc lập, chủ quyền của 3 nước</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">•</span>
                  <span>Tạo điều kiện thuận lợi cho phong trào cách mạng phát triển trong khu vực</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-700 mb-4">
                Đối với thế giới
              </h3>
              <ul className="space-y-3 text-gray-700 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Cổ vũ phong trào giải phóng dân tộc trên toàn thế giới, đặc biệt châu Á - Phi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Đánh dấu sự suy tàn của chủ nghĩa thực dân cũ trên thế giới</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Khẳng định sức mạnh to lớn của dân tộc nhỏ bé trước các cường quốc</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>&ldquo;Lừng lẫy năm châu, chấn động địa cầu&rdquo; - Tầm vóc lịch sử thế giới</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border-l-4 border-orange-500">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-orange-600" />
              Bài Học Kinh Nghiệm Quý Báu
            </h3>
            <p className="text-gray-700 leading-relaxed text-base">
              Thắng lợi của cuộc kháng chiến 1945-1954 để lại những bài học vô cùng quý báu: 
              <strong> Vai trò lãnh đạo của Đảng là nhân tố quyết định</strong>, 
              phải biết <strong>kết hợp sức mạnh dân tộc với sức mạnh thời đại</strong>, 
              thực hiện đường lối <strong>toàn dân, toàn diện kháng chiến</strong>, 
              và luôn <strong>&ldquo;dựa vào dân để thắng giặc&rdquo;</strong>. 
              Những bài học này có ý nghĩa to lớn đối với công cuộc xây dựng và bảo vệ Tổ quốc hiện nay.
            </p>
          </div>
        </motion.div>

        {/* Conclusion Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-amber-600 to-orange-700 rounded-xl shadow-xl p-12 text-white text-center"
        >
          <Award className="w-16 h-16 mx-auto mb-6" />
          <blockquote className="text-3xl font-bold mb-6 leading-relaxed">
            &quot;Thắng lợi của cuộc kháng chiến chống Pháp 1945-1954 là minh chứng sống động 
            cho vai trò lãnh đạo tuyệt đối của Đảng Cộng sản Việt Nam&quot;
          </blockquote>
          <p className="text-xl text-white/90 leading-relaxed max-w-4xl mx-auto">
            Đảng đã xây dựng đường lối toàn dân, toàn diện kháng chiến, kết hợp sức mạnh 
            dân tộc với sức mạnh thời đại, tạo nên sức mạnh to lớn đánh bại kẻ thù mạnh hơn nhiều lần.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
