import { NextResponse } from 'next/server'
import { getSchedules, addSchedule } from '@/app/lib/storage'

// GET /api/schedules - 一覧取得
export async function GET() {
  // getSchedules()を使ってデータ取得
  const schedules = await getSchedules()
  // NextResponse.json()で返す
  return NextResponse.json(schedules)
}

// POST /api/schedules - 新規作成
export async function POST(request: Request) {
  // request.json()でボディを取得
  const newData = await request.json()
  // addSchedule()でデータ追加
  await addSchedule(newData)
  // NextResponse.json()で返す
  return NextResponse.json(newData, { status: 201 })  // ← 作成成功
}
