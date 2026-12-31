import styles from './Marquee.module.css';
import clsx from 'classnames';
import type { ReactNode } from 'react';

const Marquee = ({
  className,
  duration,
  children,
}: {
  className?: string;
  duration: number;
  children: ReactNode;
}) => {
  return (
    <div className={clsx(styles.marqueeContainer, className)}>
      <div
        className={styles.marqueeAnimation}
        style={{ animationDuration: duration + 's' }}
      >
        <div className={styles.marqueeWrapper}>{children}</div>
        <div className={styles.marqueeWrapper}>{children}</div>
      </div>
    </div>
  );
};

export default Marquee;
