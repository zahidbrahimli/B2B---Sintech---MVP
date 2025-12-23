import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const TableStatus = () => {
  // Sample data - in a real app, this would come from an API
  const tables = [
    { id: 1, status: 'available', order: null },
    { id: 2, status: 'occupied', order: { id: 'ORD-1001', items: ['Pizza Margherita', 'Coke'] } },
    { id: 3, status: 'available', order: null },
    { id: 4, status: 'occupied', order: { id: 'ORD-1002', items: ['Caesar Salad'] } },
    { id: 5, status: 'available', order: null },
    { id: 6, status: 'available', order: null },
    { id: 7, status: 'occupied', order: { id: 'ORD-1003', items: ['Pasta Carbonara', 'Garlic Bread', 'Wine'] } },
    { id: 8, status: 'available', order: null },
    { id: 9, status: 'available', order: null },
    { id: 10, status: 'occupied', order: { id: 'ORD-1004', items: ['Steak', 'Mashed Potatoes'] } },
  ];

  const getStatusVariant = (status) => {
    return status === 'available' ? 'outline' : 'default';
  };

  const getStatusColor = (status) => {
    return status === 'available' ? 'bg-green-500' : 'bg-red-500';
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Table Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {tables.map((table) => (
            <div 
              key={table.id} 
              className={`border rounded-lg p-4 ${table.status === 'available' ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">Table {table.id}</h3>
                <Badge 
                  variant={getStatusVariant(table.status)}
                  className={`${table.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                >
                  <span className={`w-2 h-2 rounded-full ${getStatusColor(table.status)} mr-2`}></span>
                  {table.status === 'available' ? 'Available' : 'Occupied'}
                </Badge>
              </div>
              
              {table.status === 'occupied' && table.order && (
                <div className="mt-2 text-sm">
                  <p className="font-medium">Order: {table.order.id}</p>
                  <div className="mt-1">
                    <p className="text-muted-foreground">Items:</p>
                    <ul className="list-disc pl-5">
                      {table.order.items.map((item, index) => (
                        <li key={index} className="text-sm">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TableStatus;
