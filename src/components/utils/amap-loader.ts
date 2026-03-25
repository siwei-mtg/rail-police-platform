let aMapScriptPromise: Promise<void> | null = null;

export const loadAMapScript = (key: string, securityCode?: string): Promise<void> => {
  if (aMapScriptPromise) return aMapScriptPromise;

  aMapScriptPromise = new Promise((resolve, reject) => {
    if ((window as any).AMap) {
      resolve();
      return;
    }

    // Set security config if provided
    if (securityCode) {
      (window as any)._AMapSecurityConfig = {
        securityJsCode: securityCode,
      };
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${key}`;
    script.async = true;
    script.onload = () => {
      resolve();
    };
    script.onerror = (e) => {
      reject(e);
      aMapScriptPromise = null; // Reset on error so we can try again
    };
    document.head.appendChild(script);
  });

  return aMapScriptPromise;
};
