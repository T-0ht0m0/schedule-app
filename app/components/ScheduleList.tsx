"use client"
import { useOptimistic, useTransition } from 'react'
import ScheduleItem from './ScheduleItem'
import { Schedule } from '../lib/types'
import { deleteScheduleAction, toggleScheduleAction } from '../actions'

export default function ScheduleList({ schedules }: { schedules: Schedule[] }) {
    const [isPending, startTransition] = useTransition()
    
    console.log('ScheduleList render - schedules count:', schedules.length)
    
    // 楽観的更新の状態管理
    const [optimisticSchedules, setOptimisticSchedules] = useOptimistic(
        schedules,
        (state, action: { type: 'delete' | 'toggle', id: number }) => {
            console.log('useOptimistic reducer called:', action)
            if (action.type === 'delete') {
                // 削除：該当IDを除外
                const newState = state.filter(s => s.id !== action.id)
                console.log('After delete - count:', newState.length)
                return newState
            } else {
                // 完了切り替え：該当IDのisCompletedを反転
                return state.map(s => 
                    s.id === action.id 
                        ? { ...s, isCompleted: !s.isCompleted }
                        : s
                )
            }
        }
    )

    console.log('optimisticSchedules count:', optimisticSchedules.length)

    // 削除処理
    const handleDelete = async (id: number) => {
        console.log('handleDelete called for id:', id)
        startTransition(async () => {
            console.log('startTransition - before setOptimistic')
            // 1. 楽観的にUIを更新
            setOptimisticSchedules({ type: 'delete', id })
            console.log('startTransition - after setOptimistic')
            // 2. Server Actionを実行
            await deleteScheduleAction(String(id))
            console.log('startTransition - after deleteScheduleAction')
        })
    }

    // 完了切り替え処理
    const handleToggle = async (id: number) => {
        startTransition(async () => {
            // 1. 楽観的にUIを更新
            setOptimisticSchedules({ type: 'toggle', id })
            // 2. Server Actionを実行
            await toggleScheduleAction(String(id))
        })
    }

    if (optimisticSchedules.length === 0) {
        return (
            <div>
                <p>schedulesがありません</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {optimisticSchedules.map((schedule) => (
                <ScheduleItem
                    key={schedule.id}
                    schedule={schedule}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                />
            ))}
        </div>
    )
}
