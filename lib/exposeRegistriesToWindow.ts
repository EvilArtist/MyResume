import React from 'react';
import * as ReactDOM from 'react-dom';
import '@/data/registerTemplates';
import { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import { templateRegister } from '@/data/templateRegister';

export function exposeRegistriesToWindow() {
  if (typeof window === 'undefined') {
    return;
  }

  window.React = React;
  window.ReactDOM = ReactDOM;
  window.templateRegister = templateRegister;
  window.backgroundPatternRegister = backgroundPatternRegister;
}
