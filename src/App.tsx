import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import SellYourTruck from "./pages/SellYourTruck";
import HowItWorks from "./pages/HowItWorks";
import CollectionAcrossSpain from "./pages/CollectionAcrossSpain";
import BusinessFleetSales from "./pages/BusinessFleetSales";
import SpecialSellingSituations from "./pages/SpecialSellingSituations";
import SellByMakeModel from "./pages/SellByMakeModel";
import DocumentsRequired from "./pages/DocumentsRequired";
import TruckTypes from "./pages/TruckTypes";
import TruckTypeDetail from "./pages/TruckTypeDetail";
import AboutUs from "./pages/AboutUs";
import GetFreeValuation from "./pages/GetFreeValuation";
import Blog from "./pages/Blog";
import Thankyou from "./pages/Thankyou";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sell-your-truck" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/collection-across-spain" element={<CollectionAcrossSpain />} />
        <Route path="/business-fleet-sales" element={<BusinessFleetSales />} />
        <Route path="/special-selling-situations" element={<SpecialSellingSituations />} />
        <Route path="/sell-by-make-model" element={<SellByMakeModel />} />
        <Route path="/documents-required" element={<DocumentsRequired />} />
        <Route path="/truck-types" element={<TruckTypes />} />
        <Route path="/truck-types/:slug" element={<TruckTypeDetail />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/get-a-free-valuation" element={<GetFreeValuation />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/thank-you" element={<Thankyou/>}/>
      </Route>
    </Routes>
  );
}
