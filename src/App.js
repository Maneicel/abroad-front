import ExchangeMain from './pages/exchange/ExchangeMain';
import Footer from './pages/layouts/Footer';
import Header from './pages/layouts/Header';
import { Route, Routes, useLocation } from "react-router-dom"
import SafetyMain from './pages/safety/SafetyMain';
import StepMain from './pages/step/StepMain';
import NewsMain from './pages/news/NewsMain';
import Line from './pages/util/Line';
import StepTest from './pages/step/StepTest';

function App() {
  return (
    <>
      <Header />
      <Line/>
      <Routes>
        {/* 임시 메인 */}
        <Route index element={<NewsMain />} /> 

        <Route path="/exchange" element={<ExchangeMain />} />
        <Route path="/safety" element={<SafetyMain />} />
        <Route path="/step" element={<StepMain />} />
        <Route path="/stepresult" element={<StepTest />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App;
