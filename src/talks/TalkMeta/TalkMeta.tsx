import type { Picture } from '../../images/picture';
import styles from './TalkMeta.module.css';
import Image from '../../images/Image/Image';
import clsx from 'classnames';
import { Fragment } from 'react';
import type { ReactNode } from 'react';

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

interface TalkMetaProps {
  author?: {
    imageData: Picture;
    name: string;
    link: string;
  };
  children?: ReactNode;
  lastUpdatedDate?: Date;
  className?: string;
}

const TalkMeta = ({
  author,
  className,
  lastUpdatedDate,
  children,
}: TalkMetaProps) => {
  const items: ReactNode[] = [];

  if (lastUpdatedDate) {
    items.push(
      <span key="last-updated-date">
        Last updated:{' '}
        <time dateTime={lastUpdatedDate.toISOString()}>
          {formatDate(lastUpdatedDate)}
        </time>
      </span>,
    );
  }

  if (author) {
    items.push(
      <Fragment key="author">
        Author:{' '}
        <a className={styles.authorLink} href={author.link} rel="author">
          <Image className={styles.authorImage} imageData={author.imageData} />
          <span className={styles.authorName}>{author.name}</span>
        </a>
      </Fragment>,
    );
  }

  if (children) {
    items.push(
      <Fragment key="presented-at">Presented at {children}</Fragment>,
    );
  }

  const itemsWithSeparators = items.reduce<ReactNode[]>((acc, item, index) => {
    if (index > 0) {
      acc.push(' · ');
    }
    acc.push(item);
    return acc;
  }, []);

  return (
    <div className={clsx(styles.container, className)}>
      {itemsWithSeparators}
    </div>
  );
};

export default TalkMeta;
