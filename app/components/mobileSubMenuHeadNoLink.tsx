import { Left } from "./menu/signs";

interface Props {
  farsi: string;
  handleProductMouseOver: (e: any) => void;
}

function MobileSubMenuHeadNoLink({ farsi, handleProductMouseOver }: Props) {
  return (
    <span
      className="flex items-center justify-between w-full min-w-0 h-full hover:transition-all duration-300"
      onClick={(e) => {
        handleProductMouseOver(e);
      }}
    >
      <span className="min-w-0">{farsi}</span>
      <span className="icon more md:hidden flex shrink-0 mx-1 pointer-events-none">
        <Left />
      </span>
    </span>
  );
}

export default MobileSubMenuHeadNoLink;
