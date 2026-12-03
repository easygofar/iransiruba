import Link from "next/link";
import { getCategory } from "../../utils/functions";
import { Left } from "./menu/signs";

interface Props {
  category: string;
  sub_menu_url: string;
  farsi: string;
  handleProductMouseOver: (e: any) => void;
}

function MobileSubMenuHeadLink({
  category,
  sub_menu_url,
  farsi,
  handleProductMouseOver,
}: Props) {
  return (
    <Link
      href={`${sub_menu_url}/${getCategory(category)}`}
      className="flex items-center   justify-between w-full min-w-0 h-full hover:text-blue-500 hover:underline hover:transition-all duration-300"
      onClick={(e) => {
        handleProductMouseOver(e);
      }}
    >
      <span className="min-w-0">{farsi}</span>
      <span className="icon more md:hidden fle shrink-0 mx-1 pointer-events-none">
        <Left />
      </span>
    </Link>
  );
}

export default MobileSubMenuHeadLink;
