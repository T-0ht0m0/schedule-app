import { NextResponse } from 'next/server'
import { getScheduleById, updateSchedule, deleteSchedule } from '@/app/lib/storage'

// GET /api/schedules/[id]
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    // getScheduleById(id)でデータ取得
    // 見つからなければ404を返す
    const schedule = await getScheduleById(id)
    if (!schedule) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json(schedule)

}

// PUT /api/schedules/[id]
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    // request.json()でボディ取得
    // updateSchedule(id, data)で更新
    const data = await request.json()  // ← ボディ取得
    const updated = await updateSchedule(id, data)  // ← 更新

    // 更新できなかったら404
    if (!updated) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return NextResponse.json(updated)  // ← 更新後のデータを返す
}


// DELETE /api/schedules/[id]
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    // deleteSchedule(id)で削除
    const deleted = await deleteSchedule(id)  // ← 削除

    // 削除できなかったら404
    if (!deleted) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Deleted' }, { status: 200 })
}
