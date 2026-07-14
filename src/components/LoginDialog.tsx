import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Lock, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { config } from '@/config';

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const { login } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedPassword = password.trim();
    if (!trimmedPassword) {
      setError('Please enter the password');
      return;
    }

    if (login(trimmedPassword)) {
      onOpenChange(false);
      setPassword('');
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Lock className="h-5 w-5 text-[hsl(var(--report-blue))]" />
            Private area
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter the password"
              className="focus-visible:ring-[hsl(var(--report-blue))]"
              maxLength={100}
              autoFocus
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-[hsl(var(--report-blue))] hover:bg-[hsl(var(--report-blue-glow))]"
          >
            Unlock
          </Button>
        </form>

        <Collapsible open={helpOpen} onOpenChange={setHelpOpen} className="mt-4">
          <CollapsibleTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
            {helpOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            Where can I find the password?
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground space-y-2">
            <p>This area is shared with grant givers and partners.</p>
            {config.links.contactEmail && (
              <p>
                If you should have access, contact us at{' '}
                <a
                  href={`mailto:${config.links.contactEmail}`}
                  className="text-[hsl(var(--report-blue))] hover:underline"
                >
                  {config.links.contactEmail}
                </a>
                .
              </p>
            )}
          </CollapsibleContent>
        </Collapsible>
      </DialogContent>
    </Dialog>
  );
}
