import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const CallWaiterDialog = ({ isOpen, onOpenChange, onConfirm }) => {
  const [selectedTable, setSelectedTable] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setSelectedTable('');
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (!selectedTable) {
      alert('Please select a table.');
      return;
    }
    onConfirm(selectedTable);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Call a Waiter</DialogTitle>
          <DialogDescription>Please select your table number to call a waiter.</DialogDescription>
        </DialogHeader>
        <div className="my-8 flex flex-col items-center justify-center">
          <Select onValueChange={setSelectedTable} value={selectedTable}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select a table..." />
            </SelectTrigger>
            <SelectContent>
              {[...Array(10)].map((_, i) => (
                <SelectItem key={i + 1} value={`${i + 1}`}>
                  Table {i + 1}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={!selectedTable}>Call Waiter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CallWaiterDialog;
