import { useState, useEffect, useRef } from 'react'
import './Home.css'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { AppDispatch } from '../../../Store/Store'
import { RootState } from '../../../Types/Action'
import { getMenuData,getDocmentMenuData } from '../../../Actions/MenuAction'
import * as XLSX from "xlsx";

const Home = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNavIndex, setHoveredNavIndex] = useState<number | null>(null);
  const [panelPosition, setPanelPosition] = useState<{top: number, height: number} | null>(null);
  const navRefs = useRef<(HTMLLIElement | null)[]>([]);
  let hidePanelTimer: ReturnType<typeof setTimeout> | null = null;
  const {loading, menuData, error} = useSelector((state:RootState) => state.menu)
  const { ducumentMenuData} = useSelector((state:RootState) => state.documentMenu)
  // const [panelData, setPanelData] = useState<[] | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  
  useEffect(() => {
    dispatch(getMenuData()as any);
  }, [dispatch]);

  useEffect(() => 
  {
    setIsLoading(loading);
  }, [loading]);

  useEffect(() => 
  {
    if (menuData) 
    {
      console.log('Menu data loaded:', menuData);
      console.log(isLoading)
    }
  }, [menuData]);

  useEffect(() => 
  {
    if (error) 
    {
      console.error('Menu error:', error);
    }
  }, [error]);
  
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => 
    {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const collapshandler = () => 
  {
    setIsCollapsed(!isCollapsed);
  }

  const toggleMobileMenu = () => 
  {
    setMobileMenuOpen((open) => !open);
  }
  const closeMobileMenu = () => 
  {
    setMobileMenuOpen(false);
  }

  const isActiveLink = (path: string) => 
  {
    return location.pathname === path;
  }

  // Handle hover to show floating panel
  const handleNavMouseEnter = (index: number,tag: string) => 
  {
    if(index != null && tag != null)
    {
      dispatch(getDocmentMenuData({tag:tag}) as any);
    }

    if (hidePanelTimer) 
    {
      clearTimeout(hidePanelTimer);
      hidePanelTimer = null;
    }

    setHoveredNavIndex(index);

    const ref = navRefs.current[index];

    if (ref) 
    {
      const rect = ref.getBoundingClientRect();
      setPanelPosition({ top: rect.top, height: rect.height });
    }

    
  };
  const handleNavMouseLeave = () => 
  {
    // Delay hiding to allow mouse to move to panel
    hidePanelTimer = setTimeout(() => 
    {
      setHoveredNavIndex(null);
      setPanelPosition(null);
    }, 120);
  };

  // Keep panel open if mouse is over panel
  const [panelHovered, setPanelHovered] = useState(false);
  const handlePanelMouseEnter = () => 
  {
    if (hidePanelTimer) {
      clearTimeout(hidePanelTimer);
      hidePanelTimer = null;
    }
    setPanelHovered(true);
  };
  const handlePanelMouseLeave = () => 
  {
    setPanelHovered(false);
    hidePanelTimer = setTimeout(() => 
    {
      setHoveredNavIndex(null);
      setPanelPosition(null);
    }, 120);
  };

  useEffect(() => 
  {
    return () => 
    {
      if (hidePanelTimer) clearTimeout(hidePanelTimer);
    };
  }, []);

  return (
    <div className="wrapper">
      {/* Enhanced Sidebar */}
      <nav id="sidebar" className={`${isCollapsed ? 'collapsed' : ''} enhanced-sidebar`}>
        <div className="logo-container">
          <div className="logo">
            <h1>
              <Link to="/Dashboard" className="logo-link">
                <i className="fas fa-warehouse"></i>
                <span className="logo-text">Warehouse</span>
              </Link>
            </h1>
          </div>
        </div>

        <ul className="nav-links enhanced-nav">
          {Array.isArray(menuData) && menuData?.map((item, index) => (
            <li
              className="nav-item"
              key={item.path}
              ref={el => { navRefs.current[index] = el; }}
              onMouseEnter={() => handleNavMouseEnter(index,item.menuTag)}
              onMouseLeave={handleNavMouseLeave}
              id={`${item.menuTag}`}
            >
              <Link 
                to={item.path} 
                className={`nav-link enhanced-nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <i className={`${item.icon} me-3`}></i>
                <span className="nav-text">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="time-display">
            <i className="fas fa-clock"></i>
            <span className="time-text">
              {currentTime.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
              })}
            </span>
          </div>
        </div>
      </nav>

      {/* Floating Panel on Sidebar Link Hover */}
      {(hoveredNavIndex !== null || panelHovered) && panelPosition && (
      <div className="sidebar-float-panel"
          style={{top: panelPosition.top + window.scrollY,left: isCollapsed ? 90 : 300,minHeight: panelPosition.height,}}
        onMouseEnter={handlePanelMouseEnter} onMouseLeave={handlePanelMouseLeave} >
        {/* Demo content, you can customize per link if needed */}
        <div className="float-panel-header">
          <span className="float-panel-title">{Array.isArray(menuData) && menuData[hoveredNavIndex ?? 0]?.label || 'Menu'}</span>
          <input className="float-panel-search" placeholder={`Search ${Array.isArray(menuData) && menuData[hoveredNavIndex ?? 0]?.label || 'Menu'}`} />
        </div>
        <div className="float-panel-section">
          <div className="float-panel-group-title">Maintenance</div>
          {
            Array.isArray(ducumentMenuData) && ducumentMenuData?.map((item,index)=>(
              <div className="float-panel-links">
                <Link to={`/Dashboard/${item.controller}`} key={index} className="float-panel-link" id={item.controller}>{item.caption}</Link>
          </div>
            ))
          }
        </div>                                                                                                                                                                                                                               
        {/* <div className="float-panel-section">
          <div className="float-panel-group-title">Transactions</div>
          <div className="float-panel-links">
            <a href="#" className="float-panel-link">Action 1</a>
            <a href="#" className="float-panel-link">Action 2</a>
          </div>
        </div> */}
      </div>
    )}
   

      {/* Enhanced Main Content */}
      <div className="main-content enhanced-main">
        {/* Enhanced Top Bar */}
        <div className="top-bar enhanced-topbar">
          <div className="top-left">
            {/* Hamburger for mobile */}
            <button 
              className="toggle-btn enhanced-toggle mobile-hamburger" 
              onClick={toggleMobileMenu}
              aria-label="Open Navigation"
            >
              <i className="fas fa-bars"></i>
            </button>
            <button 
              className="toggle-btn enhanced-toggle desktop-toggle" 
              onClick={collapshandler}
              aria-label="Toggle Sidebar"
            >
              <i className="fas fa-bars"></i>
            </button>
            <div className="breadcrumb">
              <span className="breadcrumb-item">Dashboard</span>
              <i className="fas fa-chevron-right breadcrumb-separator"></i>
              <span className="breadcrumb-item active">
                {Array.isArray(menuData) && menuData?.find(item => isActiveLink(item.path))?.label || 'Home'}
              </span>
            </div>
          </div>
          
          <div className="top-right">
            <div className="top-menu enhanced-topmenu">
              <Link to="" className="enhanced-topmenu-link">
                <i className="fas fa-info-circle"></i>
                <button onClick={()=>{
                  const worksheet = XLSX.utils.json_to_sheet(ducumentMenuData);
                  const workbook = XLSX.utils.book_new();
                  XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
                  XLSX.writeFile(workbook, "Employees.xlsx");
           
                }}>About</button>
              </Link>
              <Link to="/project" className="enhanced-topmenu-link">
                <i className="fas fa-project-diagram"></i>
                <span>Projects</span>
              </Link>
              <Link to="/contact" className="enhanced-topmenu-link">
                <i className="fas fa-envelope"></i>
                <span>Contact</span>
              </Link>
            </div>
            
            <div className="user-menu">
              <div className="user-avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="user-info">
                <span className="user-name">Admin User</span>
                <span className="user-role">Administrator</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navbar Overlay */}
        {mobileMenuOpen && (
          <div className="mobile-navbar-overlay" onClick={closeMobileMenu}>
            <div className="mobile-navbar-menu" onClick={e => e.stopPropagation()}>
              <button className="close-mobile-navbar" onClick={closeMobileMenu} aria-label="Close Navigation">
                <i className="fas fa-times"></i>
              </button>
              <ul className="mobile-navbar-links">
                {(menuData as any[])?.map((item) => (
                  <li key={item.path}>
                    <Link 
                      to={item.path} 
                      className={`mobile-navbar-link ${isActiveLink(item.path) ? 'active' : ''}`}
                      onClick={closeMobileMenu}
                    >
                      <i className={item.icon} style={{color:'white'}}></i>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="content-area enhanced-content"  style={{
          justifyContent: 'center',
          minHeight: '100vh',
          width: '100%',
          padding: '20px', // optional
          boxSizing: 'border-box', // important if you're adding padding
        }}>
          {/* {isLoading && <div className="loading-overlay"></div>} */}
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Home