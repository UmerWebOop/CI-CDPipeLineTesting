import { useRef, useState } from 'react';
import DataTable, { Column } from '../AgGrid/DataTable';
import SearchComponent from '../SearchComponent/SearchComponent';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Aboutjs } from './Aboutjs';
import './Inventory.css';
// import JsPanel, { JsPanelRef } from '../../../JsPanel';
import ModalComponent from '../../../ModalComponent';

// Remove PanelInstance and panels state, JsPanel usage

const Inventory = () => {
  const aboutDivRef = useRef<HTMLDivElement>(null);
  // const [panels, setPanels] = useState<PanelInstance[]>([]);
  // const [panelType, setPanelType] = useState<
  //   'standard' | 'modal' | 'contextmenu' | 'datepicker' | 'dialog' | 'dock' | 'hint' | 'layout' | 'tooltip'
  // >('standard');

  const { activeTab, fields, setActiveTab, checked, checkhandle } = Aboutjs();

  // Separate modal states for each type
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // Open specific modal
  const openModal = (mode: 'New' | 'Edit' | 'View') => {
    switch (mode) {
      case 'New':
        setIsNewModalOpen(true);
        break;
      case 'Edit':
        setIsEditModalOpen(true);
        break;
      case 'View':
        setIsViewModalOpen(true);
        break;
    }
  };

  // Close specific modal
  const closeModal = (mode: 'New' | 'Edit' | 'View') => {
    switch (mode) {
      case 'New':
        setIsNewModalOpen(false);
        break;
      case 'Edit':
        setIsEditModalOpen(false);
        break;
      case 'View':
        setIsViewModalOpen(false);
        break;
    }
  };

  // useEffect(() => {
  //   console.log(aboutDivRef.current);
  // }, []);

  interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    status: 'active' | 'inactive' | 'pending';
    lastLogin: string;
    department: string;
    salary: number;
    joinDate: string;
  }
  
  // Sample data
  const sampleData: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'Software Engineer',
      status: 'active',
      lastLogin: '2024-01-15 10:30:00',
      department: 'Engineering',
      salary: 85000,
      joinDate: '2022-03-15'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'Product Manager',
      status: 'active',
      lastLogin: '2024-01-14 14:20:00',
      department: 'Product',
      salary: 95000,
      joinDate: '2021-08-20'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      role: 'UX Designer',
      status: 'inactive',
      lastLogin: '2024-01-10 09:15:00',
      department: 'Design',
      salary: 75000,
      joinDate: '2023-01-10'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      role: 'Data Scientist',
      status: 'active',
      lastLogin: '2024-01-15 16:45:00',
      department: 'Analytics',
      salary: 90000,
      joinDate: '2022-11-05'
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@example.com',
      role: 'DevOps Engineer',
      status: 'pending',
      lastLogin: '2024-01-12 11:30:00',
      department: 'Engineering',
      salary: 88000,
      joinDate: '2023-06-15'
    },
    {
      id: 6,
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      role: 'Marketing Specialist',
      status: 'active',
      lastLogin: '2024-01-15 13:20:00',
      department: 'Marketing',
      salary: 65000,
      joinDate: '2023-03-01'
    },
    {
      id: 7,
      name: 'Robert Taylor',
      email: 'robert.taylor@example.com',
      role: 'QA Engineer',
      status: 'active',
      lastLogin: '2024-01-14 15:10:00',
      department: 'Engineering',
      salary: 72000,
      joinDate: '2022-09-12'
    },
    {
      id: 8,
      name: 'Lisa Anderson',
      email: 'lisa.anderson@example.com',
      role: 'HR Manager',
      status: 'active',
      lastLogin: '2024-01-15 08:45:00',
      department: 'Human Resources',
      salary: 78000,
      joinDate: '2021-12-01'
    },
    {
      id: 9,
      name: 'James Wilson',
      email: 'james.wilson@example.com',
      role: 'Sales Representative',
      status: 'inactive',
      lastLogin: '2024-01-08 12:00:00',
      department: 'Sales',
      salary: 60000,
      joinDate: '2023-02-20'
    },
    {
      id: 10,
      name: 'Amanda Garcia',
      email: 'amanda.garcia@example.com',
      role: 'Content Writer',
      status: 'active',
      lastLogin: '2024-01-15 14:30:00',
      department: 'Marketing',
      salary: 55000,
      joinDate: '2023-04-10'
    }
  ];
  
  // Column definitions
  const columns: Column<User>[] = [
    {
      key: 'id',
      header: 'ID',
      width: '60px',
      sortable: true,
      searchable: true,
    },
    {
      key: 'name',
      header: 'Name',
      width: '200px',
      sortable: true,
      searchable: true,
    },
    {
      key: 'email',
      header: 'Email',
      width: '250px',
      sortable: true,
      searchable: true,
    },
    {
      key: 'role',
      header: 'Role',
      width: '180px',
      sortable: true,
      searchable: true,
    },
    {
      key: 'status',
      header: 'Status',
      width: '120px',
      sortable: true,
      searchable: true,
      render: (value: string) => (
        <span className={`status-badge status-${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      width: '150px',
      sortable: true,
      searchable: true,
    },
    {
      key: 'salary',
      header: 'Salary',
      width: '120px',
      sortable: true,
      searchable: false,
      render: (value: number) => (
        <span>${value.toLocaleString()}</span>
      ),
    },
    {
      key: 'lastLogin',
      header: 'Last Login',
      width: '180px',
      sortable: true,
      searchable: false,
      render: (value: string) => (
        <span>{new Date(value).toLocaleString()}</span>
      ),
    },
    {
      key: 'joinDate',
      header: 'Join Date',
      width: '120px',
      sortable: true,
      searchable: false,
      render: (value: string) => (
        <span>{new Date(value).toLocaleDateString()}</span>
      ),
    },
  ];
  



  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  // const [loading, setLoading] = useState(false);

  const handleRowSelect = (selectedRows: User[]) => {
    
    setSelectedUsers(selectedRows);
    console.log('Selected users:', selectedRows, selectedUsers);
  };

  const handleRowClick = (user: User) => {
    console.log('Clicked user:', user);
    alert(`Clicked on ${user.name} (${user.email})`);
  };


  // setLoading(false);

  // const handleSimulateLoading = () => {
  //   setLoading(true);
  //   setTimeout(() => setLoading(false), 2000);
  // };                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               









  const formContent = (mode: 'New' | 'Edit' | 'View', panelId: string) => (
    <div id={`form_doc_${panelId}`} ref={aboutDivRef} className="d-block">
      {/* Enhanced Navigation Tabs */}
      <ul className="nav nav-tabs nav-fill mb-4" style={{borderBottom: '2px solid #e9ecef', borderRadius: '10px 10px 0 0',overflow: 'hidden'}}>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'UserInfo' ? 'active' : ''}`}
            onClick={() => setActiveTab('UserInfo')}
            style={{
              border: 'none',
              borderRadius: '0',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              padding: '1rem 1.5rem',
              color: activeTab === 'UserInfo' ? '#667eea' : '#6c757d',
              background: activeTab === 'UserInfo' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
            }}
          >
            <i className="fas fa-user me-2"></i>
            User Info
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'Roles' ? 'active' : ''}`}
            onClick={() => setActiveTab('Roles')}
            style={{
              border: 'none',
              borderRadius: '0',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              padding: '1rem 1.5rem',
              color: activeTab === 'Roles' ? '#667eea' : '#6c757d',
              background: activeTab === 'Roles' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
            }}
          >
            <i className="fas fa-shield-alt me-2"></i>
            Roles
          </button>
        </li>
      </ul>

      <div className="tab-content">
        <form>
          {activeTab === 'UserInfo' && (
            <div className="tab-pane fade show active">
              <div className="row g-4">
                <div className="col-lg-8">
                  <div className="card border-0 shadow-sm" style={{
                    borderRadius: '15px',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'
                  }}>
                    <div className="card-body p-4">
                      <h6 className="fw-bold mb-4 text-primary" style={{ fontSize: '1.2rem' }}>
                        <i className="fas fa-user-circle me-2"></i>
                        User Details
                      </h6>
                      
                      <div className="row g-3">
                        <div className="col-md-6">
                          <div className="form-floating">
                            <input 
                              className="form-control" 
                              id={`username_${panelId}`} 
                              type="text" 
                              placeholder="Username"
                              style={{
                                borderRadius: '10px',
                                border: '2px solid #e9ecef',
                                transition: 'all 0.3s ease'
                              }}
                            />
                            <label htmlFor={`username_${panelId}`} className="text-muted">
                              <i className="fas fa-user me-2"></i>
                              Username *
                            </label>
                          </div>
                      </div>
                        <div className="col-md-6">
                          <div className="form-floating">
                            <select 
                              className="form-select" 
                              id={`role_${panelId}`}
                              style={{
                                borderRadius: '10px',
                                border: '2px solid #e9ecef',
                                transition: 'all 0.3s ease'
                              }}
                            >
                              <option>Select Role</option>
                              <option>Admin</option>
                              <option>User</option>
                              <option>Manager</option>
                        </select>
                            <label htmlFor={`role_${panelId}`} className="text-muted">
                              <i className="fas fa-shield-alt me-2"></i>
                              Role
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="form-floating mt-3">
                      <input
                        className="form-control"
                        id={`email_${panelId}`}
                        placeholder="email@address.com"
                        type="email"
                          style={{
                            borderRadius: '10px',
                            border: '2px solid #e9ecef',
                            transition: 'all 0.3s ease'
                          }}
                        />
                        <label htmlFor={`email_${panelId}`} className="text-muted">
                          <i className="fas fa-envelope me-2"></i>
                          Email Address *
                        </label>
                      </div>

                      <div className="row g-3 mt-3">
                        <div className="col-md-6">
                          <div className="form-floating">
                            <input 
                              className="form-control" 
                              id={`first-name_${panelId}`} 
                              type="text" 
                              value="John"
                              style={{
                                borderRadius: '10px',
                                border: '2px solid #e9ecef',
                                transition: 'all 0.3s ease'
                              }}
                            />
                            <label htmlFor={`first-name_${panelId}`} className="text-muted">
                              <i className="fas fa-id-card me-2"></i>
                              First Name
                            </label>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-floating">
                            <input 
                              className="form-control" 
                              id={`last-name_${panelId}`} 
                              type="text" 
                              value="Doe"
                              style={{
                                borderRadius: '10px',
                                border: '2px solid #e9ecef',
                                transition: 'all 0.3s ease'
                              }}
                            />
                            <label htmlFor={`last-name_${panelId}`} className="text-muted">
                              <i className="fas fa-id-card me-2"></i>
                              Last Name
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="form-floating mt-3">
                        <select 
                          className="form-select" 
                          id={`project-assignment_${panelId}`}
                          style={{
                            borderRadius: '10px',
                            border: '2px solid #e9ecef',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <option>Select Project</option>
                          <option>Project Alpha</option>
                          <option>Project Beta</option>
                          <option>Project Gamma</option>
                      </select>
                        <label htmlFor={`project-assignment_${panelId}`} className="text-muted">
                          <i className="fas fa-project-diagram me-2"></i>
                          Project Assignment
                        </label>
                    </div>

                      <div className="form-check mt-4">
                      <input
                        className="form-check-input"
                        id={`send-email-confirmation_${panelId}`}
                        type="checkbox"
                          style={{ transform: 'scale(1.2)' }}
                      />
                        <label className="form-check-label text-muted" htmlFor={`send-email-confirmation_${panelId}`}>
                          <i className="fas fa-envelope-open me-2"></i>
                          Send email confirmation
                        </label>
                    </div>

                      <div className="d-flex gap-2 mt-4">
                      <button
                          className="btn btn-primary"
                        type="submit"
                          style={{
                            borderRadius: '25px',
                            padding: '0.75rem 2rem',
                            fontWeight: '500',
                            background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                            border: 'none',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                        >
                          <i className="fas fa-plus me-2"></i>
                        Add User
                      </button>
                      <button
                          className="btn btn-outline-secondary"
                        type="button"
                          onClick={() => closeModal(mode)}
                          style={{
                            borderRadius: '25px',
                            padding: '0.75rem 2rem',
                            fontWeight: '500',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                          }}
                        >
                          <i className="fas fa-times me-2"></i>
                        Cancel
                      </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="col-lg-4">
                  <div className="card border-0 shadow-sm" style={{
                    borderRadius: '15px',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'
                  }}>
                    <div className="card-body p-4 text-center">
                      <h6 className="fw-bold mb-4 text-primary">
                        <i className="fas fa-camera me-2"></i>
                        Profile Picture
                      </h6>
                      <div className="profile-picture mb-3">
                        <img
                          alt="Profile picture"
                          height="120"
                          width="120"
                          src="https://placehold.co/120x120/667eea/ffffff?text=👤"
                          style={{
                            borderRadius: '50%',
                            border: '4px solid #667eea',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                          }}
                        />
                      </div>
                      <button className="btn btn-outline-primary" style={{
                        borderRadius: '25px',
                        padding: '0.5rem 1.5rem',
                        fontWeight: '500',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                      >
                        <i className="fas fa-upload me-2"></i>
                        Select Image
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'Roles' && (
            <div className="tab-pane fade show active">
              <div className="card border-0 shadow-sm" style={{
                borderRadius: '15px',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'
              }}>
                <div className="card-body p-4">
                  <h6 className="fw-bold mb-4 text-primary">
                    <i className="fas fa-shield-alt me-2"></i>
                    User Roles & Permissions
                  </h6>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <div className="form-check p-3 border rounded" style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        borderRadius: '10px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                      >
                    <input
                      type="checkbox"
                      checked={checked === 'Develper'}
                      value="Develper"
                          className="form-check-input"
                      onChange={checkhandle}
                          style={{ transform: 'scale(1.2)' }}
                    />
                        <label className="form-check-label fw-bold">
                          <i className="fas fa-code me-2 text-primary"></i>
                          Developer
                  </label>
                </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-check p-3 border rounded" style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        borderRadius: '10px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                      >
                    <input
                      type="checkbox"
                      checked={checked === 'Admin'}
                      value="Admin"
                      onChange={checkhandle}
                          style={{ transform: 'scale(1.2)' }}
                    />
                        <label className="form-check-label fw-bold">
                          <i className="fas fa-user-shield me-2 text-warning"></i>
                          Admin
                  </label>
                </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-check p-3 border rounded" style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        borderRadius: '10px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                      >
                    <input
                      type="checkbox"
                      checked={checked === 'System Administrator'}
                      value="System Administrator"
                      onChange={checkhandle}
                          style={{ transform: 'scale(1.2)' }}
                    />
                        <label className="form-check-label fw-bold">
                          <i className="fas fa-cogs me-2 text-danger"></i>
                          System Administrator
                  </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'center'}}>  
      
      <div style={{width:'85%'}}>
        <SearchComponent fields={fields}  modalhandler={openModal} />
        <DataTable
          data={sampleData}
          columns={columns}
          pageSize={5}
          pageSizeOptions={[3, 5, 10, 25]}
          showSearch={false}
          showPagination={true}
          showRowCount={false}
          showMultiSelect={true}
          showColumnSelector={true}
          loading={false}
          emptyMessage="No users found"
          onRowSelect={handleRowSelect}
          onRowClick={handleRowClick}
          searchPlaceholder="Search users..."
          sortable={true}
          striped={true}
          hoverable={true}
          compact={false}
        />
      </div>
      
    </div>

      {/* Enhanced Modals with Titles */}
      <ModalComponent
        id="new-user-modal"
        isOpen={isNewModalOpen}
        onClose={() => closeModal('New')}
        title="Create New User"
        width={1200}
        height={700}
        onSave={() => {
          // Add your save logic here
          console.log('Saving new user...');
          closeModal('New');
        }}
        saveButtonText="Create User"
        closeButtonText="Cancel"
      >
        {formContent('New', 'new-modal')}
      </ModalComponent>



      <ModalComponent
        id="edit-user-modal"
        isOpen={isEditModalOpen}
        onClose={() => closeModal('Edit')}
        title="Create Edit User"
        width={1200}
        height={700}
        onSave={() => {
          // Add your save logic here
          console.log('Saving edit user...');
          closeModal('Edit');
        }}
        saveButtonText="Edit User"
        closeButtonText="Cancel"
      >
        {formContent('Edit', 'edit-modal')}
      </ModalComponent>

      <ModalComponent
        id="view-user-modal"
        isOpen={isViewModalOpen}
        onClose={() => closeModal('View')}
        title="Create view User"
        width={1200}
        height={700}
        onSave={() => {
          // Add your save logic here
          console.log('Saving edit user...');
          closeModal('View');
        }}
        saveButtonText="View User"
        closeButtonText="Cancel"
      >
        {formContent('View', 'view-modal')}
      </ModalComponent>


      {/* <ModalComponent
        key="new-modal-1"
        instanceId="new-modal-1"
        isOpen={isNewModalOpen}
        onClose={() => closeModal('New')}
        title="View User Details"
        width={1200}
        height={700}
        zIndex={1050}
      >
        {formContent('New', 'new-modal')}
      </ModalComponent>

      <ModalComponent
        key="edit-modal-1"
        instanceId="view-modal-1"
        isOpen={isNewModalOpen}
        onClose={() => closeModal('Edit')}
        title="Edit User Details"
        width={1200}
        height={700}
        zIndex={1050}
      >
        {formContent('Edit', 'edit-modal')}
      </ModalComponent>

      <ModalComponent
        key="view-modal-1"
        instanceId="view-modal-1"
        isOpen={isNewModalOpen}
        onClose={() => closeModal('View')}
        title="View User Details"
        width={1200}
        height={700}
        zIndex={1050}
      >
        {formContent('View', 'view-modal')}
      </ModalComponent> */}
    </>
  );
};

export default Inventory;