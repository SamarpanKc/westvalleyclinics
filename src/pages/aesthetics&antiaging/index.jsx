import Head from "next/head";
import Layout from "../../layout/BaseLayout";
import Banner from "../../features/aesthetics&antiaging/banner/Banner";
import Services from "../../features/aesthetics&antiaging/services/Services";
import Testimonial from "../../components/testimonial/Testimonial";
import AboutUs from "../../components/aboutUs/AboutUs";
import Faq from "../../features/aesthetics&antiaging/faq/Faq";
import BookAppointment from "../../components/bookAppointment/BookAppointment";
import { testimonialContent } from "../../features/aesthetics&antiaging/testimonial/testimonialContent";

function AestheticsAndAntiaging() {
  return (
    <>
      <Head>
        <title>Aesthetics &amp; Anti-Ageing in Pokhara | West Valley</title>
        <meta
          name="description"
          content="Advanced aesthetics and anti-ageing treatments at West Valley Hair & Skin Clinic, New Road, Pokhara: Ultraformer III, Pico laser, fractional CO₂ laser, laser hair reduction, botulinum toxin, dermal fillers, skin boosters and Profhilo."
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
        <Faq />
        <BookAppointment defaultDepartment="Aesthetics & Antiaging" />
      </main>
    </>
  );
}

export default AestheticsAndAntiaging;

AestheticsAndAntiaging.Layout = Layout;
