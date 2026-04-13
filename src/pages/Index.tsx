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
  const keyword = "Pest Control 19136";
  const firmName = "Pest Force 19136";
  const phone = "(323) 880-1224";
  const zips = "19136, 19114, 19152, 19135"; // Surrounding Philadelphia zips

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Helmet>
        <title>{`${keyword} | ${phone}`}</title>
        <meta name="description" content={`Professional ${keyword}. ${firmName} provides 24/7 high-intensity emergency pest termination and infestation control in Philadelphia, PA 19136. Call ${phone} now for immediate assistance.`} />
        
        {/* LocalBusiness Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": firmName,
            "image": "/4.png",
            "@id": "",
            "url": "https://pestcontrol19136.vercel.app/",
            "telephone": "3238801224",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "19136 Biological Defense Sector",
              "addressLocality": "Philadelphia",
              "addressRegion": "PA",
              "postalCode": "19136",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 40.0401,
              "longitude": -75.0256
            },
            "servesCrawl": ["19136"],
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
