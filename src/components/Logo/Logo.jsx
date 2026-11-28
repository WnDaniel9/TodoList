// Bolinha de destaque com "wn" minúsculo desenhado em traço contínuo
const Logo = ({ size = 32 }) => (
  <svg className="logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="var(--accent)" />
    <g fill="none" stroke="var(--accent-ink)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 16l2.6 9 3.4-7.5 3.4 7.5 2.6-9" />
      <path d="M24 25V16M24 19.5Q24 16 28 16Q32 16 32 20.5V25" />
    </g>
  </svg>
);

export default Logo;
