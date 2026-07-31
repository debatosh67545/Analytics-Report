import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  KPIMetric,
  MonthlyPerformance,
  CategoryBreakdown,
  PredictionModelResult,
  RecommendationItem,
  UploadedDataset,
} from '../types';
import {
  INITIAL_KPIS,
  MONTHLY_DATA,
  REGIONAL_SEGMENTS,
  PRODUCT_CATEGORIES,
  PREDICTION_RESULT,
  RECOMMENDATIONS,
  SAMPLE_DATASET,
} from '../data/mockData';

interface DashboardContextType {
  kpis: KPIMetric[];
  monthlyData: MonthlyPerformance[];
  regionalData: CategoryBreakdown[];
  productCategories: CategoryBreakdown[];
  predictionResult: PredictionModelResult;
  recommendations: RecommendationItem[];
  activeDataset: UploadedDataset | null;
  isStreaming: boolean;
  toggleStreaming: () => void;
  updateForecastParams: (horizon: number, marketingDelta: number, pricingDelta: number) => void;
  toggleRecommendation: (id: string) => void;
  applyUploadedDataset: (dataset: UploadedDataset) => void;
  resetToDefaultData: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [kpis, setKpis] = useState<KPIMetric[]>(INITIAL_KPIS);
  const [monthlyData, setMonthlyData] = useState<MonthlyPerformance[]>(MONTHLY_DATA);
  const [regionalData] = useState<CategoryBreakdown[]>(REGIONAL_SEGMENTS);
  const [productCategories] = useState<CategoryBreakdown[]>(PRODUCT_CATEGORIES);
  const [predictionResult, setPredictionResult] = useState<PredictionModelResult>(PREDICTION_RESULT);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>(RECOMMENDATIONS);
  const [activeDataset, setActiveDataset] = useState<UploadedDataset | null>(SAMPLE_DATASET);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  // Real-time data streaming simulation
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      setKpis((prevKpis) =>
        prevKpis.map((kpi) => {
          if (kpi.id === 'kpi-1') {
            const delta = Math.floor(Math.random() * 800) + 200;
            const newNumeric = kpi.numericValue + delta;
            const newSpark = [...kpi.sparklineData.slice(1), Math.round(newNumeric / 1000)];
            return {
              ...kpi,
              numericValue: newNumeric,
              value: `₹${newNumeric.toLocaleString('en-IN')}`,
              sparklineData: newSpark,
            };
          }
          if (kpi.id === 'kpi-2') {
            const delta = Math.floor(Math.random() * 12) + 3;
            const newNumeric = kpi.numericValue + delta;
            return {
              ...kpi,
              numericValue: newNumeric,
              value: `${newNumeric.toLocaleString()} units`,
            };
          }
          return kpi;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const toggleStreaming = () => {
    setIsStreaming((prev) => !prev);
  };

  const updateForecastParams = (horizonMonths: number, marketingDelta: number, pricingDelta: number) => {
    // Recalculate prediction forecast based on interactive slider inputs
    const baseVal = 1284500;
    const marketingUplift = (marketingDelta / 100) * 120000;
    const priceEffect = (pricingDelta / 100) * 90000;
    const newPredicted = Math.round(baseVal + (horizonMonths * 65000) + marketingUplift + priceEffect);
    const growth = Number((((newPredicted - baseVal) / baseVal) * 100).toFixed(1));

    setPredictionResult((prev) => ({
      ...prev,
      timeHorizon: `Next ${horizonMonths * 30} Days`,
      predictedValue: newPredicted,
      growthPercentage: growth,
      confidenceScore: Math.min(98.5, Math.max(82.0, 95 - horizonMonths * 0.8 + marketingDelta * 0.1)),
    }));
  };

  const toggleRecommendation = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, completed: !rec.completed } : rec))
    );
  };

  const applyUploadedDataset = (dataset: UploadedDataset) => {
    setActiveDataset(dataset);
    // Dynamically recalculate KPIs based on dataset columns
    if (dataset.rows.length > 0) {
      const totalRev = dataset.rows.reduce((acc, row) => acc + (Number(row.Monthly_Revenue) || 10000), 0);
      setKpis((prev) =>
        prev.map((kpi) => {
          if (kpi.id === 'kpi-1') {
            return {
              ...kpi,
              numericValue: totalRev,
              value: `₹${totalRev.toLocaleString('en-IN')}`,
            };
          }
          if (kpi.id === 'kpi-2') {
            return {
              ...kpi,
              numericValue: dataset.rowCount,
              value: `${dataset.rowCount.toLocaleString()} units`,
            };
          }
          return kpi;
        })
      );
    }
  };

  const resetToDefaultData = () => {
    setKpis(INITIAL_KPIS);
    setMonthlyData(MONTHLY_DATA);
    setPredictionResult(PREDICTION_RESULT);
    setActiveDataset(SAMPLE_DATASET);
  };

  return (
    <DashboardContext.Provider
      value={{
        kpis,
        monthlyData,
        regionalData,
        productCategories,
        predictionResult,
        recommendations,
        activeDataset,
        isStreaming,
        toggleStreaming,
        updateForecastParams,
        toggleRecommendation,
        applyUploadedDataset,
        resetToDefaultData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
