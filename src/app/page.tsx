import Navbar from '@/components/layout/navbar';
import Hero from '@/components/home/hero';
import Features from '@/components/home/features';
import Products from '@/components/home/products';
import CustomRequest from '@/components/home/custom-request';
import Footer from '@/components/home/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Products />
      <CustomRequest />
      <Footer />
    </>
  );
}


