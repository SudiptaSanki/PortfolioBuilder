import React, { useEffect, useRef, useCallback } from 'react';

// ---------------------------------------------------------------
// Cloudflare Turnstile Widget — React wrapper
// Uses a test key by default; replace with your real key for production
// ---------------------------------------------------------------
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'; // TEST KEY fallback

const TurnstileWidget = ({ onVerify, theme = 'dark' }) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);

  const handleCallback = useCallback((token) => {
    onVerify && onVerify(token);
  }, [onVerify]);

  useEffect(() => {
    // Wait for the Turnstile script to load
    const renderWidget = () => {
      if (window.turnstile && containerRef.current && !widgetIdRef.current) {
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: theme,
          callback: handleCallback,
        });
      }
    };

    // If script already loaded
    if (window.turnstile) {
      renderWidget();
    } else {
      // Poll for script load
      const interval = setInterval(() => {
        if (window.turnstile) {
          clearInterval(interval);
          renderWidget();
        }
      }, 500);
      return () => clearInterval(interval);
    }

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current); } catch (e) {}
        widgetIdRef.current = null;
      }
    };
  }, [theme, handleCallback]);

  return (
    <div
      ref={containerRef}
      style={{
        display: 'flex',
        justifyContent: 'center',
        minHeight: 65,
      }}
    />
  );
};

export default TurnstileWidget;
