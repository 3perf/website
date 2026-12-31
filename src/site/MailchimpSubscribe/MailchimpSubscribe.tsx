import styles from './MailchimpSubscribe.module.css';

// Local .env files go through Vite. Netlify sets the same variable on the build process.
const mailchimpSubscribeUrl =
  import.meta.env.GATSBY_MAILCHIMP_3PERF_SUBSCRIBERS ??
  process.env.GATSBY_MAILCHIMP_3PERF_SUBSCRIBERS;

if (process.env.NETLIFY && !mailchimpSubscribeUrl)
  throw new Error('Missing Mailchimp subscription URL');

interface MailchimpSubscribeProps {
  className?: string;
  text: string;
  tags?: string;
}

const MailchimpSubscribe = ({
  className,
  text,
  tags,
}: MailchimpSubscribeProps) => {
  return (
    <div className={className}>
      <p>{text}</p>

      <form
        className={styles.mailchimpForm}
        action={mailchimpSubscribeUrl}
        method="post"
        id="mc-embedded-subscribe-form"
        name="mc-embedded-subscribe-form"
        target="_blank"
      >
        <div>
          <input
            className={styles.mailchimpInput}
            placeholder="Your email"
            type="email"
            name="EMAIL"
            required={true}
          />
          <input
            className={styles.mailchimpSubmit}
            disabled={!mailchimpSubscribeUrl}
            type="submit"
            value="Subscribe"
          />
        </div>
        {tags && (
          <div hidden>
            <input type="hidden" name="tags" value={tags} />
          </div>
        )}
        <div aria-hidden="true" className={styles.hiddenDiv}>
          <input
            type="text"
            name="b_d7d2af05c405078e8f6a48956_6c7cabbc15"
            tabIndex={-1}
            defaultValue=""
          />
        </div>
      </form>
    </div>
  );
};

export default MailchimpSubscribe;
