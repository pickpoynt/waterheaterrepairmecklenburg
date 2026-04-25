import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import PestInfo from "@/components/landing/PestInfo";
import BlogQuestions from "@/components/landing/BlogQuestions";
import FloatingCallButton from "@/components/ui/FloatingCallButton";
import RandomLinks from "@/components/landing/RandomLinks";

const Index = () => {
  const keyword = "Pest Control 19115";
  const firmName = "Pest Control 19115 Experts";
  const phone = "(323) 880-1224";
  const zip = "19115";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Helmet>
        <title>{`${keyword} | ${firmName} | ${phone}`}</title>
        <meta name="description" content={`Professional ${keyword}. ${firmName} provides 24/7 expert emergency pest control and extermination in Philadelphia, PA ${zip}. Call ${phone} now for immediate assistance.`} />
        
        {/* LocalBusiness Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": firmName,
            "image": "/4.png",
            "@id": "",
            "url": "https://pestcontrol19115.vercel.app/",
            "telephone": "3238801224",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Philadelphia Professional Services Zone",
              "addressLocality": "Philadelphia",
              "addressRegion": "PA",
              "postalCode": zip,
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 40.0898,
              "longitude": -75.0296
            },
            "servesCrawl": [zip],
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
              ],
              "opens": "00:00",
              "closes": "23:59"
            }
          })}
        </script>

        {/* Service Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Emergency Pest Control",
            "provider": {
              "@type": "LocalBusiness",
              "name": firmName
            },
            "areaServed": {
              "@type": "City",
              "name": "Philadelphia"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Pest Control Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Ant and Roach Termination"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Rodent and Wildlife Exclusion"
                  }
                }
              ]
            }
          })}
        </script>
      </Helmet>

      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <PestInfo />
      <BlogQuestions />
      <Contact />
      <RandomLinks />
      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Index;
