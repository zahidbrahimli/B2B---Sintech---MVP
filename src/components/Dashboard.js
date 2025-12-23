import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LayoutDashboard, Utensils, BarChart2, Table } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import DishTable from './DishTable';
import DishForm from './DishForm';
import DeleteDishDialog from './DeleteDishDialog';
import { Button } from './ui/button';
import TableStatus from './TableStatus';
import Analytics from './Analytics';

const Dashboard = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  const handleEdit = (dish) => {
    setSelectedDish(dish);
    setIsFormOpen(true);
  };

  const handleDelete = (dish) => {
    setSelectedDish(dish);
    setIsDeleteDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedDish(null);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-bold">Payonaz</h1>
      </div>

      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 md:w-auto">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="menu" className="flex items-center gap-2">
            <Utensils className="h-4 w-4" />
            <span className="hidden sm:inline">Menu</span>
          </TabsTrigger>
          <TabsTrigger value="tables" className="flex items-center gap-2">
            <Table className="h-4 w-4" />
            <span className="hidden sm:inline">Tables</span>
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            <span className="hidden sm:inline">AI Video</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-8">
          {/* Analytics Section */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold">Analytics</h2>
            <Analytics />
          </div>

          {/* Menu Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl sm:text-2xl font-semibold">Menu Management</h2>
              <Button onClick={handleAdd}>Add New Dish</Button>
            </div>
            <DishTable key={refreshKey} onEdit={handleEdit} onDelete={handleDelete} />
          </div>

          {/* Tables Section */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold">Table Management</h2>
            <TableStatus />
          </div>

          {/* AI Video Section */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold">AI Video Generation</h2>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <p className="text-xl font-medium text-muted-foreground">Coming Soon!</p>
                  <p className="text-sm text-muted-foreground mt-2">AI video generation feature is under development.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="menu" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl sm:text-2xl font-semibold">Menu Management</h2>
            <Button onClick={handleAdd}>Add New Dish</Button>
          </div>
          <DishTable key={refreshKey} onEdit={handleEdit} onDelete={handleDelete} />
        </TabsContent>

        <TabsContent value="tables" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold">Table Management</h2>
          <TableStatus />
        </TabsContent>

        <TabsContent value="ai" className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold">AI Video Generation</h2>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-16">
                  <p className="text-2xl font-bold text-muted-foreground">Coming Soon!</p>
                  <p className="text-muted-foreground mt-2">This feature is under development.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {isFormOpen && (
        <DishForm 
          dish={selectedDish} 
          onClose={() => setIsFormOpen(false)} 
          onSave={() => { 
            setIsFormOpen(false); 
            setRefreshKey(k => k + 1); 
          }} 
        />
      )}
      
      {isDeleteDialogOpen && (
        <DeleteDishDialog 
          dish={selectedDish} 
          onClose={() => setIsDeleteDialogOpen(false)} 
          onConfirm={() => { 
            setIsDeleteDialogOpen(false); 
            setRefreshKey(k => k + 1); 
          }} 
        />
      )}
    </div>
  );
};

export default Dashboard;
