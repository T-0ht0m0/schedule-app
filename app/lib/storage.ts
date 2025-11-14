import fs from 'fs/promises'  // ファイル操作
import path from 'path'        // パス操作
import { Schedule } from './types'

const dataPath = path.join(process.cwd(), 'app', 'data', 'schedules.json')


// 1. 全件取得
export async function getSchedules(): Promise<Schedule[]> {
    const data = await fs.readFile(dataPath, 'utf-8')
    const schedules = JSON.parse(data)
    return schedules
}


// 2. 1件取得
export async function getScheduleById(id: string): Promise<Schedule | undefined> {
    const schedules = await getSchedules()
    const found = schedules.find((schedule) => {
        // ここに条件を書く
        return schedule.id === Number(id)
    })
    return found
}

// 3. 追加
export async function addSchedule(schedule: Schedule): Promise<void> {
    const schedules = await getSchedules()
    schedules.push(schedule)
    const data = JSON.stringify(schedules, null, 2)
    await fs.writeFile(dataPath, data, 'utf-8')
}

// 4. 更新
export async function updateSchedule(id: string, schedule: Schedule): Promise<Schedule | undefined> {
    const schedules = await getSchedules()
    const index = schedules.findIndex((s) => s.id === Number(id))
    if (index === -1) {
        return undefined  // ← 見つからなかった
    }
    schedules[index] = schedule
    const data = JSON.stringify(schedules, null, 2)
    await fs.writeFile(dataPath, data, 'utf-8')
    return schedules[index]  // ← 更新後のデータを返す
}

// 5. 削除
export async function deleteSchedule(id: string): Promise<boolean> {
    const schedules = await getSchedules()
    const filtered = schedules.filter((schedule) => schedule.id !== Number(id))
    
    if (schedules.length === filtered.length) {
        return false  // ← 削除するものがなかった
    }
    
    const data = JSON.stringify(filtered, null, 2)
    await fs.writeFile(dataPath, data, 'utf-8')
    return true  // ← 削除成功
}


