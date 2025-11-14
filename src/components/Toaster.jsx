import { useEffect, useState } from "react";

export default function Toaster() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    function onToast(e) {
      const t = e.detail;
      setToasts((arr) => [...arr, t]);
      setTimeout(() => {
        setToasts((arr) => arr.filter((x) => x.id !== t.id));
      }, t.duration || 2500);
    }
    document.addEventListener('kn_toast', onToast);
    return () => document.removeEventListener('kn_toast', onToast);
  }, []);

  return (
    <div className="toaster">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}
