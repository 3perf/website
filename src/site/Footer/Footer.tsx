import styles from './Footer.module.css';

interface FooterProps {
  className?: string;
  license?: boolean;
}

const Footer = ({ className, license = true }: FooterProps) => (
  <div className={className}>
    <div className={styles.credentials}>
      <span>
        <a href="/">PerfPerfPerf</a> · 2017–{new Date().getFullYear()}
        {license && (
          <span>
            {' '}
            · License:{' '}
            <a
              className={styles.licenseName}
              href="https://creativecommons.org/licenses/by-sa/4.0/"
            >
              CC BY-SA
            </a>
          </span>
        )}
      </span>
      <span>🖤</span>
    </div>
    <div className={styles.legal}>
      Sole proprietorship (eenmanszaak). Amsterdam, Netherlands. KvK no.
      86522469. VAT ID NL004265772B46.{' '}
      <a href="/legal/terms/">Terms and Conditions</a>.{' '}
      <a href="/legal/privacy/">Privacy Policy</a>
    </div>
  </div>
);

export default Footer;
