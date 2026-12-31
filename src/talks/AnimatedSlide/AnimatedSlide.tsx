import Slide from '../Slide/Slide';
import styles from './AnimatedSlide.module.css';
import clsx from 'classnames';
import type { ReactNode } from 'react';

// Icons from https://heroicons.com/. License: MIT
const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M2 10a8 8 0 1116 0 8 8 0 01-16 0zm6.39-2.908a.75.75 0 01.766.027l3.5 2.25a.75.75 0 010 1.262l-3.5 2.25A.75.75 0 018 12.25v-4.5a.75.75 0 01.39-.658z"
      clipRule="evenodd"
    />
  </svg>
);

const PauseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M2 10a8 8 0 1116 0 8 8 0 01-16 0zm5-2.25A.75.75 0 017.75 7h.5a.75.75 0 01.75.75v4.5a.75.75 0 01-.75.75h-.5a.75.75 0 01-.75-.75v-4.5zm4 0a.75.75 0 01.75-.75h.5a.75.75 0 01.75.75v4.5a.75.75 0 01-.75.75h-.5a.75.75 0 01-.75-.75v-4.5z"
      clipRule="evenodd"
    />
  </svg>
);

const ReplayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
      clipRule="evenodd"
    />
  </svg>
);

interface Props {
  slideId: string;
  svg: string;
  children: ReactNode;
  className?: string;
  hasControls?: boolean;
}

export default function AnimatedSlide({
  slideId,
  svg,
  children,
  className,
  hasControls,
}: Props) {
  return (
    <Slide
      slideId={slideId}
      className={clsx(styles.container, className)}
      image={
        <div
          data-animation={hasControls ? 'on-viewport-entry' : 'enabled'}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      }
      controls={
        hasControls && (
          <div className={styles.controls}>
            <button className={styles.controlButton} type="button">
              <span data-state="paused">
                <PlayIcon /> Play
              </span>
              <span hidden data-state="running">
                <PauseIcon /> Pause
              </span>
              <span hidden data-state="finished">
                <ReplayIcon /> Replay
              </span>
            </button>
          </div>
        )
      }
    >
      {children}
    </Slide>
  );
}
