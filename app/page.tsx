"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Timeline from "@/components/Timeline";
import AnimatedStars from "@/components/AnimatedStars";
import { ArrowRight, Flag, Users, Gamepad2 } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-red-900 via-red-700 to-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583427920008-bb9e27878bbb?w=1920')] bg-cover bg-center opacity-20" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Lịch Sử Đảng 1945-1975
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Khám phá hành trình vẻ vang của Đảng Cộng sản Việt Nam qua hai cuộc kháng chiến lịch sử
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Link
                href="#timeline"
                className="inline-flex items-center gap-2 bg-yellow-400 text-red-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-300 transition-all shadow-2xl hover:shadow-yellow-400/50 hover:scale-105"
              >
                Bắt đầu khám phá
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated stars/particles */}
        <AnimatedStars />
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-gray-800"
          >
            Khám Phá Nội Dung
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Kháng chiến chống Pháp",
                description: "Đại hội II, Điện Biên Phủ và chiến thắng lịch sử",
                icon: Flag,
                href: "/khang-chien-phap",
                color: "from-red-500 to-orange-500"
              },
              {
                title: "Ý nghĩa lịch sử",
                description: "Bài học và kinh nghiệm lãnh đạo của Đảng",
                icon: Users,
                href: "/y-nghia-lich-su",
                color: "from-blue-500 to-cyan-500"
              },
              {
                title: "Cách mạng hai miền",
                description: "Xây dựng miền Bắc, kháng chiến miền Nam",
                icon: Flag,
                href: "/cach-mang-hai-mien",
                color: "from-green-500 to-emerald-500"
              },
              {
                title: "Minigame",
                description: "Trải nghiệm lịch sử qua trò chơi tương tác",
                icon: Gamepad2,
                href: "/minigame",
                color: "from-purple-500 to-pink-500"
              }
            ].map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Link href={card.href}>
                  <div className={`h-full bg-gradient-to-br ${card.color} p-6 rounded-xl shadow-lg text-white cursor-pointer transition-all hover:shadow-2xl`}>
                    <card.icon className="w-12 h-12 mb-4" />
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-white/90">{card.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline">
        <Timeline />
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-red-800 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Sẵn sàng trải nghiệm?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Hãy chơi minigame để hiểu sâu hơn về lịch sử và vai trò của Đảng trong hai cuộc kháng chiến
            </p>
            <Link
              href="/minigame"
              className="inline-flex items-center gap-2 bg-yellow-400 text-red-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-300 transition-all shadow-xl"
            >
              <Gamepad2 className="w-6 h-6" />
              Chơi Minigame
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
