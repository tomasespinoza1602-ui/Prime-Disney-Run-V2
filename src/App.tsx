/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseSelection from './components/CourseSelection';
import PackageDetails from './components/PackageDetails';
import Inclusions from './components/Inclusions';
import Gallery from './components/Gallery';
import Stats from './components/Stats';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <CourseSelection />
        <PackageDetails />
        <Inclusions />
        <Gallery />
        <Stats />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}
