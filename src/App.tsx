import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ScrollToTop from "./components/ScrollToTop";
import CookieBanner from "./components/CookieBanner";
import Index from "./pages/Index";
import Oferta from "./pages/Oferta";
import Cennik from "./pages/Cennik";
import Studio from "./pages/Studio";
import Realizacje from "./pages/Realizacje";
import ONas from "./pages/ONas";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import Kontakt from "./pages/Kontakt";
import Regulamin from "./pages/Regulamin";
import PolitykaPrywatnosci from "./pages/PolitykaPrywatnosci";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import AdminSetup from "./pages/AdminSetup";
import Voucher from "./pages/Voucher";
import ProdukcjaCD from "./pages/ProdukcjaCD";
import ProdukcjaCDSukces from "./pages/ProdukcjaCDSukces";
import ProduktCD from "./pages/ProduktCD";
import VoucherSuccess from "./pages/VoucherSuccess";
import NlPlaceholder from "./pages/nl/Placeholder";
import NlHome from "./pages/nl/Home";
import NlAanbod from "./pages/nl/Aanbod";
import NlPrijzen from "./pages/nl/Prijzen";
import NlStudio from "./pages/nl/Studio";
import NlOverMij from "./pages/nl/OverMij";
import NlFaq from "./pages/nl/Faq";
import NlBlog from "./pages/nl/Blog";
import NlContact from "./pages/nl/Contact";
import NlCdProductie, { NlCdProduct } from "./pages/nl/CdProductie";
import NlVoorwaarden from "./pages/nl/Voorwaarden";

const NL_PAGES: Record<string, JSX.Element> = {
  "/nl": <NlHome />,
  "/nl/aanbod": <NlAanbod />,
  "/nl/prijzen": <NlPrijzen />,
  "/nl/studio": <NlStudio />,
  "/nl/projecten": <NlPlaceholder />,
  "/nl/over-mij": <NlOverMij />,
  "/nl/veelgestelde-vragen": <NlFaq />,
  "/nl/blog": <NlBlog />,
  "/nl/contact": <NlContact />,
  "/nl/cadeaubon": <Voucher />,
  "/nl/cd-productie": <NlCdProductie />,
  "/nl/algemene-voorwaarden": <NlVoorwaarden />,
  "/nl/privacybeleid": <NlPlaceholder />,
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CookieBanner />
        <Routes>
          {/* Auth routes without layout */}
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-setup" element={<AdminSetup />} />
          
          {/* Main routes with layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/oferta" element={<Oferta />} />
            <Route path="/cennik" element={<Cennik />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/realizacje" element={<Realizacje />} />
            <Route path="/o-nas" element={<ONas />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/regulamin" element={<Regulamin />} />
            <Route path="/polityka-prywatnosci" element={<PolitykaPrywatnosci />} />
            <Route path="/produkcja-cd" element={<ProdukcjaCD />} />
            <Route path="/produkcja-cd/sukces" element={<ProdukcjaCDSukces />} />
            <Route path="/produkcja-cd/:productId" element={<ProduktCD />} />

            <Route path="/voucher" element={<Voucher />} />
            <Route path="/voucher/sukces" element={<VoucherSuccess />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            {Object.entries(NL_PAGES).map(([p, el]) => (
              <Route key={p} path={p} element={el} />
            ))}
            <Route path="/nl/cd-productie/:productId" element={<NlCdProduct />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;


