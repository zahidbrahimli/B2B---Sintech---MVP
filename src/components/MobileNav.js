import React from 'react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileNav = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <div className="grid gap-4 py-4">
          <Link 
            to="/dashboard" 
            className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
