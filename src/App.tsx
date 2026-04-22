/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import LandingPage from "@/components/LandingPage";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <>
      <LandingPage />
      <Toaster position="top-center" />
    </>
  );
}
