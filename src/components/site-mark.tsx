import Image from "next/image";

export function SiteMark({ className = "" }: { className?: string }) {
  return <Image src="/smokies-field-guide-icon.svg?v=2" className={className} width={64} height={64} alt="" unoptimized />;
}

export function SiteIdentity({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "site-identity site-identity-compact" : "site-identity"}>
      <SiteMark className="site-identity-mark" />
      <span className="site-identity-text">Smokies Insider <small className="wordmark-guide">Guide</small></span>
    </span>
  );
}
