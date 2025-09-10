import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { useClerk } from "@clerk/clerk-react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const SuccessStories = () => {
  const { openSignIn } = useClerk();

  const stories = [
    {
      id: 1,
      name: "Aarav",
      story:
        "I struggled with anxiety but found calmness using Nirva. Healing is slow, but possible.",
    },
    {
      id: 2,
      name: "Meera",
      story:
        "Sharing my story here gave me strength. Reading others made me feel less alone in my journey.",
    },
    {
      id: 3,
      name: "Kabir",
      story:
        "Nirva became a safe space for me. The reflections reminded me to pause and breathe again.",
    },
    {
      id: 4,
      name: "Sanya",
      story:
        "I was hesitant to share, but writing my journey here felt liberating. It’s healing to be heard.",
    },
    {
      id: 5,
      name: "Dev",
      story:
        "Seeing stories of people like me reminded me I’m not alone. Nirva gave me courage.",
    },
    {
      id: 6,
      name: "Ritika",
      story:
        "Every time I read success stories here, I feel inspired to take one more step forward.",
    },
  ];

  return (
    <section
      id="success-stories"
      className="py-16 px-6 md:px-20 text-center relative"
      style={{
        backgroundImage: `url(${assets.sky4})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.h2
        className="text-3xl font-bold text-amber-800 mb-12 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        Every story whispered here is a light for someone still walking in the
        dark.
      </motion.h2>

      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-6xl mx-auto"
      >
        {stories.map((s) => (
          <SwiperSlide key={s.id}>
            <div className="group bg-amber-100 shadow-md rounded-2xl p-6 h-56 flex flex-col justify-between items-center border border-amber-200 transition-transform transform hover:scale-105 duration-300 cursor-pointer">
              <p className="text-gray-700 italic group-hover:text-lg group-hover:font-medium transition-all duration-300">
                "{s.story}"
              </p>
              <span className="text-amber-800 font-semibold mt-4">
                – {s.name}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-10">
        <button
          onClick={() => openSignIn()}
          className="bg-amber-800  text-white px-6 py-3 rounded-xl shadow-md hover:bg-amber-700 transition-all"
        >
          Share Your Story
        </button>
      </div>
    </section>
  );
};

export default SuccessStories;
