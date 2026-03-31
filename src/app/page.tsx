import { Hero } from "@/components/Hero";
import { BookingWidget } from "@/components/BookingWidget";
import { About } from "@/components/About";
import { FeaturedVillas } from "@/components/FeaturedVillas";
import { Experiences } from "@/components/Experiences";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { SpecialOffer } from "@/components/SpecialOffer";
import { Booking } from "@/components/Booking";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <BookingWidget /> */}
      <About />
      <FeaturedVillas />
      <Experiences />
      <Testimonials />
      <Gallery />
      <SpecialOffer />
      <Booking />
    </>
  );
}
