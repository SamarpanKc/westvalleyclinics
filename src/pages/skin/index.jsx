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
        <title>Clinical Dermatology &amp; STDs in Pokhara | West Valley</title>
        <meta
          name="description"
          content="Clinical dermatology and care for STDs in Pokhara at West Valley Hair & Skin Clinic. Diagnosis and treatment of acne, eczema, psoriasis, pigmentation, nail disorders, skin infections, allergies and sexually transmitted diseases."
        />
      </Head>

      <main className="bg-neutral-50">
        <Banner />
        <Services />

        <Testimonial testimonialContent={testimonialContent} />
        <AboutUs
          ctaTitle="The first step is simply a conversation."
          ctaText="Tell a doctor what has been bothering you, at your own pace. Skin, hair, nail and sexual health concerns are all met with the same care, respect and privacy."
          ctaButton="Talk to a Doctor in Private"
          ctaProminent
        />
        <BookAppointment defaultDepartment="Clinical Dermatology & STDs" />
      </main>
    </>
  );
}

export default SkinPage;

SkinPage.Layout = Layout;
