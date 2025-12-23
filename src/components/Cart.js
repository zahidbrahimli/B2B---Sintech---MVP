import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Trash2, ShoppingBag } from 'lucide-react';

import { Bell } from 'lucide-react';

const Cart = ({ cartItems, increaseQuantity, decreaseQuantity, removeFromCart, onPlaceOrder, onCallWaiter }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="lg:sticky lg:top-28">
      <Card className="shadow-xl rounded-2xl border-none bg-card/80 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">Your Order</CardTitle>
        </CardHeader>
        <CardContent>
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
            </div>
          ) : (
            <ul className="divide-y divide-border/50 max-h-[50vh] overflow-y-auto -mx-6 px-6">
              {cartItems.map(item => (
                <li key={item.id} className="flex justify-between items-center py-5">
                  <div className="flex-1 mr-4">
                    <p className="font-semibold text-lg">{item.name}</p>
                    <p className="text-sm text-primary font-medium">{(item.price * item.quantity).toFixed(2)} TL</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => decreaseQuantity(item.id)}>-</Button>
                    <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => increaseQuantity(item.id)}>+</Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
        {cartItems.length > 0 && (
          <CardFooter className="bg-primary/5 mt-4 p-6 rounded-b-2xl flex flex-col gap-4">
            <div className="flex justify-between w-full font-bold text-2xl">
              <span>Total</span>
              <span>{total.toFixed(2)} TL</span>
            </div>
            <Button size="lg" className="w-full text-lg font-bold py-7 rounded-xl shadow-lg hover:shadow-primary/40 transition-shadow" onClick={onPlaceOrder}>Place Order</Button>
          </CardFooter>
        )}
      </Card>
      <div className="mt-4">
        <Button variant="outline" className="w-full py-6 text-lg gap-2" onClick={onCallWaiter}>
          <Bell className="h-5 w-5" />
          Call Waiter
        </Button>
      </div>
    </div>
  );
};

export default Cart;

