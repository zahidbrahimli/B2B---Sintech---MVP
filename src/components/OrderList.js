import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge'; // Assuming a Badge component exists or will be added

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:3002/orders');
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };

    fetchOrders();
  }, []);

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending': return 'default';
      case 'In Progress': return 'secondary';
      case 'Completed': return 'outline';
      default: return 'default';
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>
                  <div>
                    {order.items.map((item, index) => (
                      <div key={index} className="mb-1 last:mb-0">
                        <span>{`${item.name} (x${item.quantity})`}</span>
                        {item.comment && (
                          <p className="text-xs text-muted-foreground pl-4 italic">- "{item.comment}"</p>
                        )}
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>{order.total.toFixed(2)} TL</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                </TableCell>
                <TableCell>{new Date(order.timestamp).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default OrderList;
