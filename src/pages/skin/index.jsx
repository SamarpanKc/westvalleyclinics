import Head from "next/head";
import Layout from "../../layout/BaseLayout";
import Services from "../../features/skin&aethetics/services/Services";
import Testimonial from "../../components/testimonial/Testimonial";
import Banner from "../../features/skin&aethetics/banner/Banner";
import AboutUs from "../../components/aboutUs/AboutUs";
import BookAppointment from "../../components/bookAppointment/BookAppointment";
import { testimonialContent } from "../../features/skin&aethetics/testimonial/testimonialContent";

function SkinPage() {
  return (
    <>
      <Head>
        <title>Clinical Dermatology Clinic in Pokhara | West Valley</title>
        <meta
          name="description"
          content="Clinical dermatology in Pokhara at West Valley Hair & Skin Clinic. Assessment, diagnosis and treatment of skin, hair and nail conditions, from acne, eczema and psoriasis to pigmentation, infections, allergies and skin lesions."
        />
      </Head>

      <main className="bg-neutral-50">
        <Banner />
        <Services />

        <Testimonial testimonialContent={testimonialContent} />
        <AboutUs />
        <BookAppointment />
      </main>
    </>
  );
}

export default SkinPage;

SkinPage.Layout = Layout;
