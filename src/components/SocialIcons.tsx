export function XBrandIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function GitHubBrandIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.292 9.394 7.865 10.916.575.106.785-.249.785-.554 0-.273-.01-1-.015-1.963-3.199.695-3.875-1.541-3.875-1.541-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.699.079-.699 1.155.081 1.763 1.186 1.763 1.186 1.026 1.758 2.691 1.25 3.347.956.104-.743.402-1.25.731-1.538-2.554-.29-5.239-1.277-5.239-5.683 0-1.255.448-2.281 1.184-3.085-.119-.291-.513-1.462.112-3.047 0 0 .966-.309 3.164 1.178a10.98 10.98 0 0 1 2.88-.387c.977.005 1.962.132 2.88.387 2.196-1.487 3.16-1.178 3.16-1.178.627 1.585.233 2.756.114 3.047.737.804 1.182 1.83 1.182 3.085 0 4.417-2.689 5.39-5.252 5.675.413.356.781 1.059.781 2.134 0 1.54-.014 2.782-.014 3.16 0 .308.207.666.791.553C20.211 21.39 23.5 17.081 23.5 12 23.5 5.649 18.351.5 12 .5z" />
    </svg>
  );
}

export function InstagramBrandIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
