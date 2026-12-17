import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';

let push: (msg: string) => void = () => {};

/** Fire-and-forget toast: toast('Board deleted'). */
export function toast(msg: string) {
  push(msg);
}

export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; key: number } | null>(null);
  useEffect(() => {
    push = (text) => setMsg({ text, key: Date.now() });
  }, []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2400);
    return () => clearTimeout(t);
  }, [msg]);
  if (!msg) return null;
  return (
    <div className="toast" key={msg.key} role="status">
      <Check size={16} /> {msg.text}
    </div>
  );
}
