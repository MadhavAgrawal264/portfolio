import { useState } from 'react';
import { SITE } from '../data/site';
import { MagneticButton } from './MagneticButton';

interface ResumeButtonProps {
  label?: string;
  className?: string;
}

export function ResumeButton({
  label = 'Download Resume',
  className = '',
}: ResumeButtonProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const handleDownload = async () => {
    setNotice(null);
    try {
      const res = await fetch(SITE.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.toLowerCase().includes('pdf')) {
        const a = document.createElement('a');
        a.href = SITE.resumeUrl;
        a.download = SITE.resumeFileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }
      setNotice(`Add ${SITE.resumeFileName} to public/ to enable PDF download.`);
    } catch {
      setNotice(`Add ${SITE.resumeFileName} to public/ to enable PDF download.`);
    }
    window.setTimeout(() => setNotice(null), 5000);
  };

  return (
    <div className={`inline-flex flex-col items-start gap-2 ${className}`}>
      <MagneticButton>
        <button type="button" onClick={handleDownload} className="pill-btn">
          <span>{label}</span>
          <span aria-hidden="true">↓</span>
        </button>
      </MagneticButton>
      {notice && (
        <span
          role="status"
          aria-live="polite"
          className="text-xs leading-snug"
          style={{ color: 'var(--muted)' }}
        >
          {notice}
        </span>
      )}
    </div>
  );
}
