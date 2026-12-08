/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig } from 'motion/react';
import { DineInMenuLanding } from './components/DineInMenuSite';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DineInMenuLanding />
    </MotionConfig>
  );
}
