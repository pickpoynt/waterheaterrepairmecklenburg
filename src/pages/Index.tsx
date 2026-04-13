import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import PestInfo from "@/components/landing/PestInfo";
import FloatingCallButton from "@/components/ui/FloatingCallButton";
import RandomLinks from "@/components/landing/RandomLinks";

const Index = () => {
  const keyword = "Pest Control 33027";
  const firmName = "Area 33027 Pest Force";
  const phone = "(323) 880-1224";
  const zips = "33027, 33028, 33029"; // 33027 area

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Helmet>
        <title>{`${keyword} | ${phone}`}</title>
        <meta name="description" content={`Professional ${keyword}. ${firmName} provides 24/7 high-intensity emergency pest termination and infestation control in Miramar and Pembroke Pines, FL 33027. Call ${phone} now for immediate assistance.`} />
        
        {/* LocalBusiness Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": firmName,
            "image": "/4.png",
            "@id": "",
            "url": "https://pestcontrol33027.vercel.app/",
            "telephone": "3238801224",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "33027 Biological Defense Sector",
              "addressLocality": "Miramar",
              "addressRegion": "FL",
              "postalCode": "33027",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 25.9760,
              "longitude": -80.3003
            },
            "servesCrawl": ["33027", "33028", "33029"],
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
              "name": "Miramar"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Pest Elimination Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Ant Termination"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Roach Infestation Disruption"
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
      <Contact />
      <RandomLinks />
      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Index;
