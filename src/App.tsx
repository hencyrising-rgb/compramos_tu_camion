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
import Thankyou from "./pages/Thankyou";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sell-your-truck" element={<SellYourTruck />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/collection-across-spain" element={<CollectionAcrossSpain />} />
        <Route path="/business-fleet-sales" element={<BusinessFleetSales />} />
        <Route path="/special-selling-situations" element={<SpecialSellingSituations />} />
        <Route path="/sell-by-make-model" element={<SellByMakeModel />} />
        <Route path="/documents-required" element={<DocumentsRequired />} />
        <Route path="/thank-you" element={<Thankyou/>}/>
      </Route>
    </Routes>
  );
}
