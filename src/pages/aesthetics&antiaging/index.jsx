import Head from "next/head";
import Layout from "../../layout/BaseLayout";
import Banner from "../../features/aesthetics&antiaging/banner/Banner";
import Services from "../../features/aesthetics&antiaging/services/Services";
import Testimonial from "../../components/testimonial/Testimonial";
import AboutUs from "../../components/aboutUs/AboutUs";
import BookAppointment from "../../components/bookAppointment/BookAppointment";
import { testimonialContent } from "../../features/aesthetics&antiaging/testimonial/testimonialContent";

function AestheticsAndAntiaging() {
  return (
    <>
      <Head>
        <title>Aesthetics &amp; Anti-Ageing in Pokhara | West Valley</title>
        <meta
          name="description"
          content="Personalised aesthetic and anti-ageing treatments at West Valley Medical Clinic in Pokhara. Ultraformer III, Pico Laser, CO₂ Laser, HydraFacial, Botulinum Toxin, Dermal Fillers, Skin Boosters, Profhilo and more."
        />
      </Head>

      <main className="bg-neutral-50">
        <Banner />
        <Services />
        <Testimonial testimonialContent={testimonialContent} />
        <AboutUs />
        <BookAppointment defaultDepartment="Aesthetics & Antiaging" />
      </main>
    </>
  );
}

export default AestheticsAndAntiaging;

AestheticsAndAntiaging.Layout = Layout;
