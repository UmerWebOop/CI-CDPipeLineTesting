import React, { useRef, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

interface PanelIframeProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

const PanelIframe: React.FC<PanelIframeProps> = ({ children, style, className }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeBody, setIframeBody] = useState<HTMLBodyElement | null>(null);

  useEffect(() => {
    const handleLoad = () => {
      if (iframeRef.current && iframeRef.current.contentDocument) {
        setIframeBody(iframeRef.current.contentDocument.body as HTMLBodyElement);
      }
    };
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener('load', handleLoad);
      // If already loaded
      if (iframe.contentDocument?.readyState === 'complete') {
        setIframeBody(iframe.contentDocument.body as HTMLBodyElement);
      }
    }
    return () => {
      if (iframe) {
        iframe.removeEventListener('load', handleLoad);
      }
    };
  }, []);

  return (
    <>
      <iframe
        ref={iframeRef}
        style={{ width: '100%', height: '100%', border: 'none', ...style }}
        className={className}
        title="Panel Content"
      />
      {iframeBody && ReactDOM.createPortal(children, iframeBody)}
    </>
  );
};

export default PanelIframe; 