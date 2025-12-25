import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const HOST_PASSWORD = 'caspian';

interface HostPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export const HostPasswordDialog = ({ open, onOpenChange, onSuccess }: HostPasswordDialogProps) => {
  const [password, setPassword] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChecking(true);
    
    setTimeout(() => {
      if (password.toLowerCase() === HOST_PASSWORD.toLowerCase()) {
        toast.success('Welcome, Quizmaster! 👑');
        onSuccess();
        onOpenChange(false);
        setPassword('');
      } else {
        toast.error('Incorrect password');
        setPassword('');
      }
      setIsChecking(false);
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="card-christmas border-border/50 max-w-sm">
        <DialogHeader>
          <div className="text-4xl text-center mb-2">👑</div>
          <DialogTitle className="font-display text-center text-xl">
            Quizmaster Access
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Enter the host password to continue
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <Input
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 bg-background/50 border-border/50 text-center text-lg font-medium"
            autoFocus
          />
          
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setPassword('');
              }}
              className="flex-1 h-12"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!password || isChecking}
              className="flex-1 h-12 btn-christmas-red"
            >
              {isChecking ? 'Checking...' : 'Enter'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
