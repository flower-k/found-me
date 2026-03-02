'use client'
import Layout from "@/components/Layout";
import { useAccount, useReadContract } from "wagmi";
import { FOUNDME_ADDRESS, FOUNDME_ABI } from "@/lib/contract";
import CreateForm from "@/components/CreateForm";

export default function Create() {
    const { address, isConnected } = useAccount();
    const { data: owner } = useReadContract({
        address: FOUNDME_ADDRESS,
        abi: FOUNDME_ABI,
        functionName: "owner",
    });
    const isOwner = address && owner && address.toLowerCase() === (owner as string).toLowerCase();
    if (!isConnected) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-8">
                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                                <span className="text-4xl">🔐</span>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xl font-semibold text-gray-800">请先连接钱包</p>
                                <p className="text-gray-500">连接钱包后即可创建项目</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Layout>
        )
    }
    if (!isOwner) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-8">
                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="w-20 h-20 bg-linear-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                                <span className="text-4xl">🔐</span>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xl font-semibold text-gray-800">您不是项目所有者</p>
                                <p className="text-gray-500">只有项目所有者才能创建项目</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Layout>
        )
    }
    return (
        <Layout>
            <div className="max-w-2xl mx-auto mt-8">
                <div className="max-w-6xl mx-auto text-center py-16">
                    <h2 className="text-4xl font-bold text-gray-800 mb-8">创建新项目</h2>
                    <p className="text-gray-600 leading-relaxed">创建一个新的众筹项目，让社区支持你的想法</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-12">
                    <CreateForm />
                </div>
            </div>
        </Layout>
    )
}