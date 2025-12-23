import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import MenuList from './components/MenuList';
import Cart from './components/Cart';
import OrderSummary from './components/OrderSummary';
import MenuItemDetail from './components/MenuItemDetail';
import CallWaiterDialog from './components/CallWaiterDialog';
import { ThemeProvider } from './components/theme-provider';
import { ThemeToggle } from './components/ThemeToggle';
import MobileNav from './components/MobileNav';
import Analytics from './components/Analytics';
import Dashboard from './components/Dashboard';
import AIAssistant from './components/AIAssistant';
import { menuData } from './data/menuData';

function App() {
    const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem('cartItems');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart items from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);
  const [isOrderSummaryOpen, setIsOrderSummaryOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCallWaiterOpen, setIsCallWaiterOpen] = useState(false);
  const [menuDishes, setMenuDishes] = useState(menuData);

    const addToCart = (item) => {
    setCartItems(prevItems => {
      const itemExists = prevItems.find(i => i.id === item.id);
      if (itemExists) {
        return prevItems.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
    toast.success(`${item.name} has been added to your cart.`);
  };

  const increaseQuantity = (itemId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (itemId) => {
    setCartItems(prevItems =>
      prevItems.reduce((acc, item) => {
        if (item.id === itemId) {
          if (item.quantity > 1) {
            acc.push({ ...item, quantity: item.quantity - 1 });
          }
        } else {
          acc.push(item);
        }
        return acc;
      }, [])
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

    const handleConfirmOrder = async (orderData) => {
    const newOrder = {
      items: orderData.cartItems,
      table: orderData.table,
      total: orderData.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'In Progress',
      timestamp: new Date().toISOString(),
      paymentMethod: orderData.paymentMethod,
      splitCount: orderData.splitCount || null,
      groupId: orderData.groupId || null,
    };

    try {
      const response = await fetch('http://localhost:3002/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newOrder),
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      setCartItems([]);
      // The success message is now shown in the OrderSummary component's confirmation view
      // toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Failed to place order:', error);
      toast.error('Failed to place order. Please try again.');
    }
  };

  const handleCallWaiter = (table) => {
    setIsCallWaiterOpen(false);
    toast.info(`A waiter has been called to Table ${table}.`);
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="bg-background text-foreground h-screen font-sans flex flex-col">
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-20 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-orange-400 to-red-500 bg-clip-text text-transparent" to="/">
                Payonaz
              </Link>
              <nav className="hidden md:flex gap-4">
                <Link to="/dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Dashboard</Link>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <MobileNav />
            </div>
          </div>
        </header>
        <main className="container mx-auto p-4 py-8 md:p-8 lg:p-12 flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12">
                <div className="lg:col-span-2">
                  <AIAssistant menuDishes={menuDishes} />
                  <MenuList 
                    category={{
                      name: 'Our Menu',
                      items: menuDishes.map(dish => ({...dish, image: dish.imageUrl}))
                    }}
                    onViewDetails={handleViewDetails} 
                  />
                </div>
                <div className="lg:col-span-1">
                    <Cart 
                      cartItems={cartItems} 
                      increaseQuantity={increaseQuantity}
                      decreaseQuantity={decreaseQuantity}
                      removeFromCart={removeFromCart} 
                      onPlaceOrder={() => setIsOrderSummaryOpen(true)}
                      onCallWaiter={() => setIsCallWaiterOpen(true)}
                    />
                </div>
              </div>
            } />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <OrderSummary 
          isOpen={isOrderSummaryOpen}
          onOpenChange={setIsOrderSummaryOpen}
          cartItems={cartItems}
          onConfirm={handleConfirmOrder}
        />
        <MenuItemDetail 
          item={selectedItem}
          isOpen={isDetailModalOpen}
          onOpenChange={setIsDetailModalOpen}
          addToCart={addToCart}
        />
        <CallWaiterDialog 
          isOpen={isCallWaiterOpen}
          onOpenChange={setIsCallWaiterOpen}
          onConfirm={handleCallWaiter}
        />
        <Toaster richColors />
      </div>
    </ThemeProvider>
  );
}

export default App;

