import React, { useEffect, useMemo, useRef } from 'react';
import { Rnd } from 'react-rnd';
import 'bootstrap/dist/css/bootstrap.min.css';
import './ModalComponent.css';

interface ModalProps {
  id: string; // Unique identifier for each modal instance
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  width?: number;
  height?: number;
  onSave?: () => void; // Optional save handler
  showSaveButton?: boolean; // Control save button visibility
  saveButtonText?: string; // Custom save button text
  closeButtonText?: string; // Custom close button text
}

const ModalComponent: React.FC<ModalProps> = ({
  id,
  isOpen,
  onClose,
  children,
  title = 'Modal',
  size = 'lg',
  width,
  height,
  onSave,
  showSaveButton = true,
  saveButtonText = 'Save changes',
  closeButtonText = 'Close',
}) => {
  const rndRef = useRef<Rnd | null>(null); // Ref to access Rnd instance

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const sizeMap = useMemo(
    () => ({
      sm: { width: 300, height: 200 },
      md: { width: 500, height: 300 },
      lg: { width: 800, height: 400 },
      xl: { width: 1140, height: 500 },
    }),
    []
  );

  const defaultSize = useMemo(
    () => ({
      width: width || sizeMap[size].width,
      height: height || sizeMap[size].height,
    }),
    [width, height, size, sizeMap]
  );

  const handleSave = () => {
    if (onSave) {
      onSave();
    } else {
      console.log(`Save clicked for modal: ${id}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block', pointerEvents: 'none' }}
      id={`modal-${id}`}
      data-modal-id={id}
    >
      <Rnd
        ref={rndRef}
        default={{
          x: (window.innerWidth - defaultSize.width) / 2,
          y: (window.innerHeight - defaultSize.height) / 2,
          width: defaultSize.width,
          height: defaultSize.height,
        }}
        minWidth={200}
        minHeight={150}
        maxWidth={window.innerWidth}
        maxHeight={window.innerHeight}
        bounds="window"
        dragHandleClassName={`modal-header-${id}`}
        style={{
          position: 'fixed',
          zIndex: 1051,
          overflow: 'hidden',
          pointerEvents: 'auto',
        }}
        resizeGrid={[10, 10]}
        enableResizing={{
          top: true,
          right: true,
          bottom: true,
          left: true,
          topRight: true,
          bottomRight: true,
          bottomLeft: true,
          topLeft: true,
        }}
      >
        <div
          className={`modal-dialog modal-${size}`}
          role="document"
          style={{
            maxWidth: 'none',
            width: '100%',
            height: '100%',
            margin: 0,
            pointerEvents: 'auto',
          }}
        >
          <div className="modal-content" style={{ height: '100%' }}>
            <div className={`modal-header modal-header-${id}`}>
              <h5 className="modal-title" id={`modalLabel-${id}`}>
                {title}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
                data-modal-id={id}
              />
            </div>
            <div className="modal-body" id={`modalBody-${id}`}>
              {children}
            </div>
            <div className="modal-footer" id={`modalFooter-${id}`}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                data-modal-id={id}
              >
                {closeButtonText}
              </button>
              {showSaveButton && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                  data-modal-id={id}
                >
                  {saveButtonText}
                </button>
              )}
            </div>
          </div>
        </div>
      </Rnd>
      <div 
        className="modal-backdrop fade show" 
        style={{ pointerEvents: 'none', backgroundColor: 'transparent' }}
        id={`modalBackdrop-${id}`}
      />
    </div>
  );
};

export default ModalComponent;