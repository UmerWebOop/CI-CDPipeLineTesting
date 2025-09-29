import React, { useState } from 'react';
import ModalComponent from '../ModalComponent';

const ModalExample: React.FC = () => {
  const [modals, setModals] = useState<{ [key: string]: boolean }>({
    modal1: false,
    modal2: false,
    modal3: false,
  });

  const openModal = (modalId: string) => {
    setModals(prev => ({ ...prev, [modalId]: true }));
  };

  const closeModal = (modalId: string) => {
    setModals(prev => ({ ...prev, [modalId]: false }));
  };

  const handleSave = (modalId: string) => {
    console.log(`Saving data for modal: ${modalId}`);
    // Add your save logic here
    closeModal(modalId);
  };

  return (
    <div className="container mt-4">
      <h2>Dynamic Modal Examples</h2>
      
      <div className="row">
        <div className="col-md-4">
          <button 
            className="btn btn-primary mb-2"
            onClick={() => openModal('modal1')}
          >
            Open User Modal
          </button>
        </div>
        <div className="col-md-4">
          <button 
            className="btn btn-success mb-2"
            onClick={() => openModal('modal2')}
          >
            Open Settings Modal
          </button>
        </div>
        <div className="col-md-4">
          <button 
            className="btn btn-warning mb-2"
            onClick={() => openModal('modal3')}
          >
            Open Info Modal
          </button>
        </div>
      </div>

      {/* User Modal */}
      <ModalComponent
        id="modal1"
        isOpen={modals.modal1}
        onClose={() => closeModal('modal1')}
        title="User Information"
        size="md"
        onSave={() => handleSave('modal1')}
        saveButtonText="Save User"
        closeButtonText="Cancel"
      >
        <div className="p-3">
          <h6>User Details</h6>
          <div className="mb-3">
            <label className="form-label">Name:</label>
            <input type="text" className="form-control" placeholder="Enter name" />
          </div>
          <div className="mb-3">
            <label className="form-label">Email:</label>
            <input type="email" className="form-control" placeholder="Enter email" />
          </div>
          <div className="mb-3">
            <label className="form-label">Role:</label>
            <select className="form-select">
              <option>Admin</option>
              <option>User</option>
              <option>Guest</option>
            </select>
          </div>
        </div>
      </ModalComponent>

      {/* Settings Modal */}
      <ModalComponent
        id="modal2"
        isOpen={modals.modal2}
        onClose={() => closeModal('modal2')}
        title="Application Settings"
        size="lg"
        onSave={() => handleSave('modal2')}
        saveButtonText="Apply Settings"
        closeButtonText="Discard"
      >
        <div className="p-3">
          <h6>General Settings</h6>
          <div className="mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="notifications" />
              <label className="form-check-label" htmlFor="notifications">
                Enable Notifications
              </label>
            </div>
          </div>
          <div className="mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="darkMode" />
              <label className="form-check-label" htmlFor="darkMode">
                Dark Mode
              </label>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Language:</label>
            <select className="form-select">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
          <h6>Advanced Settings</h6>
          <div className="mb-3">
            <label className="form-label">Auto-save interval (minutes):</label>
            <input type="number" className="form-control" defaultValue="5" />
          </div>
        </div>
      </ModalComponent>

      {/* Info Modal */}
      <ModalComponent
        id="modal3"
        isOpen={modals.modal3}
        onClose={() => closeModal('modal3')}
        title="Information"
        size="sm"
        showSaveButton={false}
        closeButtonText="Got it"
      >
        <div className="p-3">
          <div className="alert alert-info">
            <h6>Welcome to the Dynamic Modal System!</h6>
            <p className="mb-0">
              This modal demonstrates the dynamic modal component that supports multiple instances.
              Each modal has a unique ID and operates independently.
            </p>
          </div>
          <ul className="list-unstyled">
            <li>✅ Draggable modals</li>
            <li>✅ Resizable modals</li>
            <li>✅ Multiple instances</li>
            <li>✅ Unique IDs</li>
            <li>✅ Customizable buttons</li>
          </ul>
        </div>
      </ModalComponent>

      {/* Instructions */}
      <div className="mt-4">
        <div className="alert alert-secondary">
          <h6>How to use:</h6>
          <ul className="mb-0">
            <li>Click any button above to open a modal</li>
            <li>You can open multiple modals simultaneously</li>
            <li>Each modal can be dragged and resized independently</li>
            <li>Press ESC to close the active modal</li>
            <li>Each modal has unique IDs and operates independently</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ModalExample; 