// Fallback declaration to silence transient TS resolution issue for react-dom portal import.
// This should be safe; actual types come from @types/react-dom.
declare module 'react-dom' {
  import * as React from 'react';
  export function createPortal(children: React.ReactNode, container: Element | DocumentFragment): React.ReactPortal;
}
