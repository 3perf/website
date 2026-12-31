import type { ReactNode } from 'react';
import styles from './TableOfContents.module.css';

export default function TableOfContents({ children }: { children: ReactNode }) {
  return (
    <div className={styles.contents}>
      Jump to:
      <div className={styles.columns}>{children}</div>
    </div>
  );
}
