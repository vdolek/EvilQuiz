import { Link, Outlet } from 'react-router';

export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]">
      <header className="sticky top-0 z-10 border-b bg-background/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center px-4 md:px-6">
          <Link to="/" className="flex min-h-11 items-center gap-2 font-heading text-lg font-semibold">
            <img src="/favicon.svg" alt="" className="size-7" />
            EvilQuiz
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-6 md:py-10">
        <Outlet />
      </main>
    </div>
  );
}
