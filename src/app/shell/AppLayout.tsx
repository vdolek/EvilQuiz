import type { MouseEvent } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useMatches, useNavigate } from 'react-router';
import { EqIcon } from '@/components/eq/EqIcon';
import type { RouteHandle } from '@/shell/routes';
import styles from './AppLayout.module.css';

const navigation = [
  { to: '/', label: 'Přehled', icon: 'home' },
  { to: '/otazky', label: 'Otázky', icon: 'list' },
] as const;

export function AppLayout() {
  const handle = useMatches().at(-1)?.handle as RouteHandle | undefined;
  const back = handle?.back;
  const location = useLocation();
  const navigate = useNavigate();

  // A page opened from its back target returns there through history, which restores its URL and scroll.
  function goBack(event: MouseEvent) {
    if ((location.state as { back?: boolean } | null)?.back === true) {
      event.preventDefault();
      void navigate(-1);
    }
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={[styles.headerContent, back && styles.withBack].filter(Boolean).join(' ')}>
          {back && (
            <div className={styles.mobileBack}>
              <Link to={back.to} onClick={goBack} className={styles.backIcon} aria-label={back.label}>
                <EqIcon name="chevronLeft" size="xl" />
              </Link>
              <span className={styles.title}>{back.title}</span>
            </div>
          )}
          <Link to="/" className={styles.brand}>
            <img src="/favicon.svg" alt="" className={styles.logo} />
            EvilQuiz
          </Link>
          <nav className={styles.nav} aria-label="Hlavní navigace">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={styles.navLink ?? ''}>
                <EqIcon name={item.icon} size="tab" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={[styles.main, back && styles.withBack].filter(Boolean).join(' ')}>
        {back && (
          <Link to={back.to} onClick={goBack} className={styles.backLink}>
            <EqIcon name="chevronLeft" size="md" />
            {back.label}
          </Link>
        )}
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
