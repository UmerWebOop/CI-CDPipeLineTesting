declare module 'jspanel4/es6module/jspanel' {
  interface Panel {
    id: string;
    content: HTMLElement;
    footer: HTMLElement;
    close: () => void;
    minimize: () => void;
    maximize: () => void;
    normalize: () => void;
    resize: (width: string | number, height: string | number) => void;
    reposition: (position: string) => void;
    setTheme: (theme: string) => void;
    setHeaderTitle: (title: string) => void;
    style: { padding: string };
  }

  interface PanelOptions {
    id?: string;
    theme?: string;
    headerTitle?: string;
    headerLogo?: string;
    headerToolbar?: string;
    footerToolbar?: string;
    position?: string;
    contentSize?: { width: string | number; height: string | number };
    panelSize?: {
      width: string | number | (() => number);
      height: string | number | (() => number);
    };
    animateIn?: string;
    contentAjax?: {
      url: string;
      done: (xhr: XMLHttpRequest, panel: Panel) => void;
    };
    onwindowresize?: boolean;
    onbeforeclose?: (panel: Panel) => boolean;
    content?: HTMLElement;
    callback?: (panel: Panel) => void;
    headerControls?: {
      minimize?: 'show' | 'hide' | 'disable';
      maximize?: 'show' | 'hide' | 'disable';
      close?: 'show' | 'hide' | 'disable';
      smallify?: 'show' | 'hide' | 'disable';
    };
    dragit?: {
      disable?: boolean;
    };
    resizeit?: {
      disable?: boolean;
    };
  }

  interface Modal {
    create: (options: PanelOptions) => Panel;
  }

  interface ContextMenu {
    create: (options: PanelOptions) => Panel;
  }

  interface DatePicker {
    create: (options: PanelOptions) => Panel;
  }

  interface Dialog {
    create: (options: PanelOptions) => Panel;
  }

  interface Dock {
    create: (options: PanelOptions) => Panel;
  }

  interface Hint {
    create: (options: PanelOptions) => Panel;
  }

  interface Layout {
    create: (options: PanelOptions) => Panel;
  }

  interface Tooltip {
    create: (options: PanelOptions) => Panel;
  }

  export const jsPanel: {
    create: (options: PanelOptions) => Panel;
    modal: Modal;
    contextmenu: ContextMenu;
    datepicker: DatePicker;
    dialog: Dialog;
    dock: Dock;
    hint: Hint;
    layout: Layout;
    tooltip: Tooltip;
    getPanels: () => Panel[];
    closeAll: () => void;
    getPanel: (id: string) => Panel | undefined;
  };
}

declare module 'jspanel4/es6module/extensions/modal/jspanel.modal';
declare module 'jspanel4/es6module/extensions/contextmenu/jspanel.contextmenu';
declare module 'jspanel4/es6module/extensions/datepicker/jspanel.datepicker';
declare module 'jspanel4/es6module/extensions/dialog/jspanel.dialog';
declare module 'jspanel4/es6module/extensions/dock/jspanel.dock';
declare module 'jspanel4/es6module/extensions/hint/jspanel.hint';
declare module 'jspanel4/es6module/extensions/layout/jspanel.layout';
declare module 'jspanel4/es6module/extensions/tooltip/jspanel.tooltip';