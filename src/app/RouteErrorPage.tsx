import { Button } from '@/components/ui/button';

export function RouteErrorPage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-heading text-2xl font-semibold">Něco se pokazilo</h1>
      <p className="text-muted-foreground">Zkuste stránku načíst znovu.</p>
      <Button
        size="lg"
        className="min-h-11"
        onClick={() => {
          window.location.reload();
        }}
      >
        Načíst znovu
      </Button>
    </div>
  );
}
