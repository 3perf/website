import { renderToStaticMarkup } from 'react-dom/server';
import { formatPostDate } from './formatDate';
import prose from '../Flow.module.css';
import styles from './XPost.module.css';

const authors: Record<string, string> = {
  iamakulov: 'Ivan Akulov',
  aniketmandle11: 'Aniket',
  geoffreylitt: 'Geoffrey Litt',
};

interface Post {
  handle: string;
  id: string;
  date: string;
  html: string;
  quoted: boolean;
}

function PostCard({ handle, id, date, html, quoted }: Post) {
  const name = authors[handle];
  if (!name) throw new Error('Unknown X author: ' + handle);

  const url = 'https://x.com/' + handle + '/status/' + id;
  const postDate = (
    <time dateTime={date} data-post-date={quoted ? 'short' : 'full'}>
      {formatPostDate(date, quoted, 'UTC')}
    </time>
  );
  const size = quoted ? 20 : 44;

  return (
    <div id={'post-' + id} className={quoted ? styles.quote : styles.post}>
      <div className={styles.header}>
        <a className={styles.author} href={'https://x.com/' + handle}>
          <img
            src={'/posts/' + handle + '.jpg'}
            alt=""
            width={size}
            height={size}
            loading="lazy"
          />
          <span>
            <strong>{name}</strong> <span>@{handle}</span>
          </span>
        </a>

        {quoted ? (
          <a href={url}>{postDate}</a>
        ) : (
          <a href={url} aria-label="View post on X">
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-7-6.1 7H2l7.8-9L1.5 2h7l4.8 6.4L18.9 2Zm-1.2 18h1.9L7.5 3.9H5.4Z" />
            </svg>
          </a>
        )}
      </div>

      <div
        className={styles.body + ' ' + prose.flow}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {!quoted && (
        <div className={styles.footer}>
          <a href={url}>{postDate}</a>
          <a href={url}>Read on X ↗</a>
        </div>
      )}
    </div>
  );
}

export function renderPost(post: Post) {
  return renderToStaticMarkup(<PostCard {...post} />);
}
