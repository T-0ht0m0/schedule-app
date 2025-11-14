import { getSchedules } from './lib/storage'
import ScheduleList from './components/ScheduleList'
import Link from 'next/link'

// 動的レンダリングを強制（キャッシュ無効化）
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function Home() {
  const schedules = await getSchedules()
  return (
    <main>
      
      <h1>スケジュール管理アプリ</h1>
      <p>ここにスケジュール一覧が表示されます</p>
      <br />
      <br />
      <ScheduleList schedules={schedules} />

    </main>
  )
}
