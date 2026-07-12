import React, { useState } from "react";
import MainCarousel from "../components/HomePageComponents/MainCaraousel";
import ItemCaraousel1 from "../components/HomePageComponents/ItemCaraousel1";
import {MenKurta} from "../assets/Men/men_kurta"
import {mensShoes} from "../assets/shoes"


const HomePage = () => {
  return (
   <>
      <div>
        <MainCarousel />
      </div>

      {/* item caraousel section  */}
      <div className="space-y-12 py-12 max-w-[1600px] w-full mx-auto flex flex-col justify-center px-4 sm:px-6 lg:px-8 xl:px-12"> 
        <ItemCaraousel1 data={MenKurta} sectionName={"Men's Kurta"} />
        <ItemCaraousel1 data={mensShoes} sectionName={"Men's Shoes"} />
        <ItemCaraousel1 data={MenKurta} sectionName={"Women's Saree"} />
        <ItemCaraousel1 data={MenKurta} sectionName={"Women's Dress"} />
      </div>
  </>
  );
};

export default HomePage;
