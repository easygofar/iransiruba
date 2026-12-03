"use client";

import Image from "next/image";
import { IfInfoType } from "../../utils/types";

interface Props {
  info: IfInfoType[];
}

const InfoTable = ({ info }: Props) => {
  const tableInfo: IfInfoType[] = info ?? [];

  return (
    <div className="relative overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm text-slate-800 sm:text-base">
          <tbody>
            {tableInfo.map((item) => {
              let cellValue = <span>{item.value}</span>;
              if (item.value.endsWith(".png") || item.value.endsWith(".jpg"))
                cellValue = (
                  <Image
                    src={`/images/stitches/${item.value}`}
                    alt="طرح دوخت چرخ خیاطی صنعتی سیروبا"
                    width={281}
                    height={133}
                  />
                );
              return (
                <tr
                  key={item.id}
                  className="border-b border-slate-200 transition-colors odd:bg-white even:bg-slate-50/60 hover:bg-blue-50/70 last:border-b-0"
                >
                  <td className="w-2/5 sm:w-1/3 border-l border-slate-200 bg-slate-50/80 px-4 py-3 text-left font-medium text-slate-600 sm:px-5">
                    {item.label}
                  </td>
                  <td className="px-4 py-3 text-right leading-relaxed text-slate-800 sm:px-5">
                    {cellValue}
                  </td>
                </tr>
              );
            })}
          </tbody>
      </table>
    </div>
  );
};

export default InfoTable;
