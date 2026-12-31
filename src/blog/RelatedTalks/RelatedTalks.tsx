import styles from './RelatedTalks.module.css';
import clsx from 'classnames';
import { picture } from '../../images/picture';
import webPerf from './web-perf-101.png';
import concurrency from './react-concurrency.png';
import Image from '../../images/Image/Image';

const talks = [
  {
    image: await picture(webPerf, { height: 130 }),
    title: 'Web Performance 101',
    href: '/talks/web-perf-101/',
  },
  {
    image: await picture(concurrency, { height: 130 }),
    title: 'React Concurrency, Explained',
    href: '/talks/react-concurrency/',
  },
];

interface RelatedTalksProps {
  className?: string;
}

const RelatedTalks = ({ className }: RelatedTalksProps) => {
  return (
    <ul className={clsx(styles.container, className)}>
      {talks.map((i) => (
        <li className={styles.item} key={i.href}>
          <a className={styles.itemLink} href={i.href}>
            <Image alt="" imageData={i.image} />
            <div>
              <span className={styles.label}>{i.title}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default RelatedTalks;
