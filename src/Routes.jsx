import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import GangaHealthOverview from './pages/marine-ecosystem-health-overview';
import ResearchOperationsDataQualityControl from './pages/research-operations-data-quality-control';
import ModelPerformancePredictionAnalytics from './pages/ai-model-performance-prediction-analytics';
import SpeciesAnalyticsPopulationMonitoring from './pages/species-analytics-population-monitoring';
import Layout from "./components/Layout";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          <Route element={<Layout />}>
            <Route path="/" element={<ResearchOperationsDataQualityControl />} />
            <Route path="/ganga-health-overview" element={<GangaHealthOverview />} />
            <Route path="/research-operations-data-quality-control" element={<ResearchOperationsDataQualityControl />} />
            <Route path="/model-performance-prediction-analytics" element={<ModelPerformancePredictionAnalytics />} />
            <Route path="/species-analytics-population-monitoring" element={<SpeciesAnalyticsPopulationMonitoring />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;