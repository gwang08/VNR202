import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lịch sử Đảng 1945-1975 | Website Sáng Tạo",
  description: "Khám phá lịch sử Đảng Cộng sản Việt Nam qua hai cuộc kháng chiến 1945-1975 với minigame tương tác",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2025 VNR202 - Lịch sử Đảng 1945-1975. Được tạo bởi nhóm sinh viên.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
