"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
// import _ from "lodash";
import MenuItemAndSubmenu from "./menuItemAndSubmenu";

import { machines, siruba_menu } from "../data/machines";
// import { siruba_menu } from "../data/machines";
import logoImage from "../../public/siruba-logo-farsi.gif";
import { Bars, Close } from "../components/menu/signs";

const MenuResponsive = () => {
  const [isOpen, setIsOpen] = useState(false); // this toggles icon for mobile menu
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const [productSubMenus, setProductSubMenus] = useState(null as any);
  const menuElement = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const pathName = usePathname();

  // const machines = getData();

  useEffect(() => {
    if (pathName.includes("products")) setBottomBar(1);
    else if (pathName.includes("history") || pathName.includes("introduction"))
      setBottomBar(2);
    else if (pathName.includes("downloads")) setBottomBar(3);
    else if (pathName.includes("customercare")) setBottomBar(4);
    else if (pathName.includes("contact")) setBottomBar(5);
    else setBottomBar(0);
  }, [pathName]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const syncMenuMode = () => {
      const isMobile = !media.matches;
      setIsMobileMenu(isMobile);
      setIsOpen(false);
      if (media.matches) {
        menuElement.current?.classList.remove("hidden", "invisible");
        menuElement.current?.classList.add("visible");
      } else {
        menuElement.current?.classList.add("hidden", "invisible");
        closeAllSubMenus();
      }
    };
    syncMenuMode();
    media.addEventListener("change", syncMenuMode);
    return () => media.removeEventListener("change", syncMenuMode);
  }, []);

  const handleRoute = (url: string) => {
    router.replace(url);
  };

  const setBottomBar = (childNumber: number) => {
    const barElement = menuElement.current?.querySelectorAll(
      "#bar"
    )[0] as HTMLLIElement;
    const menuButtons: any[] = [];
    // get all the children elements of the main menu

    if (!menuElement.current) return;

    const children = [...menuElement.current.children];
    //get main menu <li> elements, excluding the <spans>
    Object.keys(children).forEach((key: any) => {
      const child = children[key];
      if (!child.id) menuButtons.push(child); // <span>s have id attribute, so choose non id elements
    });
    // set the bottom red bar position and width
    if (!barElement) return;

    barElement.style.left = menuButtons[childNumber].offsetLeft + "px";
    barElement.style.width = menuButtons[childNumber].clientWidth + "px";
  };

  const closeMainMobileMenu = () => {
    if (isMobileMenu) {
      menuElement.current?.classList.add("invisible");
      menuElement.current?.classList.remove("visible");
      menuElement.current?.classList.remove("block");
      menuElement.current?.classList.add("hidden");
      setIsOpen(false);
    }
  };

  const openMainMobileMenu = () => {
    menuElement.current?.classList.remove("invisible");
    menuElement.current?.classList.add("visible");
    menuElement.current?.classList.remove("hidden");
    menuElement.current?.classList.add("block");
  };
  // closeProductMenu = ()=>{}
  const toggleMobileMenu = () => {
    if (!isOpen) {
      openMainMobileMenu();
      setIsOpen(true);
    } else {
      closeMainMobileMenu();
      setIsOpen(false);
    }
    unhideMainMenuButtons();
    closeAllSubMenus();
    setIsMobileMenu(true);
  };

  const handleOnHoverMainMenu = (e: any) => {
    e.stopPropagation();
    const barElement = menuElement.current?.querySelectorAll("#bar")[0];
    const scrElement = menuElement.current?.querySelectorAll(
      "#screen"
    )[0] as HTMLLinkElement;

    const left = e.target.offsetLeft;
    const width = e.target.clientWidth;
    scrElement.style.left = left + "px";
    scrElement.style.width = width + "px";
    closeAllSubMenus();
  };

  const unhideMainMenuButtons = () => {
    const parentButtons =
      menuElement.current?.querySelectorAll(".parent-button");

    if (!parentButtons) return;
    parentButtons.forEach((pButton: any) => {
      pButton.classList.remove("hidden");
      pButton.classList.add("block");
    });
  };

  const closeProductDetailSubMenus = (e: any) => {
    e.stopPropagation();
    e.preventDefault();
    const iconsMore = menuElement.current?.querySelectorAll(".icon.more");
    const iconsLess = menuElement.current?.querySelectorAll(".icon.less");
    const porduct_details =
      menuElement.current?.querySelectorAll(".porduct-details");

    if (!porduct_details) return;
    menuElement.current
      ?.querySelectorAll(".mobile-submenu-selected")
      .forEach((item) => item.classList.remove("mobile-submenu-selected", "bg-slate-200", "!bg-slate-200", "bg-slate-300", "!bg-slate-300"));
    menuElement.current
      ?.querySelectorAll(".product-category-selected")
      .forEach((item) => item.classList.remove("product-category-selected", "bg-slate-100", "!bg-slate-100", "bg-slate-300", "!bg-slate-300"));
    porduct_details.forEach((submenu: any) => {
      submenu.classList.add("hidden");
      submenu.classList.remove("block", "visible");
      submenu.classList.add("invisible");
      submenu.style.removeProperty("top");
      submenu.style.removeProperty("max-height");
    });

    menuElement.current
      ?.querySelectorAll(".product-details-toggle")
      .forEach((button) => button.setAttribute("aria-expanded", "false"));

    if (!iconsMore) return;
    iconsMore.forEach((icon: any) => {
      icon.classList.remove("hidden");
    });

    if (!iconsLess) return;
    iconsLess.forEach((icon: any) => {
      icon.classList.add("hidden");
    });
    setProductSubMenus(null);
  };

  const closeProductSubMenus = () => {
    if (productSubMenus !== null) {
      productSubMenus.classList.remove("block");
      productSubMenus.classList.remove("visible");
      productSubMenus.classList.add("hidden");
      productSubMenus.classList.add("invisible");
      const iconsMore = menuElement.current?.querySelectorAll(".icon.more");
      const iconsLess = menuElement.current?.querySelectorAll(".icon.less");
      if (!iconsMore) return;
      iconsMore.forEach((icon: any) => {
        icon.classList.remove("hidden");
      });
      if (!iconsLess) return;
      iconsLess.forEach((icon: any) => {
        icon.classList.add("hidden");
      });
    }
  };

  const handleProductMouseOver = (e: any) => {
    e.stopPropagation();
    const target = e.currentTarget.closest("li");
    const productSubMenuElement = target.querySelector("ul");
    const icons = target.querySelectorAll(".icon");
    menuElement.current
      ?.querySelectorAll(".product-category-selected")
      .forEach((item) => item.classList.remove("product-category-selected", "bg-slate-100", "!bg-slate-100", "bg-slate-300", "!bg-slate-300"));
    closeProductSubMenus();
    if (productSubMenuElement !== null) {
      if (window.matchMedia("(max-width: 1023px)").matches) {
        target.classList.add("product-category-selected", "bg-slate-100", "!bg-slate-100");
        productSubMenuElement.style.removeProperty("top");
        productSubMenuElement.style.removeProperty("max-height");
      } else {
        productSubMenuElement.style.removeProperty("top");
        productSubMenuElement.style.removeProperty("max-height");
      }
      productSubMenuElement.classList.remove("hidden");
      productSubMenuElement.classList.remove("invisible");
      productSubMenuElement.classList.add("block");
      productSubMenuElement.classList.add("visible");
      icons[0].classList.add("hidden");
      icons[1].classList.remove("hidden");
      setProductSubMenus(productSubMenuElement);
    }
  };

  const toggleProductDetails = (e: any) => {
    e.stopPropagation();
    e.preventDefault();
    const target = e.currentTarget.closest("li");
    const productDetails = target?.querySelector(".porduct-details");
    if (!productDetails) return;

    const isOpen = !productDetails.classList.contains("hidden");
    closeProductDetailSubMenus(e);
    if (isOpen) return;

    if (window.matchMedia("(max-width: 1023px)").matches) {
      target.classList.add("product-category-selected", "bg-slate-100", "!bg-slate-100");
    }
    productDetails.classList.remove("hidden", "invisible");
    productDetails.classList.add("block", "visible");
    target
      .querySelectorAll(".product-details-toggle")
      .forEach((button: Element) => button.setAttribute("aria-expanded", "true"));
    target.querySelector(".icon.more")?.classList.add("hidden");
    target.querySelector(".icon.less")?.classList.remove("hidden");
  };

  const closeAllSubMenus = () => {
    const allSubMenus =
      menuElement.current?.querySelectorAll(".group-hover-block");
    allSubMenus?.forEach((submenu: any) => {
      submenu.classList.add("hidden", "!hidden");
    });
    menuElement.current
      ?.querySelectorAll(".mobile-submenu-selected")
      .forEach((item) => item.classList.remove("mobile-submenu-selected", "bg-slate-200", "!bg-slate-200", "bg-slate-300", "!bg-slate-300"));
    menuElement.current
      ?.querySelectorAll(".product-category-selected")
      .forEach((item) => item.classList.remove("product-category-selected", "bg-slate-100", "!bg-slate-100", "bg-slate-300", "!bg-slate-300"));

    const productDetails =
      menuElement.current?.querySelectorAll(".porduct-details");
    productDetails?.forEach((submenu: any) => {
      submenu.classList.add("hidden");
      submenu.classList.remove("block", "visible");
      submenu.classList.add("invisible");
      submenu.style.removeProperty("top");
      submenu.style.removeProperty("max-height");
    });

    const iconsMore = menuElement.current?.querySelectorAll(".icon.more");
    const iconsLess = menuElement.current?.querySelectorAll(".icon.less");
    iconsMore?.forEach((icon: any) => icon.classList.remove("hidden"));
    iconsLess?.forEach((icon: any) => icon.classList.add("hidden"));
  };

  const handleMenu = (e: any, level: string, childNumber?: number) => {
    e.stopPropagation();
    closeProductSubMenus();
    if (childNumber !== undefined && childNumber < 5) setBottomBar(childNumber);

    //sub menu item clicked. get sub menu and clear it. mobile and desktop
    if (level === "1") {
      const target = e.currentTarget.closest(".group-hover-block");
      target.classList.add("hidden");
      closeAllSubMenus();

      // if mobile then clear the main menu as well
      if (level === "1" && isMobileMenu) {
        const target = e.currentTarget.parentNode.parentNode.parentNode;
        target.classList.add("hidden");
      }
      setIsOpen(false); // toggle mobile menu icon back to bars
    }

    // main menu item clicked
    if (level === "0") {
      //get its sub menu and sibling sub menus
      const target = e.currentTarget.querySelector("ul");
      const allSiblingsInclusive: any = e.currentTarget.parentNode.children;
      let siblings = [];
      for (let i = 0; i < allSiblingsInclusive.length; i++) {
        if (allSiblingsInclusive[i] !== e.currentTarget) {
          siblings.push(allSiblingsInclusive[i]);
        }
      }
      siblings.forEach((sibling) => {
        const sib_submenu = sibling.querySelectorAll("ul")[0];
        // close sibling submenu anyway if it exists
        if (sib_submenu) {
          sib_submenu.classList.remove("block");
          sib_submenu.classList.add("hidden");
        }
      });

      // if there is a sub menu then toggle it
      if (target) {
        if ([...target.classList].find((att) => att === "hidden")) {
          siblings.forEach((sibling: any) =>
            sibling.classList.remove("mobile-submenu-selected", "bg-slate-200", "!bg-slate-200", "bg-slate-300", "!bg-slate-300")
          );
          target.classList.remove("!hidden");
          target.classList.remove("hidden");
          if (isMobileMenu) {
            e.currentTarget.classList.add("mobile-submenu-selected", "bg-slate-200", "!bg-slate-200");
          }
        } else {
          target.classList.add("hidden");
          target.classList.add("!hidden");
          e.currentTarget.classList.remove("mobile-submenu-selected", "bg-slate-200", "!bg-slate-200", "bg-slate-300", "!bg-slate-300");
        }
      }
    }
  };
  return (
    <header className="relative z-100 flex w-full min-w-0 items-center justify-between gap-2 py-4 md:py-8 xl:w-312.5">
      <nav
        aria-label="Primary Menu"
        className="relative z-110 flex min-w-0 flex-1 items-center select-none"
      >
        <button
          type="button"
          aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isOpen}
          className="relative z-120 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA461C] lg:hidden"
          onClick={toggleMobileMenu}
        >
          {isOpen ? <Close /> : <Bars />}
        </button>
        <ul
          ref={menuElement}
          className="absolute right-0 border border-slate-300 drop-shadow-xl top-[calc(100%+0.5rem)] z-110 flex w-[min(20rem,calc(100vw-2rem))] flex-col rounded-md bg-white shadow-lg invisible lg:flex lg:border-none lg:visible lg:static lg:z-auto lg:mx-2 lg:w-auto lg:translate-y-0 lg:flex-row lg:bg-transparent lg:shadow-none"
        >
          <li
            id="bar"
            className="h-0.5 bg-red-500 -bottom-2 absolute lg:block hidden transition-all duration-500"
          ></li>
          <li
            id="screen"
            className="group-hover:bg-red-500/25 rounded-lg h-15 min-w-20 left-0 top-0 absolute lg:block hidden transition-all duration-300"
          ></li>
          <li
            onClick={(e) => {
              handleMenu(e, "0", 0);
              handleRoute("/");
              {
                isMobileMenu ? closeMainMobileMenu() : "";
              }
            }}
            onMouseOver={handleOnHoverMainMenu}
            className={`relative border-slate-200 border-b bg-white lg:bg-transparent p-2 text-sm sm:text-reg lg:text-lg lg:border-none mx-1 sm:min-w-20 min-w-37.5 px-2 flex lg:justify-center justify-start items-center cursor-pointer`}
          >
            خانه
          </li>
          <MenuItemAndSubmenu
            menuMainName="محصولات"
            subUrl="products"
            menuData={machines}
            closeMainMobileMenu={closeMainMobileMenu}
            handleMenu={handleMenu}
            handleProductMouseOver={handleProductMouseOver}
            toggleProductDetails={toggleProductDetails}
            closeProductDetailSubMenus={closeProductDetailSubMenus}
            setIsOpen={setIsOpen}
          />

          <MenuItemAndSubmenu
            menuMainName="سیروبا"
            subUrl="/"
            menuData={siruba_menu}
            closeMainMobileMenu={closeMainMobileMenu}
            handleMenu={handleMenu}
            handleProductMouseOver={handleProductMouseOver}
            toggleProductDetails={toggleProductDetails}
            closeProductDetailSubMenus={closeProductDetailSubMenus}
            setIsOpen={setIsOpen}
          />

          <li
            onClick={(e) => {
              handleMenu(e, "0", 3);
              handleRoute("/downloads");
              {
                isMobileMenu ? closeMainMobileMenu() : "";
              }
            }}
            onMouseOver={handleOnHoverMainMenu}
            // className={`lger`}
            className={`group/menuitem relative flex-wrap border-slate-200 border-b bg-white lg:bg-transparent p-2 text-sm sm:text-reg lg:text-lg lg:border-none mx-1 sm:min-w-25 min-w-37.5 px-2 flex lg:justify-center justify-start items-center cursor-pointer`}
          >
            کاتالوگ‌ها
          </li>

          <li
            onClick={(e) => {
              handleMenu(e, "0", 4);
              handleRoute("/customercare");
              {
                isMobileMenu ? closeMainMobileMenu() : "";
              }
            }}
            onMouseOver={handleOnHoverMainMenu}
            // className={`lger`}
            className={`group/menuitem relative flex-wrap border-slate-200 border-b bg-white lg:bg-transparent p-2 text-sm sm:text-reg lg:text-lg lg:border-none mx-1 sm:min-w-25 min-w-37.5 px-2 flex lg:justify-center justify-start items-center cursor-pointer`}
          >
            پشتیبانی
          </li>

          <li
            onClick={(e) => {
              handleMenu(e, "0", 5);
              handleRoute("/contact/");
              {
                isMobileMenu ? closeMainMobileMenu() : "";
              }
            }}
            onMouseOver={handleOnHoverMainMenu}
            // className={`lger`}
            className={`group/menuitem relative flex-wrap border-slate-200 border-b bg-white lg:bg-transparent p-2 text-sm sm:text-reg lg:text-lg lg:border-none mx-1 sm:min-w-25 min-w-37.5 px-2 flex lg:justify-center justify-start items-center cursor-pointer`}

          >
            تماس
          </li>
        </ul>
      </nav>
      <div className="flex w-auto shrink-0 justify-end select-none md:w-[60%] md:py-0">
        <Link href="/">
          <Image
            src={logoImage}
            className="h-auto w-32 object-contain sm:w-45 md:w-62.5 lg:w-75"
            alt=" لوگوی نمایندگی انحصاری چرخ خیاطی های صنعتی سیروبا در ایران "
            priority={true}
          />
        </Link>
      </div>
    </header>
  );
};
export default MenuResponsive;
