import { isValidElement, type ReactElement, type ReactNode } from 'react';
import clsx from 'classnames';
import { picture } from '../../images/picture';
import Image from '../../images/Image/Image';
import styles from './Slide.module.css';

interface SlideProps {
  slideId: string;
  image: Promise<{ default: ImageMetadata }> | ReactElement;
  alt?: string;
  controls?: ReactNode;
  children: ReactNode;
  className?: string;
  useImageBorder?: boolean;
  isSectionHeader?: boolean;
}

export default async function Slide({
  slideId,
  image,
  alt,
  controls,
  children,
  className,
  useImageBorder,
  isSectionHeader,
}: SlideProps) {
  let visual;
  if (isValidElement(image)) {
    visual = image;
  } else {
    const source = (await image).default;
    const imageData = await picture(source, {
      width: isSectionHeader ? 700 : 500,
    });

    visual = (
      <Image className={styles.slideImage} alt={alt} imageData={imageData} />
    );
  }

  const permalink = (
    <a
      className={clsx(
        styles.imageWrapper,
        useImageBorder && styles.bordered,
        isSectionHeader && styles.heading,
      )}
      href={`#${slideId}`}
    >
      {visual}
    </a>
  );

  return (
    <figure
      className={clsx(styles.container, className)}
      id={slideId}
      data-section={isSectionHeader}
    >
      {controls ? (
        <div>
          {permalink}
          {controls}
        </div>
      ) : (
        permalink
      )}

      <figcaption
        className={clsx(styles.text, isSectionHeader && styles.heading)}
      >
        {children}
      </figcaption>
    </figure>
  );
}
