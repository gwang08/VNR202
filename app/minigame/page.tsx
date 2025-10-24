"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";
import { Gamepad2, MapPin, Building2, Sword, Heart, Star, Zap, Clock, Package, AlertCircle, Trophy, Target, Shield, BookOpen, CheckCircle, PlayCircle, Timer, Award, Users, Camera, FileText, Mountain, Medal, Map, Video, Globe, Mic, MessageSquare, ScrollText, Building, Search, Newspaper, TreePine, Landmark, Film, Factory, Wheat, School, Swords, Home, ArrowLeft, RefreshCw } from "lucide-react";

export default function Minigame() {
  const [selectedGame, setSelectedGame] = useState<"story" | "mission" | null>(null);
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Gamepad2 className="w-16 h-16 text-purple-600" />
            <h1 className="text-5xl font-bold text-purple-800">
              Minigame Lịch Sử Tương Tác
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Trải nghiệm lịch sử qua gameplay sống động! Nhấn nút, ra quyết định, và khám phá kết quả!
          </p>
          
          {/* Rules Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRules(!showRules)}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-lg"
          >
            <BookOpen className="w-5 h-5" />
            {showRules ? "Ẩn Luật Chơi" : "Xem Luật Chơi"}
          </motion.button>
        </motion.div>

        {/* Rules Section */}
        <AnimatePresence>
          {showRules && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-5xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-10 h-10 text-blue-600" />
                  <h2 className="text-3xl font-bold text-gray-800">Luật Chơi Chi Tiết</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Story Game Rules */}
                  <div className="border-2 border-purple-300 rounded-xl p-6 bg-purple-50">
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-8 h-8 text-purple-600" />
                      <h3 className="text-2xl font-bold text-purple-800">Hành Trình Lịch Sử</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <PlayCircle className="w-5 h-5 text-purple-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Cách chơi:</p>
                          <p className="text-gray-700 text-sm">Bạn là phóng viên năm 1954, di chuyển qua 5 địa điểm lịch sử và đưa ra quyết định tại mỗi nơi.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-purple-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Mục tiêu:</p>
                          <ul className="text-gray-700 text-sm space-y-1">
                            <li>• Thu thập điểm số cao nhất</li>
                            <li>• Xây dựng uy tín với nhân dân</li>
                            <li>• Khám phá nhiều câu chuyện lịch sử</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-purple-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Điểm số:</p>
                          <ul className="text-gray-700 text-sm space-y-1">
                            <li><Star className="w-4 h-4 inline text-yellow-500" /> Điểm số: +10 đến +40 mỗi hành động</li>
                            <li><Heart className="w-4 h-4 inline text-red-500" /> Uy tín: +5 đến +25 mỗi lựa chọn</li>
                            <li><Package className="w-4 h-4 inline text-green-500" /> Khám phá: 5 phát hiện lịch sử</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-purple-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Kết thúc:</p>
                          <ul className="text-gray-700 text-sm space-y-1">
                            <li>⭐⭐⭐ Xuất sắc: 150+ điểm, 80+ uy tín</li>
                            <li>⭐⭐ Giỏi: 100+ điểm, 60+ uy tín</li>
                            <li>⭐ Mới vào nghề: Dưới 100 điểm</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mission Game Rules */}
                  <div className="border-2 border-orange-300 rounded-xl p-6 bg-orange-50">
                    <div className="flex items-center gap-2 mb-4">
                      <Sword className="w-8 h-8 text-orange-600" />
                      <h3 className="text-2xl font-bold text-orange-800">Quản Lý Tài Nguyên</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <PlayCircle className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Cách chơi:</p>
                          <p className="text-gray-700 text-sm">Chọn vai trò (Miền Bắc/Miền Nam) và phân bổ tài nguyên thông minh trong 60 giây!</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Timer className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Thời gian:</p>
                          <p className="text-gray-700 text-sm">60 giây đếm ngược - Click nhanh để đạt điểm cao!</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Tài nguyên:</p>
                          <ul className="text-gray-700 text-sm space-y-1">
                            <li><Package className="w-4 h-4 inline text-yellow-500" /> Lương thực: 100 ban đầu</li>
                            <li><Shield className="w-4 h-4 inline text-red-500" /> Quân sự: 100 ban đầu</li>
                            <li><Heart className="w-4 h-4 inline text-pink-500" /> Tinh thần: 100 ban đầu</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Hành động:</p>
                          <p className="text-gray-700 text-sm">4 loại hành động khác nhau - mỗi hành động tiêu tốn tài nguyên nhưng cho điểm thưởng</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-bold text-gray-800">Kết thúc:</p>
                          <ul className="text-gray-700 text-sm space-y-1">
                            <li>⭐⭐⭐ Xuất sắc: 500+ điểm</li>
                            <li>⭐⭐ Giỏi: 300+ điểm</li>
                            <li>⭐ Cần cải thiện: Dưới 300 điểm</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedGame ? (
          /* Game Selection */
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="cursor-pointer"
              onClick={() => setSelectedGame("story")}
            >
              <div className="relative bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-2xl shadow-2xl overflow-hidden text-white h-full group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
                <div className="relative p-8 z-10">
                  <MapPin className="w-16 h-16 mb-4 animate-bounce" />
                  <h2 className="text-3xl font-bold mb-4">Hành Trình Lịch Sử</h2>
                  <p className="text-lg mb-6 text-white/90">
                    Nhấn vào bản đồ để di chuyển qua 5 địa điểm lịch sử! 
                    Mỗi quyết định tạo ra hậu quả khác nhau!
                  </p>
                  
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      Gameplay:
                    </h3>
                    <ul className="space-y-1 text-sm">
                      <li>Click vào địa điểm trên bản đồ</li>
                      <li>Nhấn nút hành động nhanh</li>
                      <li>Thu thập điểm và mở khóa ending</li>
                      <li>Theo dõi progress bar</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-400 text-purple-900 px-6 py-3 rounded-full font-bold text-center animate-pulse">
                    Chơi ngay
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="cursor-pointer"
              onClick={() => setSelectedGame("mission")}
            >
              <div className="relative bg-gradient-to-br from-red-500 via-orange-600 to-yellow-500 rounded-2xl shadow-2xl overflow-hidden text-white h-full group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
                <div className="relative p-8 z-10">
                  <Sword className="w-16 h-16 mb-4 animate-bounce" />
                  <h2 className="text-3xl font-bold mb-4">Quản Lý Tài Nguyên</h2>
                  <p className="text-lg mb-6 text-white/90">
                    Phân bổ tài nguyên thông minh! Click để xây dựng, 
                    chiến đấu và phát triển đất nước!
                  </p>
                  
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Gameplay:
                    </h3>
                    <ul className="space-y-1 text-sm">
                      <li>Nhấn nút để xây dựng cơ sở hạ tầng</li>
                      <li>Click chiến đấu để bảo vệ lãnh thổ</li>
                      <li>Quản lý 3 thanh tài nguyên</li>
                      <li>Hoàn thành trong thời gian giới hạn</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-400 text-red-900 px-6 py-3 rounded-full font-bold text-center animate-pulse">
                    Chơi ngay
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : selectedGame === "story" ? (
          <InteractiveStoryGame onBack={() => setSelectedGame(null)} />
        ) : (
          <ResourceManagementGame onBack={() => setSelectedGame(null)} />
        )}
      </div>
    </div>
  );
}

