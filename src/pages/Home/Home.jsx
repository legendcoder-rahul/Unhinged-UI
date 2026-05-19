import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import Categories from '../../components/Categories/Categories';
import PopularNearYou from '../../components/PopularNearYou/PopularNearYou';
import Footer from '../../components/Footer/Footer';
import { heroImages, categories, restaurants } from '../../data/data';

const Home = () => {
  return (
    <>
      <Navbar cartCount={2} />
      <Hero images={heroImages} />
      <Categories categories={categories} />
      <PopularNearYou restaurants={restaurants} />
      <Footer />
    </>
  );
};

export default Home;
