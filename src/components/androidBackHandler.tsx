import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { App as CapasitorApp } from '@capacitor/app';

export function AndroidBackHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const listener = CapasitorApp.addListener('backButton', () => {
      if (location.pathname === '/' || location.pathname === '/onboarding') {
        CapacitorApp.exitApp();
      } else {
        navigate(-1);
      }
    });

    return () => {
      listener.then((handle) => handle.remove());
    }
  }, [location.pathname, navigate]);

  return null;
}
