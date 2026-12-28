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
        <AboutUs
          ctaTitle="Good aesthetic results begin with a medical assessment."
          ctaText="Meet our dermatology and aesthetics team in private. We assess your skin and facial anatomy, explain the options that suit you, including their benefits, risks and recovery, and agree a treatment plan with you."
          ctaButton="Book an Aesthetic Consultation"
          ctaProminent
        />
        <BookAppointment defaultDepartment="Aesthetics & Antiaging" />
      </main>
    </>
  );
}

export default AestheticsAndAntiaging;

AestheticsAndAntiaging.Layout = Layout;
