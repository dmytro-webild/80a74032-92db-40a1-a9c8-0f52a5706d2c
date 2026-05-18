"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "الرئيسية",
          id: "hero",
        },
        {
          name: "من نحن",
          id: "about",
        },
        {
          name: "المنتجات",
          id: "products",
        },
        {
          name: "خدماتنا",
          id: "features",
        },
        {
          name: "اتصل بنا",
          id: "contact",
        },
      ]}
      brandName="صيدلية الكوثر الصافي"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="صيدليتك الموثوقة في الحي، عبر الإنترنت وفي المتجر"
      description="تصفح الأدوية، واطلب الوصفات الطبية، واحصل على توصيل سريع من الكوثر الصافي. صيادلة خبراء على أتم الاستعداد للمساعدة."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-mature-woman-talking-her-doctor-medical-clinic_637285-9073.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medicine-pharmaceutics-health-care-people-concept-female-pharmacist-advises-buyer_1157-42173.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-working-pharmacy-drugstore-covering-one-eye-with-hand-confident-smile-face-surprise-emotion_839833-4472.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-pharmacist-helping-patient_23-2150348260.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/senior-person-visiting-apothecary-search-self-care-supplements-pharmacy-business-scene_482257-134756.jpg",
          alt: "Customer",
        },
      ]}
      buttons={[
        {
          text: "تصفح أدويتنا",
          href: "#products",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "توصيل سريع",
        },
        {
          type: "text",
          text: "منتجات أصلية",
        },
        {
          type: "text",
          text: "استشارات طبية",
        },
        {
          type: "text",
          text: "أسعار منافسة",
        },
        {
          type: "text",
          text: "دعم 24/7",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "نحن ملتزمون بصحتكم",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/asian-woman-customer-inspecting-pills-vitamins-pharmacy-shop-reading-boxes-labels_482257-135079.jpg",
          alt: "خدمة صيدلانية",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Brand",
          name: "دواء أ",
          price: "١٥٠ ريال",
          rating: 5,
          reviewCount: "١٢",
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-pills-container_23-2149080623.jpg",
        },
        {
          id: "2",
          brand: "Brand",
          name: "دواء ب",
          price: "٩٠ ريال",
          rating: 4,
          reviewCount: "٨",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-medicine-supplies-arrangement_23-2149511884.jpg",
        },
        {
          id: "3",
          brand: "Brand",
          name: "فيتامينات",
          price: "٢٠٠ ريال",
          rating: 5,
          reviewCount: "٢٥",
          imageSrc: "http://img.b2bpic.net/free-photo/vitamin-c-injection-glass-bottle-vial-with-yellow-liquid_53876-97343.jpg",
        },
        {
          id: "4",
          brand: "Brand",
          name: "مستلزمات طبية",
          price: "٥٠ ريال",
          rating: 4,
          reviewCount: "١٠",
          imageSrc: "http://img.b2bpic.net/free-photo/pov-retail-worker-arranging-pharmacy-products-shelves_482257-82839.jpg",
        },
        {
          id: "5",
          brand: "Brand",
          name: "عناية بالبشرة",
          price: "١٢٠ ريال",
          rating: 5,
          reviewCount: "١٥",
          imageSrc: "http://img.b2bpic.net/free-photo/white-soap-dispenser-bottle-blue-backdrop_23-2147818107.jpg",
        },
        {
          id: "6",
          brand: "Brand",
          name: "أعشاب طبيعية",
          price: "٦٠ ريال",
          rating: 4,
          reviewCount: "٥",
          imageSrc: "http://img.b2bpic.net/free-photo/blister-pack-with-pills-table-edge-white-background_23-2147827528.jpg",
        },
      ]}
      title="أدويتنا ومنتجاتنا"
      description="استعرض مجموعة واسعة من الأدوية والمستلزمات الطبية بجودة عالية."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "توصيل سريع",
          description: "توصيل آمن لجميع مناطق الحي بسرعة قياسية.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-holding-products-bought-online_23-2148577007.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/close-up-man-delivering-order_23-2148767145.jpg",
          buttonText: "اطلب الآن",
        },
        {
          title: "صيادلة خبراء",
          description: "فريقنا مستعد دائماً لتقديم أفضل النصائح الصحية.",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-laptop-stethoscope-medical-uniform-green-backdrop_23-2148129641.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/high-angle-office-desk-with-smartphone-medical-mask_23-2148804401.jpg",
          buttonText: "تحدث معنا",
        },
        {
          title: "إعادة وصفات",
          description: "سهولة تجديد الوصفات الطبية بشكل دوري ومنظم.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-doing-sport-home_23-2148547348.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-woman-with-smartphone_23-2148285851.jpg",
          buttonText: "جدد الآن",
        },
      ]}
      title="لماذا تختار صيدلية الكوثر؟"
      description="خدماتنا مصممة لتلبية احتياجاتك الصحية بكل سهولة واحترافية."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "أحمد",
          role: "عميل دائم",
          company: "الحي",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-joyful-african-student-woman-with-dark-wavy-hair-green-cardigan-sitting-cafe-drinking-cup-coffee-smiling-camera-woman-waiting-her-boyfriend-after-university_176420-12329.jpg",
        },
        {
          id: "2",
          name: "سارة",
          role: "أم",
          company: "الحي",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-senior-woman-shaking-hands-with-surgeon-hospital-hallway_637285-5280.jpg",
        },
        {
          id: "3",
          name: "محمد",
          role: "متقاعد",
          company: "الحي",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-doctor-with-tablet_23-2149103568.jpg",
        },
        {
          id: "4",
          name: "فاطمة",
          role: "موظفة",
          company: "الحي",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-medical-team-working-hospital-reception-desk-helping-patients-with-checkup-appointments-report-papers-nurse-receptionist-sitting-registration-counter-facility-lobby_482257-51281.jpg",
        },
        {
          id: "5",
          name: "خالد",
          role: "عميل",
          company: "الحي",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/asian-client-navigates-pharmacy-shelves-full-drugs-vitamins-relying-medicaments-boxes_482257-134290.jpg",
        },
      ]}
      title="آراء عملائنا"
      description="نحن نفخر بثقة المجتمع المحلي في خدماتنا."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "كيف أطلب التوصيل؟",
          content: "يمكنك الطلب عبر الموقع أو الاتصال بنا مباشرة.",
        },
        {
          id: "2",
          title: "هل يتوفر الدفع الإلكتروني؟",
          content: "نعم، ندعم كافة وسائل الدفع الإلكتروني الآمنة.",
        },
        {
          id: "3",
          title: "هل الوصفات الطبية مشمولة؟",
          content: "نعم، يمكنك رفع صورة الوصفة الطبية وسيتم تجهيزها.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/elderly-shopper-drugstore-checkout_482257-85822.jpg"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="أسئلة متكررة"
      description="إجابات على أكثر استفساراتكم شيوعاً."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="تواصل معنا"
      title="نحن هنا لمساعدتك"
      description="اشترك في نشرتنا البريدية للحصول على نصائح صحية وعروض حصرية."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="صيدلية الكوثر الصافي"
      leftLink={{
        text: "سياسة الخصوصية",
        href: "#",
      }}
      rightLink={{
        text: "شروط الخدمة",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
