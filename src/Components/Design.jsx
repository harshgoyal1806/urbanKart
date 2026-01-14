import React, { useContext } from "react";
import { ShoppingContext } from "./context/ShoppingContext";
import {
  MdPeople,
  MdPayment,
  MdShoppingCart,
  MdMoneyOff,
  MdAutorenew,
} from "react-icons/md";

const Design = () => {
  const { designData } = useContext(ShoppingContext);

  const iconMap = {
    customers: MdPeople,
    payment: MdPayment,
    shopping: MdShoppingCart,
    emi: MdMoneyOff,
    returns: MdAutorenew,
  };

  return (
    <div className="flex flex-col items-center justify-center my-4">
      <h1 className="my-4 text-xl sm:text-2xl md:text-3xl text-emerald-700">
        WHY CHOOSE US
      </h1>

      <div className="flex flex-wrap items-center justify-around w-full gap-6 px-4 md:px-16">
        {designData.map((data) => {
          const Icon = iconMap[data.icon];

          return (
            <div
              key={data.id}
              className="flex flex-col items-center text-center"
            >
              {Icon && (
                <Icon className="text-2xl sm:text-3xl md:text-4xl" />
              )}

              <div className="text-2xl font-extrabold sm:text-3xl md:text-4xl">
                {data.heading}
              </div>

              <div className="text-sm sm:text-base md:text-lg">
                {data.details}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Design;
