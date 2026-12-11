// Simple inline line icons (stroke = currentColor).
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function Icon({ name, size = 28 }) {
  const s = { width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': true };
  switch (name) {
    case 'cocktail':
      return (<svg {...s}><g {...P}><path d="M7 7h18l-9 10z" /><path d="M16 17v9M11 26h10" /><circle cx="22" cy="6" r="3" /></g></svg>);
    case 'bed':
      return (<svg {...s}><g {...P}><path d="M4 24V9M4 18h24v6M28 18v-3a4 4 0 0 0-4-4H14v7" /><circle cx="9" cy="14" r="2.5" /></g></svg>);
    case 'weights':
      return (<svg {...s}><g {...P}><path d="M10 16h12" /><rect x="5" y="10" width="5" height="12" rx="1.5" /><rect x="22" y="10" width="5" height="12" rx="1.5" /><path d="M3 13v6M29 13v6" /></g></svg>);
    case 'rope':
      return (<svg {...s}><g {...P}><path d="M4 22c4-8 8 8 12 0s8 8 12 0" /><path d="M4 12c4-8 8 8 12 0s8 8 12 0" /></g></svg>);
    case 'whatsapp':
      return (<svg {...s} viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>);
    case 'phone':
      return (<svg {...s} viewBox="0 0 24 24"><path {...P} d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>);
    case 'mail':
      return (<svg {...s} viewBox="0 0 24 24"><g {...P}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></g></svg>);
    case 'pin':
      return (<svg {...s} viewBox="0 0 24 24"><g {...P}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></g></svg>);
    case 'clock':
      return (<svg {...s} viewBox="0 0 24 24"><g {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g></svg>);
    case 'instagram':
      return (<svg {...s} viewBox="0 0 24 24"><g {...P}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></g></svg>);
    case 'facebook':
      return (<svg {...s} viewBox="0 0 24 24"><path {...P} d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" /></svg>);
    case 'play':
      return (<svg {...s} viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" /></svg>);
    case 'check':
      return (<svg {...s} viewBox="0 0 24 24"><path {...P} d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
    case 'star':
      return (<svg {...s} viewBox="0 0 24 24"><path fill="currentColor" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>);
    case 'photos':
      return (<svg {...s} viewBox="0 0 24 24"><g {...P}><rect x="3" y="5" width="15" height="13" rx="2" /><path d="M7 21h12a2 2 0 0 0 2-2V8" /><path d="m3 15 4-4 4 4 2-2 5 5" /></g></svg>);
    default:
      return null;
  }
}
