import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import SEO from "./components/SEO";
import ScrollToTop from "./components/ScrollToTop";
import { config } from "./config";
import { LoadingProvider } from "./context/LoadingProvider";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));

function RouteSEO() {
  const { pathname } = useLocation();
  const { pages } = config.seo;

  if (pathname.startsWith("/myworks")) {
    return (
      <SEO
        title={pages.myworks.title}
        description={pages.myworks.description}
        path={pages.myworks.path}
      />
    );
  }

  if (pathname.startsWith("/play")) {
    return (
      <SEO
        title={pages.play.title}
        description={pages.play.description}
        path={pages.play.path}
        noIndex
      />
    );
  }

  return (
    <SEO
      title={pages.home.title}
      description={pages.home.description}
      path={pages.home.path}
      type="profile"
    />
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSEO />
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <CharacterModel />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
};

export default App;
