'use client';

import { Component, type ReactNode } from 'react';
import * as Sentry from '@sentry/nextjs';

type OptionalPartProps = {
  children: ReactNode;
};

type OptionalPartState = { failed: boolean };

/**
 * Around a part of the page frame that loads on its own (menu, header buttons): when its file does
 * not load (a bad network, a page older than the last deploy), only that part is missing and the
 * page stays readable. Without it the error climbs to the root and replaces the whole document.
 */
export class OptionalPart extends Component<OptionalPartProps, OptionalPartState> {
  state: OptionalPartState = { failed: false };

  static getDerivedStateFromError(): OptionalPartState {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    Sentry.captureException(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
