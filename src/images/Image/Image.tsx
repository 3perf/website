import type { Picture } from '../picture';
import styles from './Image.module.css';

interface Props {
  imageData: Picture;
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export default function Image({
  imageData,
  alt = '',
  className = '',
  loading = 'lazy',
}: Props) {
  const { width, height, src, srcSet, fixed } = imageData;

  return (
    <span className={styles.container + ' ' + className}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={
          fixed
            ? width + 'px'
            : '(max-width: ' + width + 'px) 100vw, ' + width + 'px'
        }
        width={width}
        height={height}
        loading={loading}
        alt={alt}
        style={
          fixed ? undefined : { width: '100%', maxWidth: width, height: 'auto' }
        }
      />
    </span>
  );
}
