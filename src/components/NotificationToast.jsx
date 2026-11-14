import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function NotificationToast() {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  const isSuccess = toastMessage.type === 'success';

  return (
    <div style={{
      position: 'fixed',
      top: '1.5rem',
      right: '1.5rem',
      zIndex: 9999,
      backgroundColor: '#ffffff',
      border: isSuccess ? '1px solid var(--emerald-400)' : '1px solid var(--primary-400)',
      borderRadius: 'var(--radius-lg)',
      padding: '0.85rem 1.25rem',
      boxShadow: '0 15px 30px -5px rgba(15, 23, 42, 0.25)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      maxWidth: '380px',
      animation: 'slideUp 0.25s ease'
    }}>
      <div style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        backgroundColor: isSuccess ? 'var(--emerald-100)' : 'var(--primary-100)',
        color: isSuccess ? 'var(--emerald-600)' : 'var(--primary-600)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        {isSuccess ? <CheckCircle2 size={16} /> : <Info size={16} />}
      </div>

      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--slate-800)', flex: 1, lineHeight: 1.3 }}>
        {toastMessage.message}
      </div>
    </div>
  );
}
