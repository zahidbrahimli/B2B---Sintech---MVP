import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

const DishForm = ({ dish, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    ingredients: '',
    imageUrl: '',
    videoUrl: ''
  });

  useEffect(() => {
    if (dish) {
      setFormData({
        name: dish.name,
        price: dish.price,
        ingredients: dish.ingredients.join(', '),
        imageUrl: dish.imageUrl,
        videoUrl: dish.videoUrl
      });
    } else {
      setFormData({ name: '', price: '', ingredients: '', imageUrl: '', videoUrl: '' });
    }
  }, [dish]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = dish ? 'PUT' : 'POST';
    const url = dish ? `http://localhost:3002/dishes/${dish.id}` : 'http://localhost:3002/dishes';
    
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      ingredients: formData.ingredients.split(',').map(s => s.trim()),
    };

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error('Failed to save dish:', error);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{dish ? 'Edit Dish' : 'Add New Dish'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="price">Price</Label>
            <Input id="price" type="number" value={formData.price} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="ingredients">Ingredients (comma-separated)</Label>
            <Textarea id="ingredients" value={formData.ingredients} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input id="imageUrl" value={formData.imageUrl} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="videoUrl">Video URL</Label>
            <Input id="videoUrl" value={formData.videoUrl} onChange={handleChange} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DishForm;
