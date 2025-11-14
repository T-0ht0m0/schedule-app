import { getSchedules } from '@/app/lib/storage'
import ScheduleForm from '@/app/components/ScheduleForm'
import { updateScheduleAction } from '@/app/actions'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    
    const schedules = await getSchedules()
    const schedule = schedules.find(s => s.id === Number(id))
    
    if (!schedule) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-2xl mx-auto px-4">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                        <p className="text-red-600 text-lg">❌ スケジュールが見つかりません</p>
                    </div>
                </div>
            </div>
        )
    }
    
    // bind()でidを固定したactionを作る
    const updateWithId = updateScheduleAction.bind(null, id)
    
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">✏️ スケジュール編集</h1>
                <div className="bg-white rounded-xl shadow-md p-6">
                    <ScheduleForm 
                        initialData={schedule}
                        action={updateWithId}
                    />
                </div>
            </div>
        </div>
    )
}
