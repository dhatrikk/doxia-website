import { Hero } from '../components/Hero';
import { FeaturedServices } from '../components/FeaturedServices';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';

export function Home() {
  return (
    <div>
      <Hero />
      <FeaturedServices />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
}