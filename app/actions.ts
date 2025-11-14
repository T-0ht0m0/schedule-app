'use server'

import { revalidatePath } from 'next/cache'
import { getSchedules, updateSchedule, deleteSchedule, addSchedule } from './lib/storage'
import { Schedule } from './lib/types'
import { redirect } from 'next/navigation'

export async function deleteScheduleAction(id: string) {
    // 1. storage.tsのdeleteSchedule()を呼ぶ
    await deleteSchedule(id)
    // 2. revalidatePath('/')で画面を更新
    revalidatePath('/')
}

export async function toggleScheduleAction(id: string) {
    const schedules = await getSchedules()
    const schedule = schedules.find((s) => s.id === Number(id))

    if (schedule) {
        const newData = { ...schedule, isCompleted: !schedule.isCompleted }
        await updateSchedule(id, newData)  // ← 元のidを使う
        revalidatePath('/')
    }
}

export async function createSchedule(formData: FormData) {
    // 1. formDataから値を取得
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const date = formData.get('datetime') as string
    const priority = formData.get('priority') as 'high' | 'medium' | 'low'
    
    // 2. 新しいスケジュールオブジェクトを作成
    const newSchedule: Schedule = {
        id: Date.now(), // 簡易的なID生成
        title,
        description,
        date,
        priority,
        isCompleted: false
    }
    
    // 3. storage.tsの関数を呼ぶ（別名でimportが必要かも）
    await addSchedule(newSchedule)
    // 4. redirect('/')でホームに戻る
    revalidatePath('/')
    redirect('/')
}

export async function updateScheduleAction(id: string, formData: FormData) {
    // 既存データを取得
    const schedules = await getSchedules()
    const existingSchedule = schedules.find(s => s.id === Number(id))
    
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const date = formData.get('datetime') as string
    const priority = formData.get('priority') as 'high' | 'medium' | 'low'
    
    const updatedSchedule: Schedule = {
        id: Number(id),
        title,
        description,
        date,
        priority,
        isCompleted: existingSchedule?.isCompleted ?? false  // ← 既存の状態を保持
    }
    
    await updateSchedule(id, updatedSchedule)
    revalidatePath('/')
    redirect('/')
}

