'use client';
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { usePathname } from "next/navigation";
export function Navbar() {
    const navItems = [
        {
            name: "首页",
            link: "/",
        },
        {
            name: "项目列表",
            link: "/projects",
        },
        {
            name: "创建项目",
            link: "/create",
        }
    ]
    return (
        <div className="bg-[#ffffff] border-b border-[#e5e7eb]">
            <div className="container mx-auto flex items-center justify-between py-4">
                <div className="flex items-center space-x-4">
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">F</span></div>
                        <div className="text-2xl font-bold">FoundMe</div>
                    </Link>
                    <div className="flex items-center space-x-4">
                        {navItems.map((item) => (
                            <Link key={item.name} href={item.link} className={`text-sm font-medium text-[#1f2937] hover:text-[#3b82f6] hover:bg-[#eff6ff] px-2 py-1 rounded-md ${usePathname() === item.link ? "text-[#3b82f6] bg-[#eff6ff]" : ""}`}>
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
                <div>
                    <ConnectButton />
                </div>
            </div>
        </div>
    );
}