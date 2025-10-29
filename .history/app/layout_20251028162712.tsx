/*
 * @Description: 
 * @Author: peizixuan
 * @Date: 2025-08-21 15:34:02
 * @LastEditors: peizixuan
 * @LastEditTime: 2025-10-28 16:26:57
 */
import "@/app/ui/global.css";
import { inter } from "@/app/ui/fonts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
      {/* <body className={`${inter.className} antialiased`}>{children}</body> */}
    </html>
  );
}
