"use client";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ClientReviewCard from "./ClientReviewCard";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 3,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const ClientReview = () => {
  return (
    <div className="pb-16 pt-16">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
        Kinds words from satisfied <br />{" "}
        <span className="text-cyan-300">Clients</span>
      </h1>
      <div className="mt-16 w-[70%] mx-auto">
        <Carousel
          showDots={false}
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          <ClientReviewCard
            image="/images/c1.png"
            name="Jhon Doe"
            role="CEO, Google"
            description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus consequatur dolores eum."
          />
          <ClientReviewCard
            image="/images/c2.png"
            name="Jhon Doe"
            role="CEO, Google"
            description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus consequatur dolores eum."
          />
          <ClientReviewCard
            image="/images/c4.png"
            name="Jhon Doe"
            role="CEO, Google"
            description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus consequatur dolores eum."
          />
          <ClientReviewCard
            image="/images/c5.png"
            name="Jhon Doe"
            role="CEO, Google"
            description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus consequatur dolores eum."
          />
        </Carousel>
      </div>
    </div>
  );
};

export default ClientReview;
