import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LoginDialog } from './LoginDialog';
import { Button } from '@/components/ui/button';
import { Lock, LockOpen } from 'lucide-react';

/**
 * Small lock button in the header. Only appears when a password gate is
 * configured (VITE_REPORTS_PASSWORD). Locked → opens the password dialog;
 * unlocked → click to lock again.
 */
export function UserButton() {
  const { gateEnabled, isAuthenticated, logout } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);

  if (!gateEnabled) return null;

  if (!isAuthenticated) {
    return (
      <>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLoginOpen(true)}
          className="text-muted-foreground hover:text-foreground"
          title="Unlock private area"
        >
          <Lock className="h-5 w-5" />
        </Button>
        <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
      </>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={logout}
      className="text-green-500 hover:text-green-600"
      title="Lock private area"
    >
      <LockOpen className="h-5 w-5" />
    </Button>
  );
}
