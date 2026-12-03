// import _ from "lodash";
import Link from "next/link";
import { useState } from "react";
import { HiLink } from "react-icons/hi2";

import { Down, Left, Less } from "../components/menu/signs";
import { getCategory } from "../../utils/functions";
import { sortBy } from "@/lib";

interface Props {
  menuMainName: string;
  subUrl: string;
  menuData: any[];
  handleMenu: (e: any, level: string, childNumber?: number) => void;
  handleProductMouseOver: (e: any) => void;
  toggleProductDetails: (e: any) => void;
  closeProductDetailSubMenus: (e: any) => void;
  closeMainMobileMenu: () => void;
  setIsOpen: (b: boolean) => void;
}

function MenuItemAndSubmenu({
  menuMainName,
  menuData,
  subUrl,
  handleMenu,
  handleProductMouseOver,
  toggleProductDetails,
  closeProductDetailSubMenus,
  closeMainMobileMenu,
  setIsOpen,
}: Props) {
  const [isDesktopSubmenuOpen, setIsDesktopSubmenuOpen] = useState(false);

  return (
    <li
      onClick={(e) => {
        if (window.matchMedia("(max-width: 1023px)").matches) {
          handleMenu(e, "0");
        }
      }}
      onMouseEnter={(e) => {
        if (window.matchMedia("(min-width: 1024px)").matches) {
          e.currentTarget
            .querySelector(".group-hover-block")
            ?.classList.remove("hidden", "!hidden");
          setIsDesktopSubmenuOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (window.matchMedia("(min-width: 1024px)").matches) {
          setIsDesktopSubmenuOpen(false);
        }
      }}
      className={`group/menuitem relative flex-wrap border-slate-200 border-b bg-white lg:bg-transparent p-2 text-sm sm:text-reg lg:text-lg lg:border-none mx-1 sm:min-w-25 min-w-37.5 px-2 flex lg:justify-center justify-start items-center cursor-pointer`}
    >
      {/* main menu name like محصولات or سیروبا */}
      {menuMainName}
      <span className="pointer-events-none relative mr-2">
        <Down />
      </span>
      {/* products sub menu */}
      <ul
        onMouseOver={(e) => e.stopPropagation()}
        className={`relative submenu menu-shadow
          group-hover-block animate-fade-in
          z-130 flex-col w-full max-h-none overflow-visible
          rounded-md border  border-slate-400/80 bg-white/95 px-2 py-0 hidden
          lg:backdrop-blur-md
          lg:absolute lg:right-[50%] lg:top-full lg:z-100 lg:w-full lg:min-w-62.5 lg:max-h-none lg:translate-x-[50%] lg:overflow-visible lg:border-2 ${isDesktopSubmenuOpen ? "lg:flex" : "lg:hidden"}`}
      >
        {sortBy(menuData, ["id"]).map((m: any) => (
          <li
            key={m.id}
            onMouseLeave={(e) => {
              if (window.matchMedia("(min-width: 1024px)").matches) {
                closeProductDetailSubMenus(e);
              }
            }}
            className={`block lg:table border-b border-slate-200 py-[0.2rem] bg-white hover:bg-slate-100 hover:font-bold ${m.models.length > 1
              ? "group/productrow relative lg:hover:border-t-slate-200 hover:border-t-slate-300 w-full"
              : ""
              }`}
          >
            {/* *** DESKTOP LINK *** */}
            {m.brand !== "nolink" ? (
              <Link
                onClick={(e) => handleMenu(e, "1", 1)}
                onMouseOver={handleProductMouseOver}
                className="hidden lg:block w-full h-full lg:px-4 px-2 text-sm sm:text-reg lg:text-lg"
                href={`${m.models.length > 1
                  ? m.sub_menu_url + "/" + getCategory(m.category)
                  : m.sub_menu_url +
                  "/" +
                  getCategory(m.category) +
                  "/" +
                  m.models[0].title
                  }`}
              >
                {m.farsi}
              </Link>
            ) : (
              <span
                onMouseOver={handleProductMouseOver}
                className="hidden lg:block w-full h-full lg:px-4 px-2 text-sm sm:text-reg lg:text-lg"
              >
                {m.farsi}
              </span>
            )}

            {/* *** MOBILE LINK **** */}
            <div className="lg:hidden w-full h-full lg:px-4 px-0 text-sm sm:text-reg lg:text-lg flex items-center z-40">
              {m.models.length > 1 ? (
                <div className="flex items-center w-full gap-2">
                  {m.brand === "nolink" ? (
                    <button
                      type="button"
                      aria-label={`Toggle ${m.farsi} products`}
                      aria-expanded="false"
                      aria-controls={`product-details-${m.id}`}
                      onClick={toggleProductDetails}
                      className="product-details-toggle min-w-0 flex-1 text-right"
                    >
                      {m.farsi}
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-label={`Toggle ${m.farsi} products`}
                        aria-expanded="false"
                        aria-controls={`product-details-${m.id}`}
                        onClick={toggleProductDetails}
                        className="product-details-toggle min-w-0 flex-1 text-right"
                      >
                        {m.farsi}
                      </button>
                      <Link
                        href={`${m.sub_menu_url}/${getCategory(m.category)}`}
                        aria-label={`Open ${m.farsi} category`}
                        title={`Open ${m.farsi} category`}
                        onClick={(e) => {
                          e.stopPropagation();
                          closeMainMobileMenu();
                          setIsOpen(false);
                        }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA461C]"
                      >
                        <HiLink size={18} aria-hidden="true" />
                      </Link>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label={`Toggle ${m.farsi} products`}
                    aria-expanded="false"
                    aria-controls={`product-details-${m.id}`}
                    onClick={toggleProductDetails}
                    className="product-details-toggle relative flex h-10 w-10 shrink-0 items-center justify-center rounded hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA461C]"
                  >
                    <span className="icon more">
                      <Left />
                    </span>
                    <span className="icon less hidden">
                      <Less />
                    </span>
                  </button>
                </div>
              ) : (
                <Link
                  onClick={(e) => {
                    e.stopPropagation();
                    closeMainMobileMenu();
                    setIsOpen(false);
                  }}
                  className="block w-full h-full lg:px-4 px-2 text-sm sm:text-reg lg:text-lg"
                  href={`${m.models.length > 1
                    ? m.sub_menu_url + "/" + getCategory(m.category)
                    : m.sub_menu_url +
                    "/" +
                    getCategory(m.category) +
                    "/" +
                    m.models[0].title
                    }`}
                >
                  {m.farsi}
                </Link>
              )}
            </div>

            {m.models.length > 1 ? (
              <span className="pointer-events-none hidden invisible lg:block lg:visible mx-1 w-2 h-2 absolute top-[50%] translate-y-[-50%] left-2.5 z-40">
                <Left />
              </span>
            ) : null}

            {/* details sub menu */}
            {m.models.length > 1 ? (
              <div className="lg:animate-none">
                <ul id={`product-details-${m.id}`} className={`relative right-auto top-auto z-140 max-h-none w-full overflow-hidden
                  animate-fade-in-scale porduct-details mb-1 rounded-sm border-b border-slate-300 bg-white/95 px-2 drop-shadow backdrop-blur-md
                  hidden invisible lg:absolute lg:top-0 lg:-left-70 lg:z-100 lg:mb-2 lg:max-h-none lg:w-70 lg:overflow-hidden lg:rounded-md lg:border lg:px-0 lg:shadow-md lg:animate-fade-in-right lg:group-hover/productrow:block lg:group-hover/productrow:visible lg:group-focus-within/productrow:block lg:group-focus-within/productrow:visible`}>
                  {sortBy(m.models, ["id"]).map((model: any) => {
                    return (
                      <li
                        key={model.id}
                        className={`${model.sub_category == "" ? "hidden" : "block"
                          } border-b border-slate-200 py-[0.15rem] sm:py-1 hover:block w-full bg-white hover:bg-slate-100`}
                      >
                        <Link
                          onClick={() => {
                            closeMainMobileMenu();
                            setIsOpen(false);
                          }}
                          href={`${m.sub_menu_url}/${getCategory(m.category)}/${model.title
                            }`}
                          className={`leading-normal block w-full h-full px-2 text-xs sm:text-reg lg:text-lg font-normal hover:text-blue-500`}
                        // dangerouslySetInnerHTML={{
                        //   __html: model.sub_category,
                        // }}
                        >
                          <span className="p-0 m-0">{model.sub_category}</span>
                          {model.menu_note ? (
                            <span className="text-xm lg:text-sm text-[#FA461E] p-0 m-0">
                              {" "}
                              ({model.title}){" "}
                            </span>
                          ) : null}

                          {/* <p className="text-xm sm:text-sm text-[#FA461E] p-0 m-0">
                            {model.title}
                          </p> */}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              ""
            )}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default MenuItemAndSubmenu;
