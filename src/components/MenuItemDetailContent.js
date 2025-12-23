import React from 'react';
import { Star, Plus, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';

export const MenuItemDetailContent = ({ item, onAddToCart, comment, onCommentChange }) => {
  if (!item) return null;

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/embed/')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = (match && match[2].length === 11) ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=0&showinfo=0&rel=0` : '';
  };

  const embedUrl = getYouTubeEmbedUrl(item.videoUrl);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
      <Card className="overflow-hidden">
        <img 
          src={item.imageUrl || item.image} 
          alt={item.name} 
          className="w-full h-64 md:h-80 object-cover" 
        />
      </Card>
      
      {embedUrl && (
        <Card className="overflow-hidden">
          <div className="aspect-video w-full">
            <iframe
              src={embedUrl}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={`${item.name} video`}
            />
          </div>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="text-3xl font-bold">{item.name}</CardTitle>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-primary">${item.price?.toFixed(2)}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold mb-3">Special Instructions</h4>
            <Textarea 
              placeholder="e.g., 'No onions, please.'"
              value={comment}
              onChange={(e) => onCommentChange(e.target.value)}
            />
          </div>

          <Button size="lg" className="w-full gap-2" onClick={onAddToCart}>
            <ShoppingCart className="h-5 w-5" />
            <span className="text-lg">Add to Cart</span>
          </Button>

          {item.ingredients?.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold mb-3">Ingredients</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {item.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Plus className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground text-base">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.allergens?.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold mb-3">Allergens</h4>
              <div className="flex flex-wrap gap-2">
                {item.allergens.map((allergen, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full font-medium"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {item.comments?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {item.comments.map((comment, index) => (
              <div key={index} className="border-l-2 border-primary pl-4 py-2">
                <div className="flex items-center mb-1">
                  <p className="font-semibold mr-3">{comment.user}</p>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < (comment.rating || 0) ? 'fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
                {comment.comment && <p className="text-muted-foreground italic">"{comment.comment}"</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
