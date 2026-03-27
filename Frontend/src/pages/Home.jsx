import Topbar from '../components/Topbar';
import HeroBanner from '../components/HeroBanner';
import TripFilters from '../components/TripFilters';
import TripCarousel from '../components/TripCarousel';
import BestSellers from '../components/BestSellers';
import DomesticTours from '../components/DomesticTours';
import InternationalTours from '../components/InternationalTours';
import DestinationCategories from '../components/DestinationCategories';
import PlanByInterest from '../components/PlanByInterest';
import Testimonials from '../components/Testimonials';
import TravelGuides from '../components/TravelGuides';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Topbar />
      <HeroBanner />
      <TripFilters />
      <TripCarousel />
      <BestSellers />
      <DomesticTours />
      <InternationalTours />
      <DestinationCategories />
      <PlanByInterest />
      <Testimonials />
      <WhyChooseUs />
      <TravelGuides />
      <Footer />
    </>
  );
};

export default Home;
