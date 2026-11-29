import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <h1 className="font-heading text-2xl font-semibold">Stránka nenalezena</h1>
      <p className="text-muted-foreground">Tato stránka neexistuje.</p>
      <Button asChild size="lg" className="min-h-11">
        <Link to="/">Zpět na úvod</Link>
      </Button>
    </div>
  );
}
