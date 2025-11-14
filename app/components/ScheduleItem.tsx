"use client"
import Link from 'next/link'
import { Schedule } from '../lib/types'

type ScheduleItemProps = {
    schedule: Schedule
    onDelete: (id: number) => void
    onToggle: (id: number) => void
}

export default function ScheduleItem({ schedule, onDelete, onToggle }: ScheduleItemProps) {
    const showDate = new Date(schedule.date).toLocaleString('ja-JP')
    
    // 優先度による背景色
    const priorityColor = schedule.priority === 'high' ? 'bg-red-100 border-red-500' :
        schedule.priority === 'medium' ? 'bg-yellow-100 border-yellow-500' :
            'bg-green-100 border-green-500'
    
    // 完了済みのスタイル
    const completedStyle = schedule.isCompleted ? 'opacity-60 line-through' : ''

    return (
        <div className={`border-l-4 p-4 rounded-lg shadow ${priorityColor}`}>
            <div className={completedStyle}>
                <h3 className="text-xl font-bold">{schedule.title}</h3>
                <p className="text-gray-600">{showDate}</p>
                <p className="mt-2">{schedule.description}</p>
            </div>
            
            <div className="mt-4 flex gap-2">
                <Link href={`/edit/${schedule.id}`}>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                        編集
                    </button>
                </Link>
                
                <button 
                    onClick={() => onToggle(schedule.id)}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                    {schedule.isCompleted ? '✓完了' : '未完了'}
                </button>
                
                <button 
                    onClick={() => onDelete(schedule.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                    削除
                </button>
            </div>
        </div>
    )
}
