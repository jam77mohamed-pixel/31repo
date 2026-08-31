import { ResponsiveContainer } from 'recharts'

export const CHART_COLORS = ['#2f5d50', '#c45c26', '#c9a66b', '#7a9e8a', '#2c2416', '#d4b48c']

export function ChartCard({ title, children }) {
  return (
    <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm">
      <h3 className="font-display mb-2 px-2 text-lg">{title}</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height={300}>
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
