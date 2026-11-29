import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';
import { EqIcon } from '@/components/eq/EqIcon';
import styles from './AppLayout.module.css';

const navigation = [
  { to: '/', label: 'Přehled', icon: 'home' },
  { to: '/otazky', label: 'Otázky', icon: 'list' },
] as const;

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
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
      <main className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
