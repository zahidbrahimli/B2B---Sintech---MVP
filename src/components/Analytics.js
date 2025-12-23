import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, DollarSign, Package, Award } from 'lucide-react';

// Sample data - in a real app, this would come from an API
const sampleOrderData = [
  { id: 1, name: 'Margherita Pizza', orders: 120, price: 15.99 },
  { id: 2, name: 'Spaghetti Carbonara', orders: 98, price: 12.99 },
  { id: 3, name: 'Caesar Salad', orders: 75, price: 9.99 },
  { id: 4, name: 'Grilled Salmon', orders: 64, price: 18.99 },
  { id: 5, name: 'Et Döner Dürüm', orders: 150, price: 8.99 },
  { id: 6, name: 'Tavuk Döner Sandviç', orders: 130, price: 7.99 },
  { id: 7, name: 'İskender Kebap', orders: 110, price: 14.99 },
];

const Analytics = () => {
  // Calculate metrics
  const totalSales = sampleOrderData.reduce((sum, item) => sum + item.orders, 0);
  const totalRevenue = sampleOrderData.reduce((sum, item) => sum + (item.orders * item.price), 0);
  const averageOrderValue = totalRevenue / totalSales;
  
  // Get best and worst selling items
  const sortedBySales = [...sampleOrderData].sort((a, b) => b.orders - a.orders);
  const bestSellers = sortedBySales.slice(0, 3);
  const worstSellers = [...sortedBySales].reverse().slice(0, 3);

  // Data for the pie chart
  const pieData = sampleOrderData.map(item => ({
    name: item.name,
    value: item.orders,
    price: item.price,
    revenue: item.orders * item.price
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A4DE6C', '#D0ED57', '#FF6B6B'];

  return (
    <div className="grid gap-6 w-full">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSales}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+8.3%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${averageOrderValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+2.1%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Seller</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bestSellers[0]?.name}</div>
            <p className="text-xs text-muted-foreground">
              {bestSellers[0]?.orders} orders this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <CardHeader className="p-0 mb-4">
            <CardTitle className="text-lg font-semibold">Sales by Item</CardTitle>
            <CardDescription>Top performing menu items</CardDescription>
          </CardHeader>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sampleOrderData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} interval={0} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                    borderRadius: 'var(--radius)'
                  }}
                  formatter={(value) => [value, 'Orders']}
                />
                <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <CardHeader className="p-0 mb-4">
            <CardTitle className="text-lg font-semibold">Revenue Distribution</CardTitle>
            <CardDescription>Revenue by menu category</CardDescription>
          </CardHeader>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="revenue"
                  nameKey="name"
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name, props) => [`$${value.toFixed(2)}`, props.payload.name]}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                    borderRadius: 'var(--radius)'
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Best & Worst Sellers */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-500" />
              Top Sellers
            </CardTitle>
            <CardDescription>Most ordered items this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bestSellers.map((item, index) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline" className="h-8 w-8 flex items-center justify-center rounded-full">
                      {index + 1}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium leading-none">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.orders} orders</p>
                    </div>
                  </div>
                  <div className="font-medium">${(item.orders * item.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center">
              <TrendingDown className="h-5 w-5 mr-2 text-red-500" />
              Low Sellers
            </CardTitle>
            <CardDescription>Least ordered items this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {worstSellers.map((item, index) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline" className="h-8 w-8 flex items-center justify-center rounded-full">
                      {index + 1}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium leading-none">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.orders} orders</p>
                    </div>
                  </div>
                  <div className="font-medium">${(item.orders * item.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
