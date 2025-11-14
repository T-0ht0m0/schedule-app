import ScheduleForm from '../components/ScheduleForm'
import { createSchedule } from '../actions'

export default function AddPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">📝 スケジュール追加</h1>
                <div className="bg-white rounded-xl shadow-md p-6">
                    <ScheduleForm action={createSchedule} />
                </div>
            </div>
        </div>
    )
}
