import { useState } from 'react';
// import { jsPanel } from 'jspanel4/es6module/jspanel';
import 'jspanel4/es6module/extensions/modal/jspanel.modal';
import 'jspanel4/es6module/jspanel.min.css'; // Make sure the path matches your setup

// Custom type declarations (you could also move this to a separate file like `jspanel4.d.ts`)
// interface jsPanelOptions {
//   headerTitle?: string;
//   content?: string | HTMLElement;
//   position?: string | any;
//   callback?: (panel: any) => void;
//   [key: string]: any;
// }

export const Aboutjs = () => {
  const [show, setShow] = useState(false);
  const [activeTab, setActiveTab] = useState('UserInfo');
  const [checked, setChecked] = useState<string | null>(null);
  // let role: string;

  const modalhandler = () => {
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    console.log('search', show);
  };

  const checkhandle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // role = value;
    setChecked(value);
  };

  const fields = [
    { field: 'name', operator: 'equals', value: 'John Doe' },
    { field: 'email', operator: 'contains', value: 'example.com' },
    { field: 'age', operator: 'greater_than', value: '30' },
  ];

  const toggleVisibility = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      const clonedNode = ref.current.cloneNode(true) as HTMLElement;
      clonedNode.classList.remove('d-none');

      // const options: jsPanelOptions = {
      //   headerTitle: 'React Content',
      //   content: clonedNode,
      //   position: 'center',
      // };

      // jsPanel.create(options);
    }
  };

  return {
    show,
    activeTab,
    setActiveTab,
    modalhandler,
    handleClose,
    fields,
    checked,
    setChecked,
    checkhandle,
    toggleVisibility,
  };
};
