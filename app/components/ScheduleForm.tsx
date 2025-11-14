'use client'

import { Schedule } from '../lib/types'

type Props = {
    initialData?: Schedule  // 編集時は初期値あり、新規作成時はなし
    action: (formData: FormData) => void  // Server Action
}

export default function ScheduleForm({ initialData, action }: Props) {
    return (
        <form action={action} className="max-w-2xl mx-auto p-6 space-y-6">
            {/* タイトル入力 */}
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    タイトル <span className="text-red-500">*</span>
                </label>
                <input 
                    id="title"
                    type="text" 
                    name="title"
                    defaultValue={initialData?.title}
                    placeholder="例: チーム会議"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>
            
            {/* 説明入力 */}
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    説明
                </label>
                <textarea 
                    id="description"
                    name="description"
                    defaultValue={initialData?.description}
                    placeholder="詳細な説明を入力してください"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
            </div>
            
            {/* 日時入力 */}
            <div>
                <label htmlFor="datetime" className="block text-sm font-medium text-gray-700 mb-2">
                    日時 <span className="text-red-500">*</span>
                </label>
                <input 
                    id="datetime"
                    type="datetime-local"
                    name="datetime"
                    defaultValue={initialData?.date}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>
            
            {/* 優先度選択 */}
            <div>
                <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
                    優先度
                </label>
                <select 
                    id="priority"
                    name="priority"
                    defaultValue={initialData?.priority ?? 'medium'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                    <option value="high">🔴 高</option>
                    <option value="medium">🟡 中</option>
                    <option value="low">🟢 低</option>
                </select>
            </div>
            
            {/* 送信ボタン */}
            <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
                {initialData ? '✏️ 更新する' : '➕ 作成する'}
            </button>
        </form>
    )
}
