/** Avatar ilustrativo do usuário: silhueta geométrica, sem rosto. */
export function UserAvatar({ size = "2.2em" }: { size?: string }) {
  return (
    <svg viewBox="0 0 40 40" style={{ width: size, height: size, flex: "none", display: "block" }} aria-hidden>
      <circle cx="20" cy="20" r="20" fill="#788C5D" />
      <circle cx="20" cy="16" r="6.4" fill="#FAF9F5" />
      <path d="M8.5 34.5c1.6-6.4 6.3-10 11.5-10s9.9 3.6 11.5 10A19.9 19.9 0 0 1 20 40a19.9 19.9 0 0 1-11.5-5.5Z" fill="#FAF9F5" />
      <circle cx="31" cy="9" r="3.2" fill="#D97757" />
    </svg>
  );
}
