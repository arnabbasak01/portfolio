import { profile } from '../portfolio';

export function Socials() {
  return <>
    <a href={profile.github} aria-label="GitHub" className="circle">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.81-1.35-3.81-1.35-.52-1.31-1.26-1.66-1.26-1.66-1.02-.7.08-.68.08-.68 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.59 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.11 1.16a10.78 10.78 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.1v3.09c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .9Z"/>
      </svg>
    </a>
    <a href={profile.linkedin} aria-label="LinkedIn" className="circle">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <circle cx="3" cy="3" r="2.1"/><path d="M1 7h4v12H1zm6.5 0h3.7v1.64c.64-1.19 1.83-1.98 3.62-1.98 3.87 0 4.2 2.47 4.2 5.54V19H15v-6.12c0-1.38-.05-2.83-1.83-2.83s-1.99 1.39-1.99 2.72V19H7.5z"/>
      </svg>
    </a>
  </>;
}
