'use client'
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { useReadContract, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { FOUNDME_ADDRESS, FOUNDME_ABI } from "@/lib/contract";
import { formatEther, parseEther } from "viem";

export default function Projects() {
    const [projects, setProjects] = useState<number[]>([]);
    useEffect(() => {
        const indices: number[] = [];
        for (let i = 0; i < 50; i++) {
            indices.push(i);
        }
        setProjects(indices);
    }, []);
    return (
        <Layout>
            {/* Projects Section */}
            <div className="max-w-6xl mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">项目列表</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        浏览所有正在进行的众筹项目，支持你感兴趣的项目
                    </p>
                </div>

                {/* Project List */}
                <div className="space-y-6">
                    {/* Project Card 1 */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {projects.map((index) => (
                            <ProjectCardWrapper key={index} projectIndex={index} />
                        ))}
                    </div>
                    {projects.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">📭</div>
                            <h3 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-2">
                                暂无项目
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400">
                                还没有项目被创建，快去创建一个吧！
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    )
}

function ProjectCardWrapper({ projectIndex }: { projectIndex: number }) {
    const { data: project, isLoading } = useReadContract({
        address: FOUNDME_ADDRESS,
        abi: FOUNDME_ABI,
        functionName: "projects",
        args: [projectIndex],
    }) as { data: Array<{ name: string; goalAmount: bigint; description: string; received: bigint }> | undefined, isLoading: boolean };
    if (!isLoading && (!project || !project[0])) {
        return null;
    }
    if (isLoading) {
        return (
            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-6 border border-zinc-200 dark:border-zinc-800">
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4"></div>
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-2/3"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
                </div>
            </div>
        );
    }
    return (
        <ProjectCard projectIndex={projectIndex} />
    )
}

function ProjectCard({ projectIndex }: { projectIndex: number }) {
    const [fundAmount, setFundAmount] = useState<string>("");
    const [showRecords, setShowRecords] = useState<boolean>(false);
    const { writeContract, data: hash, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    })
    const { data: project } = useReadContract({
        address: FOUNDME_ADDRESS as `0x${string}`,
        abi: FOUNDME_ABI,
        functionName: "projects",
        args: [projectIndex],
    })
    if (!project) {
        return null;
    }

    const { data: records } = useReadContract({
        address: FOUNDME_ADDRESS as `0x${string}`,
        abi: FOUNDME_ABI,
        functionName: "getFoundRedocrds",
        args: [projectIndex],
    }) as { data: Array<{ amount: bigint; founder: string }> | undefined };

    const handleFund = async () => {
        if (!fundAmount || parseFloat(fundAmount) <= 0) {
            alert("请输入资助金额");
            return;
        }

        try {
            writeContract({
                address: FOUNDME_ADDRESS,
                abi: FOUNDME_ABI,
                functionName: "foundProject",
                args: [projectIndex],
                value: parseEther(fundAmount)
            })
        } catch (error) {
            console.error("资助项目失败:", error);
        }
    }

    const [name, goalAmount, descption, received] = project as [string, bigint, string, bigint];

    const progress = goalAmount > 0 ? (Number(received) / Number(goalAmount)) * 100 : 0;
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="mb-6">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-bold text-black dark:text-zinc-50">
                        {name}
                    </h3>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold">
                        项目 #{projectIndex}
                    </span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {descption}
                </p>
            </div>
            <div className="mb-6 p-4 bg-linear-to-t from-blue-50 to-purple-50 dark:from-zinc-800 dark:to-zinc-800 rounded-lg">
                <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-black dark:text-zinc-50">
                        已筹金额
                    </div>
                    <div className="text-2xl font-bold text-black dark:text-zinc-50">
                        {formatEther(received)} ETH
                    </div>
                </div>
                <div className="mb-4">
                    <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-linear-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-black dark:text-zinc-50">
                        目标金额{formatEther(goalAmount)} ETH
                    </div>
                    <div className="text-2xl font-bold text-black dark:text-zinc-50">
                        {progress.toFixed(2)}%
                    </div>
                </div>
            </div>
            <div className="flex gap-3 mb-4">
                <input
                    type="number"
                    step="0.001"
                    min="0"
                    placeholder="输入资助金额 (ETH)"
                    value={fundAmount}
                    onChange={(e) => setFundAmount(e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button
                    onClick={handleFund}
                    disabled={isPending || isConfirming}
                    className="px-8 py-3 cursor-pointer bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    {
                        isPending || isConfirming ? (
                            <span className="flex items-center gap-2"><span className="animate-spin">⏳</span>正在处理中...</span>
                        ) : (
                            "💰 资助项目"
                        )
                    }
                </button>
            </div>
            {
                isSuccess && (
                    <div className="mt-4 p-3 bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg shadow-md">
                        资助项目成功！
                    </div>
                )
            }

            <button
                onClick={() => setShowRecords(!showRecords)}
                className="w-full py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                {showRecords ? "▲ 隐藏" : "▼ 查看"}资助记录 ({records?.length || 0})
            </button>

            {
                showRecords && records && records.length > 0 && (
                    <div className="mt-4 p-4 bg-linear-to-br from-zinc-50 to-blue-50/50 dark:from-zinc-800 dark:to-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
                        <h4 className="font-semibold mb-4 text-black dark:text-zinc-50 flex items-center gap-2">
                            <span>📋</span>
                            资助记录
                        </h4>
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                            {records.map((record, idx) => (
                                <div
                                    key={idx}
                                    className="text-sm flex justify-between items-center p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                            {idx + 1}
                                        </div>
                                        <span className="font-mono text-zinc-600 dark:text-zinc-400">
                                            {record.founder.slice(0, 6)}...{record.founder.slice(-4)}
                                        </span>
                                    </div>
                                    <span className="font-bold text-blue-600 dark:text-blue-400">
                                        {formatEther(record.amount)} ETH
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            }
        </div>
    )
}
