/*
 * @Description: 
 * @Author: peizixuan
 * @Date: 2025-08-21 15:34:02
 * @LastEditors: peizixuan
 * @LastEditTime: 2025-10-28 11:50:08
 */
import "@/app/ui/global.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
