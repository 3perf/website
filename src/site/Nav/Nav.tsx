import styles from './Nav.module.css';
import clsx from 'classnames';
import Logo, { LogoKind } from '../Logo/Logo';

interface Props {
  className?: string;
  logoKind?: LogoKind;
  lightLinks?: boolean;
  home?: boolean;
}

export default function Nav({ className, logoKind, lightLinks, home }: Props) {
  const logo = <Logo className={styles.logo} logoKind={logoKind} />;

  return (
    <div className={clsx(styles.container, className)}>
      {home ? (
        <div data-home-logo>{logo}</div>
      ) : (
        <a className={styles.blockLink} aria-label="Home" href="/">
          {logo}
        </a>
      )}
      <div className={clsx(styles.itemsWrapper, lightLinks && styles.light)}>
        <div className={styles.items}>
          <a href="/">Talks and Case Studies</a>
          <a href="/workshops/">Workshops</a>
          <div className={styles.secondaryItems}>
            <a href="mailto:perf@3perf.com">perf@3perf.com</a>
          </div>
        </div>
      </div>
    </div>
  );
}
