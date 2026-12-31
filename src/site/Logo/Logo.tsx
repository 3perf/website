import svg from './logo.component.svg?raw';
import styles from './Logo.module.css';

export enum LogoKind {
  Black,
  White,
}

interface Props {
  className?: string;
  logoKind?: LogoKind;
}

export default function Logo({
  className = '',
  logoKind = LogoKind.Black,
}: Props) {
  return (
    <div
      className={styles.logo + ' ' + className}
      style={{ color: logoKind === LogoKind.Black ? 'black' : 'white' }}
      dangerouslySetInnerHTML={{ __html: svg.slice(svg.indexOf('<svg')) }}
    />
  );
}
