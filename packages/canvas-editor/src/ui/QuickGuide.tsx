import { useState } from 'react';
import { Icon } from './icons';

const GUIDE_TEXT = '3 步出爆款图文：1.双击改字 → 2.底部切换多页 → 3.右上角导出高清图';

/** Compact dismissible getting-started strip directly beneath the topbar. */
export function QuickGuide() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="quick-guide" role="note" aria-label="快速引导">
      <span className="qg-badge" aria-hidden="true">3 步</span>
      <span className="qg-text">{GUIDE_TEXT}</span>
      <button type="button" className="qg-close" aria-label="关闭引导" title="关闭引导" onClick={() => setOpen(false)}>
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
