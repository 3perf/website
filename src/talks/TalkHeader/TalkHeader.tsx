import type { Picture } from '../../images/picture';
import styles from './TalkHeader.module.css';
import Image from '../../images/Image/Image';
import clsx from 'classnames';
import type { ReactNode } from 'react';

interface TalkHeaderProps {
  imageData: Picture;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
}

const TalkHeader = ({
  imageData,
  title,
  subtitle,
  children,
  className,
}: TalkHeaderProps) => (
  <div className={clsx(styles.container, className)}>
    <Image className={styles.image} loading="eager" imageData={imageData} />
    <h1 className={styles.title}>
      {title}
      {subtitle && (
        <>
          : <span className={styles.subtitle}>{subtitle}</span>
        </>
      )}
    </h1>
    <div>{children}</div>
  </div>
);

export default TalkHeader;
