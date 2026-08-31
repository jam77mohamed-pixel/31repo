import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard, CHART_COLORS } from '../../components/charts/ChartCard'
import { Spinner } from '../../components/ui/Spinner'
import { ProductImage } from '../../components/ui/ProductImage'
import { useActivity } from '../../context/ActivityContext'
import { useAuth } from '../../context/AuthContext'
import { useProducts } from '../../context/ProductContext'
import { CUSTOMERS } from '../../data/customers'
import { categoryChart, monthlyChart, stockChart } from '../../utils/chartData'
import { formatCurrency } from '../../utils/format'

export function Dashboard() {
  const { products, loading, error } = useProducts()
  const { users } = useAuth()
  const { activities, loginHistory } = useActivity()

  const inStock = products.filter((p) => Number(p.stock) > 0).length
  const outOfStock = products.filter((p) => Number(p.stock) <= 0).length
  const managers = users.filter((u) => u.role === 'manager').length
  const employees = users.filter((u) => u.role === 'employee').length
  const featured = products.slice(0, 8)
  const cats = [...new Set(products.map((p) => p.category))].slice(0, 8)
  const categoryData = categoryChart(products)
  const statusData = stockChart(products)
  const growthData = monthlyChart(products, activities)

  if (loading) return <Spinner label="Loading" />
  if (error) return <p>Could not load shop.</p>

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-3xl bg-[#2f5d50] text-[#f4efe6] md:grid md:grid-cols-2">
        <div className="p-8 md:p-12">
          <p className="text-sm tracking-widest text-[#c9a66b] uppercase">This week in the house</p>
          <h2 className="font-display mt-3 text-3xl md:text-4xl">Slow shopping, bright finds</h2>
          <p className="mt-3 max-w-md text-sm text-[#dce8e1]">
            Fifty pieces on the floor. Charts and cards below show the shop at a glance.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-full bg-[#c45c26] px-6 py-2.5 text-sm font-medium text-white"
          >
            Open the shop
          </Link>
        </div>
        <div className="hidden items-center justify-center gap-3 bg-[#24473d] p-8 md:flex">
          {featured.slice(0, 3).map((p) => (
            <ProductImage key={p.id} product={p} className="h-36 w-28 rounded-2xl bg-white p-2" />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {cats.map((cat) => (
          <Link
            key={cat}
            to="/products"
            className="rounded-full bg-white px-4 py-2 text-sm capitalize text-[#2f5d50] shadow-sm hover:bg-[#dce8e1]"
          >
            {cat}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {[
          ['On the floor', products.length],
          ['Ready to go', inStock],
          ['Need restock', outOfStock],
          ['Managers', managers],
          ['Employees', employees],
          ['Roles', 3],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-stone-500">{label}</p>
            <p className="font-display mt-1 text-3xl text-[#2f5d50]">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <ChartCard title="Best sellers">
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}>
              {categoryData.map((entry, index) => (
                <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Stock">
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
            >
              {statusData.map((entry, index) => (
                <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Monthly sales">
          <BarChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee4d7" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="products" fill="#2f5d50" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Shop activity">
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee4d7" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="actions" stroke="#c45c26" strokeWidth={3} dot />
            <Line type="monotone" dataKey="products" stroke="#2f5d50" strokeWidth={2} />
          </LineChart>
        </ChartCard>
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
        <h3 className="font-display mb-4 text-2xl">Fresh on the table</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => {
            const off = Number(p.discountPercentage) || 0
            return (
              <Link key={p.id} to={`/products/${p.id}`} className="rounded-2xl bg-[#faf7f2] p-3">
                <ProductImage product={p} className="h-36 w-full rounded-xl" />
                <p className="mt-3 line-clamp-2 h-10 text-sm">{p.title}</p>
                <p className="font-medium text-[#2f5d50]">{formatCurrency(p.price)}</p>
                {off > 0 ? <p className="text-xs text-[#c45c26]">{Math.round(off)}% off</p> : null}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display mb-3 text-xl">Kind regulars</h3>
          {CUSTOMERS.map((c) => (
            <div key={c.id} className="flex items-center justify-between border-b border-[#eee4d7] py-2 text-sm">
              <span>{c.name}</span>
              <span className="font-medium">{formatCurrency(c.totalSpend)}</span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display mb-3 text-xl">Shop notes</h3>
          {activities.slice(0, 6).length === 0 ? (
            <p className="text-sm text-stone-500">Nothing yet</p>
          ) : (
            activities.slice(0, 6).map((item) => (
              <div key={item.id} className="border-b border-[#eee4d7] py-2 text-sm">
                {item.message}
              </div>
            ))
          )}
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="font-display mb-3 text-xl">Recent visits</h3>
          {loginHistory.slice(0, 6).length === 0 ? (
            <p className="text-sm text-stone-500">No visits yet</p>
          ) : (
            loginHistory.slice(0, 6).map((item) => (
              <div key={item.id} className="border-b border-[#eee4d7] py-2 text-sm">
                {item.name}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
