import UtilityBar      from "@/components/UtilityBar";
import LiveTicker      from "@/components/LiveTicker";
import SiteHeader      from "@/components/SiteHeader";
import MegaNav         from "@/components/MegaNav";
import HeroSlider      from "@/components/HeroSlider";
import TrustStrip      from "@/components/TrustStrip";
import CategoryGrid    from "@/components/CategoryGrid";
import LivePricesTable from "@/components/LivePricesTable";
import PromoBanners    from "@/components/PromoBanners";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyUs           from "@/components/WhyUs";
import FAQ             from "@/components/FAQ";
import SiteFooter      from "@/components/SiteFooter";
import RevealSetup     from "@/components/RevealSetup";

export default function Home() {
  return (
    <>
      <RevealSetup />
      <UtilityBar />
      <LiveTicker />
      <SiteHeader />
      <MegaNav />
      <HeroSlider />
      <TrustStrip />
      <CategoryGrid />
      <LivePricesTable />
      <PromoBanners />
      <FeaturedProducts />
      <WhyUs />
      <FAQ />
      <SiteFooter />
    </>
  );
}
