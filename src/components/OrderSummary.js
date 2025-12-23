import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Clock } from 'lucide-react';

const OrderSummary = ({ isOpen, onOpenChange, cartItems, onConfirm }) => {
  const [view, setView] = useState('summary'); // 'summary', 'table', 'payment', 'split', 'confirmation'
  const [selectedTable, setSelectedTable] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [splitCount, setSplitCount] = useState(2);
  const [paymentLink, setPaymentLink] = useState('');
  const [finalTotal, setFinalTotal] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(0);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Reset view when dialog is closed or cart changes
  useEffect(() => {
    if (isOpen) {
      setView('summary');
      setSelectedTable('');
    }
  }, [isOpen]);

  const handleConfirmOrder = () => {
    setView('table');
  };

  const handleSelectTable = () => {
    if (!selectedTable) {
      alert('Please select a table.');
      return;
    }
    setView('payment');
  };

  const handleSelectPaymentMethod = async (method) => {
    setPaymentMethod(method);
    if (method === 'direct') {
      try {
        const prepTime = Math.floor(Math.random() * 16) + 15;
        setEstimatedTime(prepTime);
        
        await onConfirm({ cartItems, table: selectedTable, paymentMethod: 'direct' });
        setView('confirmation');
      } catch (error) {
        console.error("Failed to confirm order in summary component");
      }
    } else {
      // Transition to the next step for splitting the bill
      setView('split');
    }
  };

  const renderSummaryView = () => (
    <>
      <DialogHeader>
        <DialogTitle>Confirm Your Order</DialogTitle>
        <DialogDescription>Please review your order before confirming.</DialogDescription>
      </DialogHeader>
      <div className="my-4 max-h-64 overflow-y-auto">
        <ul className="divide-y divide-border">
          {cartItems.map(item => (
            <li key={item.id} className="flex justify-between items-start py-3">
              <div>
                <span>{item.name} (x{item.quantity})</span>
                {item.comment && <p className='text-xs text-muted-foreground italic'>- "{item.comment}"</p>}
              </div>
              <span>{(item.price * item.quantity).toFixed(2)} TL</span>
            </li>
          ))}
        </ul>
      </div>
      <DialogFooter className="sm:justify-between items-center">
        <div className="font-bold text-xl">Total: {total.toFixed(2)} TL</div>
        <Button onClick={handleConfirmOrder}>Select Table</Button>
      </DialogFooter>
    </>
  );

  const renderTableView = () => (
    <>
      <DialogHeader>
        <DialogTitle>Select Your Table</DialogTitle>
        <DialogDescription>Please choose your table number to place the order.</DialogDescription>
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
        <Button variant="outline" onClick={() => setView('summary')}>Back to Summary</Button>
        <Button onClick={handleSelectTable} disabled={!selectedTable}>Next: Payment</Button>
      </DialogFooter>
    </>
  );

  const renderPaymentView = () => (
    <>
      <DialogHeader>
        <DialogTitle>How would you like to pay?</DialogTitle>
        <DialogDescription>You can pay for the whole order now or split the bill with others.</DialogDescription>
      </DialogHeader>
      <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button variant="outline" className="h-24 text-lg" onClick={() => handleSelectPaymentMethod('direct')}>Pay Directly</Button>
        <Button variant="outline" className="h-24 text-lg" onClick={() => handleSelectPaymentMethod('split')}>Split the Bill</Button>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => setView('table')}>Back to Table Selection</Button>
      </DialogFooter>
    </>
  );

  const renderSplitView = () => (
    <>
      <DialogHeader>
        <DialogTitle>Split the Bill</DialogTitle>
        <DialogDescription>Select how many people are splitting the bill.</DialogDescription>
      </DialogHeader>
      <div className="my-8 space-y-6">
        <div className="flex items-center justify-center gap-4">
          <label htmlFor="split-count" className="text-lg font-medium">Split between:</label>
          <Select onValueChange={(value) => setSplitCount(parseInt(value))} defaultValue={splitCount.toString()}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[...Array(9)].map((_, i) => (
                <SelectItem key={i + 2} value={`${i + 2}`}>
                  {i + 2} people
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="text-center">
          <p className="text-muted-foreground">Total Amount</p>
          <p className="text-3xl font-bold">{total.toFixed(2)} TL</p>
          <p className="text-muted-foreground mt-4">Price per person</p>
          <p className="text-lg font-semibold text-primary">
              {(() => {
                const totalInCents = Math.round(finalTotal * 100);
                const baseAmountInCents = Math.floor(totalInCents / splitCount);
                const remainder = totalInCents % splitCount;

                const numPayingBase = splitCount - remainder;
                const numPayingMore = remainder;

                const baseAmount = (baseAmountInCents / 100).toFixed(2);
                const higherAmount = ((baseAmountInCents + 1) / 100).toFixed(2);

                if (remainder === 0) {
                  return `${splitCount} people pay ${baseAmount} TL each`;
                } else {
                  return `${numPayingBase} people pay ${baseAmount} TL & ${numPayingMore} people pay ${higherAmount} TL`;
                }
              })()}
            </p>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => setView('payment')}>Back to Payment</Button>
        <Button onClick={handleGenerateLink}>Generate Payment Link</Button>
      </DialogFooter>
    </>
  );

  const handleGenerateLink = async () => {
    const groupId = Math.random().toString(36).substring(2, 15);
    const link = `${window.location.origin}/pay/${groupId}`;
    
    // Set state before the async operation that clears the cart
    setPaymentLink(link);
    setFinalTotal(total);
    setView('splitConfirmation');

    try {
      await onConfirm({ 
        cartItems, 
        table: selectedTable, 
        paymentMethod: 'split', 
        splitCount, 
        groupId 
      });
    } catch (error) {
      console.error("Failed to confirm split payment order");
      // Optional: Revert view if the order fails
      setView('split'); 
    }
  };

  const renderSplitConfirmationView = () => (
    <>
      <DialogHeader>
        <DialogTitle>Payment Link Generated!</DialogTitle>
        <DialogDescription>Share this link with your group to complete the payment.</DialogDescription>
      </DialogHeader>
      <div className="my-8 text-center space-y-4">
        <p className="text-muted-foreground">Each person pays</p>
        <div className="text-2xl font-bold text-primary">
          {(() => {
            const totalInCents = Math.round(finalTotal * 100);
            const baseAmountInCents = Math.floor(totalInCents / splitCount);
            const remainder = totalInCents % splitCount;

            const numPayingBase = splitCount - remainder;
            const numPayingMore = remainder;

            const baseAmount = (baseAmountInCents / 100).toFixed(2);
            const higherAmount = ((baseAmountInCents + 1) / 100).toFixed(2);

            if (remainder === 0) {
              return `${baseAmount} TL each`;
            } else {
              return (
                <div className="text-lg">
                  {numPayingBase > 0 && <p>{`${numPayingBase} people pay ${baseAmount} TL`}</p>}
                  <p>{`${numPayingMore} people pay ${higherAmount} TL`}</p>
                </div>
              );
            }
          })()}
        </div>
        <div className="p-4 bg-muted rounded-lg">
          <input 
            type="text" 
            readOnly 
            value={paymentLink} 
            className="w-full bg-transparent text-center text-sm" 
          />
        </div>
        <Button onClick={() => navigator.clipboard.writeText(paymentLink)}>Copy Link</Button>
      </div>
      <DialogFooter>
        <Button onClick={() => onOpenChange(false)}>Close</Button>
      </DialogFooter>
    </>
  );

  const renderConfirmationView = () => (
    <>
      <DialogHeader>
        <DialogTitle>Order Placed Successfully!</DialogTitle>
      </DialogHeader>
      <div className="my-8 flex flex-col items-center justify-center text-center space-y-4">
        <Clock className="h-16 w-16 text-green-500" />
        <p className="text-lg">Your order will be ready in approximately</p>
        <p className="text-4xl font-bold text-primary">{estimatedTime} minutes</p>
        <p className="text-muted-foreground">Thank you for your order!</p>
      </div>
      <DialogFooter>
        <Button onClick={() => onOpenChange(false)}>Close</Button>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        {view === 'summary' && renderSummaryView()}
        {view === 'table' && renderTableView()}
        {view === 'payment' && renderPaymentView()}
        {view === 'split' && renderSplitView()}
        {view === 'splitConfirmation' && renderSplitConfirmationView()}
        {view === 'confirmation' && renderConfirmationView()}
      </DialogContent>
    </Dialog>
  );
};

export default OrderSummary;
