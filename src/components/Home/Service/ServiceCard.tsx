import Image from "next/image";
import React from "react";

interface Props {
  icon: string;
  name: string;
  description: string;
}
const ServiceCard = ({ icon, name, description }: Props) => {
  return (
    <div>
      <Image src={icon} alt={"img"} width={60} height={60} />
      <h1 className="text-xl md:text-2xl font-bold text-gray-200 mt-6">
        {name}
      </h1>
      <p className="text-sm mt-6 text-gray-300">{description}</p>
    </div>
  );
};

export default ServiceCard;
