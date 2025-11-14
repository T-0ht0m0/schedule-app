export type Schedule = {
    id: number,
    title: string,
    description: string,
    date: string,
    priority: 'high' | 'medium' | 'low',
    isCompleted: boolean
}