// Interactive Story Game với Map
function InteractiveStoryGame({ onBack }: { onBack: () => void }) {
  const [currentLocation, setCurrentLocation] = useState(0);
  const [score, setScore] = useState(0);
  const [reputation, setReputation] = useState(50);
  const [discoveries, setDiscoveries] = useState<string[]>([]);
  const [gameEnded, setGameEnded] = useState(false);

  const locations = [
    {
      id: 1,
      name: "Hà Nội",
      year: "1954",
      icon: <Building2 className="w-16 h-16" />,
      description: "Thủ đô vừa được giải phóng. Người dân đang ăn mừng chiến thắng!",
      actions: [
        { 
          icon: <Users className="w-5 h-5" />,
          text: "Phỏng vấn dân thường", 
          scoreChange: 10, 
          repChange: 15,
          discovery: "Câu chuyện cảm động của người dân"
        },
        { 
          icon: <Camera className="w-5 h-5" />,
          text: "Chụp ảnh bộ đội", 
          scoreChange: 15, 
          repChange: 10,
          discovery: "Hình ảnh lịch sử quý giá"
        },
        { 
          icon: <FileText className="w-5 h-5" />,
          text: "Ghi chép tại hiện trường", 
          scoreChange: 20, 
          repChange: 5,
          discovery: "Tài liệu chi tiết về ngày giải phóng"
        }
      ]
    },
    {
      id: 2,
      name: "Điện Biên Phủ",
      year: "Tháng 5/1954",
      icon: <Mountain className="w-16 h-16" />,
      description: "Chiến trường vĩ đại! Dấu tích chiến thắng lừng lẫy năm châu!",
      actions: [
        { 
          icon: <Medal className="w-5 h-5" />,
          text: "Phỏng vấn chiến sĩ", 
          scoreChange: 25, 
          repChange: 20,
          discovery: "Anh hùng kể chuyện chiến đấu"
        },
        { 
          icon: <Map className="w-5 h-5" />,
          text: "Khảo sát chiến trường", 
          scoreChange: 20, 
          repChange: 15,
          discovery: "Chiến thuật xuất sắc của ta"
        },
        { 
          icon: <Video className="w-5 h-5" />,
          text: "Quay phim hiện trường", 
          scoreChange: 30, 
          repChange: 10,
          discovery: "Video tư liệu quý hiếm"
        }
      ]
    },
    {
      id: 3,
      name: "Giơ-ne-vơ",
      year: "Tháng 7/1954",
      icon: <Globe className="w-16 h-16" />,
      description: "Hội nghị quốc tế! Việt Nam đang được thế giới công nhận!",
      actions: [
        { 
          icon: <Mic className="w-5 h-5" />,
          text: "Phỏng vấn đoàn đàm phán", 
          scoreChange: 15, 
          repChange: 25,
          discovery: "Góc nhìn ngoại giao"
        },
        { 
          icon: <MessageSquare className="w-5 h-5" />,
          text: "Trao đổi với báo chí nước ngoài", 
          scoreChange: 25, 
          repChange: 20,
          discovery: "Dư luận quốc tế ủng hộ"
        },
        { 
          icon: <ScrollText className="w-5 h-5" />,
          text: "Thu thập tài liệu", 
          scoreChange: 20, 
          repChange: 15,
          discovery: "Hiệp định Giơ-ne-vơ chi tiết"
        }
      ]
    },
    {
      id: 4,
      name: "Sài Gòn",
      year: "1955",
      icon: <Building className="w-16 h-16" />,
      description: "Miền Nam sau Hiệp định. Tình hình phức tạp đang diễn ra...",
      actions: [
        { 
          icon: <Users className="w-5 h-5" />,
          text: "Gặp gỡ người dân", 
          scoreChange: 15, 
          repChange: 20,
          discovery: "Tâm tư nhân dân miền Nam"
        },
        { 
          icon: <Search className="w-5 h-5" />,
          text: "Quan sát tình hình", 
          scoreChange: 20, 
          repChange: 15,
          discovery: "Âm mưu của Mỹ-Diệm"
        },
        { 
          icon: <Newspaper className="w-5 h-5" />,
          text: "Viết bài báo", 
          scoreChange: 25, 
          repChange: 10,
          discovery: "Phân tích chính trị sâu sắc"
        }
      ]
    },
    {
      id: 5,
      name: "Việt Bắc",
      year: "1954",
      icon: <TreePine className="w-16 h-16" />,
      description: "Căn cứ địa cách mạng! Nơi Đảng lãnh đạo cả nước!",
      actions: [
        { 
          icon: <Landmark className="w-5 h-5" />,
          text: "Tìm hiểu lịch sử căn cứ", 
          scoreChange: 30, 
          repChange: 25,
          discovery: "Truyền thống vẻ vang"
        },
        { 
          icon: <BookOpen className="w-5 h-5" />,
          text: "Thu thập tài liệu Đảng", 
          scoreChange: 35, 
          repChange: 20,
          discovery: "Văn kiện lịch sử quý báu"
        },
        { 
          icon: <Film className="w-5 h-5" />,
          text: "Làm phim tài liệu", 
          scoreChange: 40, 
          repChange: 15,
          discovery: "Phim tư liệu hoàn chỉnh"
        }
      ]
    }
  ];

  const handleAction = (action: any) => {
    setScore(score + action.scoreChange);
    setReputation(Math.min(100, reputation + action.repChange));
    setDiscoveries([...discoveries, action.discovery]);
    
    if (currentLocation < locations.length - 1) {
      setTimeout(() => setCurrentLocation(currentLocation + 1), 500);
    } else {
      setTimeout(() => setGameEnded(true), 500);
    }
  };

  const getEnding = () => {
    if (score >= 150 && reputation >= 80) {
      return {
        title: "Phóng Viên Xuất Sắc Nhất",
        description: "Bạn đã thu thập đầy đủ thông tin, tạo được uy tín cao và hoàn thành xuất sắc nhiệm vụ! Bài báo của bạn sẽ đi vào lịch sử!",
        badge: "⭐⭐⭐"
      };
    } else if (score >= 100 && reputation >= 60) {
      return {
        title: "Phóng Viên Giỏi",
        description: "Bạn đã làm tốt công việc của mình. Các bài viết chất lượng và được nhiều người tin tưởng!",
        badge: "⭐⭐"
      };
    } else {
      return {
        title: "Phóng Viên Mới Vào Nghề",
        description: "Bạn cần cải thiện kỹ năng phỏng vấn và xây dựng mối quan hệ. Hãy thử lại!",
        badge: "⭐"
      };
    }
  };

  if (gameEnded) {
    const ending = getEnding();
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 rounded-2xl shadow-2xl p-12 text-center text-white">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6" />
          </motion.div>
          
          <h2 className="text-5xl font-bold mb-4">{ending.title}</h2>
          <div className="text-3xl mb-6">{ending.badge}</div>
          
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl mb-6">
            <p className="text-xl mb-4">{ending.description}</p>
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-white/20 p-4 rounded-lg">
                <Star className="w-8 h-8 mx-auto mb-2" />
                <p className="text-2xl font-bold">{score}</p>
                <p className="text-sm">Điểm số</p>
              </div>
              <div className="bg-white/20 p-4 rounded-lg">
                <Heart className="w-8 h-8 mx-auto mb-2" />
                <p className="text-2xl font-bold">{reputation}%</p>
                <p className="text-sm">Uy tín</p>
              </div>
              <div className="bg-white/20 p-4 rounded-lg">
                <Package className="w-8 h-8 mx-auto mb-2" />
                <p className="text-2xl font-bold">{discoveries.length}</p>
                <p className="text-sm">Khám phá</p>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center justify-center gap-2">
              <Package className="w-6 h-6" />
              Những phát hiện của bạn:
            </h3>
            <div className="grid md:grid-cols-2 gap-2 text-sm text-left">
              {discoveries.map((discovery, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 p-3 rounded-lg"
                >
                  ✓ {discovery}
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setCurrentLocation(0);
                setScore(0);
                setReputation(50);
                setDiscoveries([]);
                setGameEnded(false);
              }}
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition text-lg flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Chơi lại
            </button>
            <button
              onClick={onBack}
              className="bg-gray-800 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-700 transition text-lg flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Quay lại
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const location = locations[currentLocation];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <button
        onClick={onBack}
        className="mb-6 text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2 text-lg"
      >
        ← Quay lại chọn game
      </button>

      {/* Game Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Điểm số</p>
              <p className="text-2xl font-bold text-purple-600">{score}</p>
            </div>
            <Star className="w-10 h-10 text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Uy tín</p>
              <p className="text-2xl font-bold text-pink-600">{reputation}%</p>
            </div>
            <Heart className="w-10 h-10 text-red-500" />
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-red-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${reputation}%` }}
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Địa điểm</p>
              <p className="text-2xl font-bold text-blue-600">{currentLocation + 1}/5</p>
            </div>
            <MapPin className="w-10 h-10 text-blue-500" />
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentLocation + 1) / 5) * 100}%` }}
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Khám phá</p>
              <p className="text-2xl font-bold text-green-600">{discoveries.length}</p>
            </div>
            <Package className="w-10 h-10 text-green-500" />
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-2 text-white">{location.icon}</div>
              <h2 className="text-4xl font-bold">{location.name}</h2>
              <p className="text-xl opacity-90">{location.year}</p>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Target className="w-16 h-16" />
            </motion.div>
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLocation}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-8">
                <p className="text-xl text-gray-700 leading-relaxed">{location.description}</p>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Zap className="w-8 h-8 text-yellow-500" />
                Chọn hành động của bạn:
              </h3>

              <div className="grid gap-4">
                {location.actions.map((action, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAction(action)}
                    className="group relative bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-xl text-white text-left overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          {action.icon}
                          <p className="text-xl font-bold">{action.text}</p>
                        </div>
                      </div>
                      
                      <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Zap className="w-8 h-8" />
                      </motion.div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// Resource Management Game
function ResourceManagementGame({ onBack }: { onBack: () => void }) {
  const [selectedRole, setSelectedRole] = useState<"north" | "south" | null>(null);
  const [turn, setTurn] = useState(1);
  const [resources, setResources] = useState({ food: 100, military: 100, morale: 100 });
  const [score, setScore] = useState(0);
  const [events, setEvents] = useState<string[]>([]);
  const [gameEnded, setGameEnded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isPlaying && timeLeft > 0 && !gameEnded) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameEnded) {
      setGameEnded(true);
    }
  }, [timeLeft, isPlaying, gameEnded]);

  const northActions = [
    {
      name: "Xây nhà máy",
      icon: <Factory className="w-10 h-10" />,
      cost: { food: 20, military: 0, morale: 10 },
      reward: 50,
      event: "Xây dựng nhà máy thành công!"
    },
    {
      name: "Đào tạo bộ đội",
      icon: <Medal className="w-10 h-10" />,
      cost: { food: 30, military: 0, morale: 20 },
      reward: 40,
      event: "Lực lượng quân sự tăng cường!"
    },
    {
      name: "Phát triển nông nghiệp",
      icon: <Wheat className="w-10 h-10" />,
      cost: { food: 0, military: 20, morale: 10 },
      reward: 60,
      event: "Mùa màng bội thu!"
    },
    {
      name: "Xây trường học",
      icon: <School className="w-10 h-10" />,
      cost: { food: 15, military: 15, morale: 0 },
      reward: 45,
      event: "Giáo dục phát triển!"
    }
  ];

  const southActions = [
    {
      name: "Tổ chức du kích",
      icon: <Swords className="w-10 h-10" />,
      cost: { food: 25, military: 0, morale: 15 },
      reward: 55,
      event: "Du kích chiến thắng!"
    },
    {
      name: "Vận động quần chúng",
      icon: <Users className="w-10 h-10" />,
      cost: { food: 20, military: 20, morale: 0 },
      reward: 50,
      event: "Nhân dân ủng hộ!"
    },
    {
      name: "Xây căn cứ địa",
      icon: <Home className="w-10 h-10" />,
      cost: { food: 30, military: 0, morale: 20 },
      reward: 65,
      event: "Căn cứ vững chắc!"
    },
    {
      name: "Chiến đấu bảo vệ",
      icon: <Shield className="w-10 h-10" />,
      cost: { food: 35, military: 0, morale: 25 },
      reward: 70,
      event: "Đánh trả thành công!"
    }
  ];

  const actions = selectedRole === "north" ? northActions : southActions;

  const handleAction = (action: { name: string; icon: React.ReactNode; cost: { food: number; military: number; morale: number }; reward: number; event: string }) => {
    if (
      resources.food >= action.cost.food &&
      resources.military >= action.cost.military &&
      resources.morale >= action.cost.morale
    ) {
      // eslint-disable-next-line react-hooks/purity
      const foodBonus = Math.floor(Math.random() * 20);
      // eslint-disable-next-line react-hooks/purity
      const militaryBonus = Math.floor(Math.random() * 20);
      // eslint-disable-next-line react-hooks/purity
      const moraleBonus = Math.floor(Math.random() * 20);
      
      setResources({
        food: resources.food - action.cost.food + foodBonus,
        military: resources.military - action.cost.military + militaryBonus,
        morale: resources.morale - action.cost.morale + moraleBonus
      });
      setScore(score + action.reward);
      setEvents([...events, action.event]);
      setTurn(turn + 1);
    }
  };

  const startGame = (role: "north" | "south") => {
    setSelectedRole(role);
    setIsPlaying(true);
  };

  const getResult = () => {
    if (score >= 500) {
      return {
        title: "Lãnh Đạo Xuất Sắc",
        description: `Bạn đã quản lý ${selectedRole === "north" ? "miền Bắc" : "miền Nam"} rất tốt! Tài nguyên được phân bổ hợp lý và đạt mục tiêu vượt trội!`,
        badge: "⭐⭐⭐"
      };
    } else if (score >= 300) {
      return {
        title: "Lãnh Đạo Giỏi",
        description: `Bạn đã hoàn thành tốt nhiệm vụ quản lý ${selectedRole === "north" ? "miền Bắc" : "miền Nam"}!`,
        badge: "⭐⭐"
      };
    } else {
      return {
        title: "Cần cải thiện",
        description: "Hãy cân nhắc kỹ hơn trong việc phân bổ tài nguyên!",
        badge: "⭐"
      };
    }
  };

  if (!selectedRole) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto"
      >
        <button
          onClick={onBack}
          className="mb-6 text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2 text-lg"
        >
          ← Quay lại chọn game
        </button>

        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Chọn vai trò của bạn
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            onClick={() => startGame("north")}
            className="cursor-pointer"
          >
            <div className="relative bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 rounded-2xl shadow-2xl p-8 text-white h-full group overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              <div className="relative z-10">
                <Building2 className="w-20 h-20 mb-4 animate-bounce" />
                <h3 className="text-3xl font-bold mb-4 flex items-center gap-2"><Building2 className="w-7 h-7" />Xây dựng miền Bắc</h3>
                <p className="mb-6 text-lg">
                  Click nhanh để xây dựng nhà máy, đào tạo quân đội, phát triển nông nghiệp trong 60 giây!
                </p>
                
                <div className="bg-white/20 p-4 rounded-lg space-y-2 mb-6">
                  <p className="font-bold flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Gameplay:
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>60 giây để click nhiều nhất</li>
                    <li>4 loại hành động khác nhau</li>
                    <li>Quản lý 3 thanh tài nguyên</li>
                    <li>Đạt điểm cao nhất có thể</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400 text-blue-900 px-6 py-4 rounded-full font-bold text-center text-xl animate-pulse">
                  🎮 Bắt đầu ngay!
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            onClick={() => startGame("south")}
            className="cursor-pointer"
          >
            <div className="relative bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 rounded-2xl shadow-2xl p-8 text-white h-full group overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              <div className="relative z-10">
                <Sword className="w-20 h-20 mb-4 animate-bounce" />
                <h3 className="text-3xl font-bold mb-4 flex items-center gap-2"><Sword className="w-7 h-7" />Chiến đấu miền Nam</h3>
                <p className="mb-6 text-lg">
                  Click nhanh để tổ chức du kích, vận động quần chúng, xây căn cứ trong 60 giây!
                </p>
                
                <div className="bg-white/20 p-4 rounded-lg space-y-2 mb-6">
                  <p className="font-bold flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Gameplay:
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>60 giây đếm ngược</li>
                    <li>4 chiến thuật khác nhau</li>
                    <li>Cân bằng tài nguyên</li>
                    <li>Giành chiến thắng</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400 text-red-900 px-6 py-4 rounded-full font-bold text-center text-xl animate-pulse">
                  🎮 Bắt đầu ngay!
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (gameEnded) {
    const result = getResult();
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 rounded-2xl shadow-2xl p-12 text-center text-white">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6" />
          </motion.div>
          
          <h2 className="text-5xl font-bold mb-4">{result.title}</h2>
          <div className="text-3xl mb-6">{result.badge}</div>
          
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl mb-6">
            <p className="text-xl mb-6">{result.description}</p>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white/20 p-4 rounded-lg">
                <Trophy className="w-8 h-8 mx-auto mb-2" />
                <p className="text-3xl font-bold">{score}</p>
                <p className="text-sm">Tổng điểm</p>
              </div>
              <div className="bg-white/20 p-4 rounded-lg">
                <Package className="w-8 h-8 mx-auto mb-2" />
                <p className="text-3xl font-bold">{resources.food}</p>
                <p className="text-sm">Lương thực</p>
              </div>
              <div className="bg-white/20 p-4 rounded-lg">
                <Shield className="w-8 h-8 mx-auto mb-2" />
                <p className="text-3xl font-bold">{resources.military}</p>
                <p className="text-sm">Quân sự</p>
              </div>
              <div className="bg-white/20 p-4 rounded-lg">
                <Heart className="w-8 h-8 mx-auto mb-2" />
                <p className="text-3xl font-bold">{resources.morale}</p>
                <p className="text-sm">Tinh thần</p>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl mb-8 max-h-40 overflow-y-auto">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ScrollText className="w-5 h-5" />Lịch sử hành động ({events.length} lượt):</h3>
            <div className="space-y-2 text-sm">
              {events.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/10 p-2 rounded text-left"
                >
                  {index + 1}. {event}
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setSelectedRole(null);
                  setTurn(1);
                  setResources({ food: 100, military: 100, morale: 100 });
                  setScore(0);
                  setEvents([]);
                  setGameEnded(false);
                  setTimeLeft(60);
                  setIsPlaying(false);
                }}
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition text-lg flex items-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Chơi lại
              </button>
              <button
                onClick={onBack}
                className="bg-gray-800 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-700 transition text-lg flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <button
        onClick={() => setSelectedRole(null)}
        className="mb-6 text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2 text-lg"
      >
        ← Chọn lại vai trò
      </button>

      {/* Timer and Stats */}
      <div className="grid md:grid-cols-5 gap-4 mb-6">
        <div className={`${timeLeft <= 10 ? "animate-pulse" : ""} bg-gradient-to-r ${timeLeft <= 10 ? "from-red-500 to-orange-500" : "from-purple-500 to-pink-500"} rounded-xl shadow-lg p-4 text-white`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Thời gian</p>
              <p className="text-4xl font-bold">{timeLeft}s</p>
            </div>
            <Clock className="w-12 h-12" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl shadow-lg p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Lương thực</p>
              <p className="text-3xl font-bold">{resources.food}</p>
            </div>
            <Package className="w-10 h-10" />
          </div>
          <div className="w-full bg-white/30 rounded-full h-2 mt-2">
            <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${resources.food}%` }} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Quân sự</p>
              <p className="text-3xl font-bold">{resources.military}</p>
            </div>
            <Shield className="w-10 h-10" />
          </div>
          <div className="w-full bg-white/30 rounded-full h-2 mt-2">
            <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${resources.military}%` }} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-pink-500 to-red-500 rounded-xl shadow-lg p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Tinh thần</p>
              <p className="text-3xl font-bold">{resources.morale}</p>
            </div>
            <Heart className="w-10 h-10" />
          </div>
          <div className="w-full bg-white/30 rounded-full h-2 mt-2">
            <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${resources.morale}%` }} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl shadow-lg p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Điểm số</p>
              <p className="text-3xl font-bold">{score}</p>
            </div>
            <Star className="w-10 h-10" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-3">
          <Zap className="w-10 h-10 text-yellow-500" />
          {selectedRole === "north" ? "Xây dựng miền Bắc" : "Chiến đấu miền Nam"}
        </h2>
        
        <div className="grid md:grid-cols-2 gap-4">
          {actions.map((action, index) => {
            const canAfford = 
              resources.food >= action.cost.food &&
              resources.military >= action.cost.military &&
              resources.morale >= action.cost.morale;
              
            return (
              <motion.button
                key={index}
                whileHover={canAfford ? { scale: 1.05 } : {}}
                whileTap={canAfford ? { scale: 0.95 } : {}}
                onClick={() => canAfford && handleAction(action)}
                disabled={!canAfford}
                className={`relative group p-6 rounded-xl text-left transition-all ${
                  canAfford 
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-2xl cursor-pointer" 
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={canAfford ? "text-white" : "text-gray-400"}>{action.icon}</div>
                  {canAfford && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Zap className="w-8 h-8" />
                    </motion.div>
                  )}
                  {!canAfford && <AlertCircle className="w-8 h-8" />}
                </div>
                
                <h3 className="text-2xl font-bold">{action.name}</h3>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
