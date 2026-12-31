import styles from './SectionHeader.module.css';
import type { ReactNode } from 'react';

const SectionHeader = ({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) => {
  return (
    <h2 className={className} id={id}>
      <a className={styles.link} href={`#${id}`}>
        {children}
      </a>
    </h2>
  );
};

export default SectionHeader;
