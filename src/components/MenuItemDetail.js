import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from './ui/drawer';
import { useMediaQuery } from '../hooks/use-media-query';
import { MenuItemDetailContent } from './MenuItemDetailContent';

const MenuItemDetail = ({ item, isOpen, onOpenChange, addToCart }) => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [comment, setComment] = useState('');
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    if (item) {
      setSelectedIngredients(item.ingredients);
      setComment(''); // Reset comment when a new item is opened
    }
  }, [item]);

  
  const handleAddToCart = () => {
    addToCart({ ...item, ingredients: selectedIngredients, comment });
    onOpenChange(false);
  };

  if (!item) return null;

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl p-0 flex flex-col max-h-[90vh]">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="text-2xl font-bold">{item.name}</DialogTitle>
          </DialogHeader>
          <MenuItemDetailContent item={item} onAddToCart={handleAddToCart} comment={comment} onCommentChange={setComment} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-2xl font-bold">{item.name}</DrawerTitle>
        </DrawerHeader>
        <MenuItemDetailContent item={item} onAddToCart={handleAddToCart} comment={comment} onCommentChange={setComment} />
      </DrawerContent>
    </Drawer>
  );
};

export default MenuItemDetail;
