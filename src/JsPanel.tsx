import React, { useEffect, useRef, useImperativeHandle, forwardRef, ForwardedRef } from 'react';
import { jsPanel } from 'jspanel4/es6module/jspanel';
import 'jspanel4/es6module/extensions/modal/jspanel.modal';
import 'jspanel4/es6module/extensions/contextmenu/jspanel.contextmenu';
import 'jspanel4/es6module/extensions/datepicker/jspanel.datepicker';
import 'jspanel4/es6module/extensions/dialog/jspanel.dialog';
import 'jspanel4/es6module/extensions/dock/jspanel.dock';
import 'jspanel4/es6module/extensions/hint/jspanel.hint';
import 'jspanel4/es6module/extensions/layout/jspanel.layout';
import 'jspanel4/es6module/extensions/tooltip/jspanel.tooltip';
import ReactDOM from 'react-dom';

interface JsPanelProps {
  title: string;
  content: React.ReactNode;
  position?: string;
  size?: { width: string | number | (() => number); height: string | number | (() => number) };
  theme?: string;
  modal?: boolean;
  type?: 'standard' | 'modal' | 'contextmenu' | 'datepicker' | 'dialog' | 'dock' | 'hint' | 'layout' | 'tooltip';
  footerToolbar?: string;
  onBeforeClose?: (panel: { close: () => void }) => boolean;
  headerControls?: {
    minimize?: 'show' | 'hide' | 'disable';
    maximize?: 'show' | 'hide' | 'disable';
    close?: 'show' | 'hide' | 'disable';
    smallify?: 'show' | 'hide' | 'disable';
  };
  dragEnabled?: boolean;
  resizeEnabled?: boolean;
}

export interface JsPanelRef {
  close: () => void;
  minimize: () => void;
  maximize: () => void;
  normalize: () => void;
  resize: (width: string | number, height: string | number) => void;
  reposition: (position: string) => void;
  setTheme: (theme: string) => void;
  setHeaderTitle: (title: string) => void;
}

const JsPanel = forwardRef<JsPanelRef, JsPanelProps>(
  (
    {
      title,
      content,
      position = 'center-top 0 100',
      size = { width: 500, height: 300 },
      theme = 'primary',
      // modal = false,
      type = 'standard',
      footerToolbar = '<span class="flex flex-grow">Footer toolbar</span>',
      onBeforeClose,
      headerControls = { minimize: 'show', maximize: 'show', close: 'show', smallify: 'show' },
      dragEnabled = true,
      resizeEnabled = true,
    },
    ref: ForwardedRef<JsPanelRef>
  ) => {
    const panelRef = useRef<{
      close: () => void;
      minimize: () => void;
      maximize: () => void;
      normalize: () => void;
      resize: (width: string | number, height: string | number) => void;
      reposition: (position: string) => void;
      setTheme: (theme: string) => void;
      setHeaderTitle: (title: string) => void;
    } | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [container, setContainer] = React.useState<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      close: () => panelRef.current?.close(),
      minimize: () => panelRef.current?.minimize(),
      maximize: () => panelRef.current?.maximize(),
      normalize: () => panelRef.current?.normalize(),
      resize: (width, height) => panelRef.current?.resize(width, height),
      reposition: (position) => panelRef.current?.reposition(position),
      setTheme: (theme) => panelRef.current?.setTheme(theme),
      setHeaderTitle: (title) => panelRef.current?.setHeaderTitle(title),
    }));

    useEffect(() => {
      // Create a new container div for each panel instance
      const div = document.createElement('div');
      setContainer(div);
      containerRef.current = div;

      const panelOptions = {
        id: `panel-${Math.random().toString(36).substring(2)}`,
        theme,
        headerTitle: title,
        position,
        panelSize: size,
        content: div,
        footerToolbar,
        onbeforeclose: onBeforeClose,
        headerControls,
        dragit: {
          disable: !dragEnabled,
        },
        resizeit: {
          disable: !resizeEnabled,
        },
      };

      switch (type) {
        case 'modal':
          panelRef.current = jsPanel.modal.create(panelOptions);
          break;
        case 'contextmenu':
          panelRef.current = jsPanel.contextmenu.create(panelOptions);
          break;
        case 'datepicker':
          panelRef.current = jsPanel.datepicker.create(panelOptions);
          break;
        case 'dialog':
          panelRef.current = jsPanel.dialog.create(panelOptions);
          break;
        case 'dock':
          panelRef.current = jsPanel.dock.create(panelOptions);
          break;
        case 'hint':
          panelRef.current = jsPanel.hint.create(panelOptions);
          break;
        case 'layout':
          panelRef.current = jsPanel.layout.create(panelOptions);
          break;
        case 'tooltip':
          panelRef.current = jsPanel.tooltip.create(panelOptions);
          break;
        default:
          panelRef.current = jsPanel.create(panelOptions);
          break;
      }

      return () => {
        if (panelRef.current) {
          panelRef.current.close();
        }
        // Clean up the container div
        if (div && div.parentNode) {
          div.parentNode.removeChild(div);
        }
      };
    }, [
      title,
      position,
      size,
      theme,
      type,
      content,
      footerToolbar,
      onBeforeClose,
      headerControls,
      dragEnabled,
      resizeEnabled,
    ]);

    // Render the portal only if the container is available
    return container ? ReactDOM.createPortal(content, container) : null;
  }
);

export default JsPanel;