export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="Ilustrasi layar belajar berisi kode dan buku"
      className="h-auto w-full max-w-[420px]"
    >
      {/* Latar lembut */}
      <circle cx="210" cy="158" r="132" fill="#ffffff" fillOpacity="0.10" />
      <circle cx="352" cy="70" r="40" fill="#F08A3C" fillOpacity="0.9" />

      {/* Jendela kode */}
      <rect
        x="46"
        y="58"
        width="268"
        height="176"
        rx="18"
        fill="#FFFFFF"
      />
      <rect x="46" y="58" width="268" height="34" rx="18" fill="#EAF2FF" />
      <rect x="46" y="80" width="268" height="12" fill="#EAF2FF" />
      <circle cx="68" cy="75" r="4.5" fill="#F08A3C" />
      <circle cx="84" cy="75" r="4.5" fill="#5E92EC" />
      <circle cx="100" cy="75" r="4.5" fill="#C7D8F5" />

      {/* Baris kode */}
      <rect x="70" y="112" width="54" height="9" rx="4.5" fill="#3B6FD8" />
      <rect x="132" y="112" width="96" height="9" rx="4.5" fill="#C7D8F5" />

      <rect x="86" y="136" width="40" height="9" rx="4.5" fill="#F08A3C" />
      <rect x="134" y="136" width="120" height="9" rx="4.5" fill="#E2E8F0" />

      <rect x="86" y="160" width="64" height="9" rx="4.5" fill="#5E92EC" />
      <rect x="158" y="160" width="58" height="9" rx="4.5" fill="#E2E8F0" />

      <rect x="70" y="184" width="36" height="9" rx="4.5" fill="#3B6FD8" />
      <rect x="114" y="184" width="84" height="9" rx="4.5" fill="#C7D8F5" />

      {/* Tumpukan buku */}
      <rect x="248" y="204" width="126" height="20" rx="7" fill="#3B6FD8" />
      <rect x="260" y="182" width="102" height="20" rx="7" fill="#5E92EC" />
      <rect x="272" y="160" width="78" height="20" rx="7" fill="#F08A3C" />
      <rect x="272" y="168" width="10" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.85" />

      {/* Badge centang */}
      <circle cx="92" cy="228" r="26" fill="#FFFFFF" />
      <path
        d="M80 228.5l8 8 16-17"
        fill="none"
        stroke="#3B6FD8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Garis bawah aksen */}
      <rect x="140" y="268" width="140" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.35" />
      <rect x="140" y="268" width="70" height="10" rx="5" fill="#F08A3C" />
    </svg>
  )
}
