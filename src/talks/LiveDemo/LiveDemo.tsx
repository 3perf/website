import styles from './LiveDemo.module.css';
import clsx from 'classnames';

interface LiveDemoProps {
  slideId: string;
  title: string;
  videoSource: string;
  videoWidth: number;
  videoHeight: number;
  className?: string;
}

const LiveDemo = ({
  slideId,
  title,
  className,
  videoSource,
  videoWidth,
  videoHeight,
}: LiveDemoProps) => (
  <figure className={clsx(styles.figure, className)} id={slideId}>
    <figcaption className={styles.caption}>
      <a className={styles.link} href={`#${slideId}`}>
        <span className={styles.captionHeader}>Live Demo:</span> {title}
      </a>
    </figcaption>
    <div
      className={styles.video}
      style={{
        aspectRatio: `${videoWidth} / ${videoHeight}`,
        maxWidth: videoWidth,
      }}
    >
      <iframe
        width="100%"
        src={`${videoSource}?rel=0&modestbranding=1&cc_load_policy=1`}
        title={title}
        style={{ border: 0 }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  </figure>
);

export default LiveDemo;
