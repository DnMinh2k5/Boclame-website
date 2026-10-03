const socialAccounts = [
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61595107913027', className: 'facebook' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@boc_la_me?lang=vi-VN', className: 'tiktok' },
  { name: 'Instagram', href: 'https://www.instagram.com/boc_la_me/', className: 'instagram' },
];

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`} aria-label="Mạng xã hội Bóc Là Mê">
      {socialAccounts.map((account) => (
        <a
          key={account.name}
          href={account.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Mở ${account.name} của Bóc Là Mê`}
          className={`social-link social-link-${account.className}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {account.className === 'facebook' && <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.4Z" />}
            {account.className === 'tiktok' && <path d="M14 3v11.2a3.2 3.2 0 1 1-2.7-3.16V8.3a6.2 6.2 0 1 0 6.1 6.2V9.2a8.5 8.5 0 0 0 3.6.8V6.8A5 5 0 0 1 16 3h-2Z" />}
            {account.className === 'instagram' && <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.8" r="1.2" /></>}
          </svg>
          <span className="social-link-label">{account.name}</span>
        </a>
      ))}
    </div>
  );
}
