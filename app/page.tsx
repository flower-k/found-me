import Layout from "@/components/Layout";
import Link from "next/link";
export default function Home() {
    return (
        <Layout>
            {/* Hero Section */}
            <div className="max-w-6xl mx-auto text-center py-16">
                <div className="w-24 h-24 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl inline-flex items-center justify-center shadow-lg mb-6">
                    <span className="text-white font-bold text-5xl">F</span>
                </div>
                <h1 className="text-5xl font-bold bg-linear-to-br from-blue-500 to-purple-600 text-transparent bg-clip-text mb-4">
                    FoundMe
                </h1>
                <p className="text-xl text-gray-700 mb-2">基于区块链的去中心化众筹平台</p>
                <p className="text-lg text-gray-500">
                    让每一个想法都有机会实现
                </p>
            </div>

            {/* Features Section */}
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <Link href="/projects" className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">浏览项目</h3>
                        <p className="text-gray-600 leading-relaxed">查看所有正在进行的众筹项目，支持你感兴趣的想法</p>
                    </Link>

                    {/* Card 2 */}
                    <Link href="/create" className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">创建项目</h3>
                        <p className="text-gray-600 leading-relaxed">发起你的众筹项目，让社区支持你的梦想</p>
                    </Link>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-6xl mx-auto text-center py-16">
                <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-3xl p-12 text-white">
                    <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
                    <p className="text-lg mb-8 text-blue-100">加入我们的社区，开启你的众筹之旅</p>
                </div>
            </div>
        </Layout>
    )
}
