/*
 * @Description: 
 * @Author: peizixuan
 * @Date: 2025-10-28 17:18:08
 * @LastEditors: peizixuan
 * @LastEditTime: 2025-10-28 17:18:47
 */
import SideNav from "@/app/ui/dashboard/sidenav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
