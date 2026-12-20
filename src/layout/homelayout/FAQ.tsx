import { useState } from "react";
import FAQContent from "../../content/FAQContent";
// icons
import { RxHamburgerMenu } from "react-icons/rx";
import { FaTimes } from "react-icons/fa";
//////////////////////

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(null);
  const faq = FAQContent();

  const handleToggle = (id: number) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };
  return (
    <article className="px-3 my-5">
      <h2 className=" font-bold text-4xl text-center">Questions people ask</h2>
      <section className="flex flex-col gap-2 mt-5">
        {faq?.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div
              className={`border border-gray-200 p-3 rounded-2xl ${isOpen && "bg-gray-300"}`}
            >
              <div
                onClick={() => handleToggle(item.id)}
                className="flex flex-row  items-center justify-between gap-3"
              >
                <h3 className="font-bold">{item.title}</h3>
                {isOpen ? (
                  <FaTimes className="cursor-pointer" />
                ) : (
                  <RxHamburgerMenu className="cursor-pointer" />
                )}
              </div>
              {isOpen && <p className="text-[15px] mt-3">{item.content}</p>}
            </div>
          );
        })}
      </section>
    </article>
  );
};

export default FAQ;
