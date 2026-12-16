import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ImageCacheService, preloadBatch } from './core/services/imageCacheService';
import { store } from './core/store/store';
import { DesktopSiteViewport } from './core/widgets/DesktopSiteViewport';
import { NoRouteScreen } from './core/widgets/NoRouteScreen';
import { PortfolioPlaceHolder } from './core/widgets/PortfolioPlaceHolder';
import {
  AboutScreen,
  ContactScreen,
  WorkScreen,
} from './views/PlaceholderScreens';
import { HomeScreen } from './views/home/HomeScreen';

const BackgroundAssetWarmer: React.FC = () => {
  useEffect(() => {
    // Non-blocking background asset warming after first paint
    const warm = () => {
      void preloadBatch(ImageCacheService.criticalAssets);
      void preloadBatch(ImageCacheService.criticalNetworkAssets);
      void preloadBatch(ImageCacheService.secondaryAssets);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm);
      return () => window.cancelIdleCallback(id);
    }

    const timer = globalThis.setTimeout(warm, 50);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return null;
};

export function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <BackgroundAssetWarmer />
        <DesktopSiteViewport>
          <Routes>
            <Route path="/" element={<PortfolioPlaceHolder />} />
            <Route
              path="/home"
              element={
                <PortfolioPlaceHolder>
                  <HomeScreen />
                </PortfolioPlaceHolder>
              }
            />
            <Route
              path="/about"
              element={
                <PortfolioPlaceHolder>
                  <AboutScreen />
                </PortfolioPlaceHolder>
              }
            />
            <Route
              path="/work"
              element={
                <PortfolioPlaceHolder>
                  <WorkScreen />
                </PortfolioPlaceHolder>
              }
            />
            <Route
              path="/contact"
              element={
                <PortfolioPlaceHolder>
                  <ContactScreen />
                </PortfolioPlaceHolder>
              }
            />
            <Route path="*" element={<NoRouteScreen />} />
          </Routes>
        </DesktopSiteViewport>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
