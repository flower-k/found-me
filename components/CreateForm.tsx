'use client';
import React, { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { FOUNDME_ABI, FOUNDME_ADDRESS } from '@/lib/contract';
import { parseEther } from 'viem';
export default function CreateForm() {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const { writeContract, data: hash, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    });
    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault();
        if (!name || !description || !amount) {
            alert('请填写完整项目信息');
            return;
        }
        console.log(`1111111`)
        try {
            writeContract({
                address: FOUNDME_ADDRESS,
                abi: FOUNDME_ABI,
                functionName: "createProject",
                args: [name, parseEther(amount), description],
            })
        } catch (error) {
            console.error('创建项目失败:', error);
        }
    }
    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit}>
                <div className="flex flex-col items-center justify-center space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700 text-left w-full">项目名称<span className="font-bold text-red-500">*</span></label>
                    <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required placeholder="输入项目名称" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 mt-4">
                    <label htmlFor="description" className="text-sm font-medium text-gray-700 text-left w-full">目标金额 (ETH)<span className="font-bold text-red-500">*</span></label>
                    <input id="description" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required placeholder="输入目标金额 (ETH)" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 mt-4">
                    <label htmlFor="description" className="text-sm font-medium text-gray-700 text-left w-full">项目描述<span className="font-bold text-red-500">*</span></label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required placeholder="详细描述你的项目，包括目标、计划等..."></textarea>
                </div>
                <button type='submit' disabled={isPending || isConfirming} className="w-full px-6 py-3 bg-blue-500 cursor-pointer text-white font-semibold rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-6">
                    { isPending || isConfirming ? (
                        <span className='flex items-center justify-center gap-2'>
                            <span className='animate-spin'>⏳</span>
                            创建中...
                        </span>
                    ): (
                        "✨ 创建项目"
                    ) }
                </button>
            </form>
            { isSuccess && (
                <div className='flex items-center justify-center gap-2 text-green-500'>
                    <span className='text-2xl'>✅</span>
                    项目创建成功！
                </div>
            ) }
        </div>
    )
}