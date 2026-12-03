// import { machines } from "../data/machines";
import { getCategory } from "../../utils/functions";
import { BsFileEarmarkArrowDown } from "react-icons/bs";
import { IfResourceType } from "../../utils/types";
import { getData } from "../../lib";

const FileDownload = () => (
  <BsFileEarmarkArrowDown
    size={17}
    className="shrink-0 text-blue-600 transition-colors group-hover:text-[#FA461C]"
  />
);

interface Props {
  category: string;
  model?: string;
}

const DownloadResources = async ({ category, model }: Props) => {
  const machines = getData();

  const machine = machines.find(
    (machine) => getCategory(machine.category) === category
  );

  let resources: IfResourceType[] = [];
  if (model && machine) {
    const machineModel = machine.models.find((m: any) => m.title === model);
    if (machineModel) {
      const resource_id = machineModel.resource_id;
      // console.log("machine.id", machine.id);
      resources = machine.resources.filter((r: any) => r.id === resource_id);
    }
  } else if (machine) {
    resources = machine.resources;
  }

  return (
    <ul className="flex w-full flex-col gap-4 mt-4 drop-shadow-xl">
      {resources.map((resource: IfResourceType) => {
        const { id, title, downloads } = resource;
        return (
          <li
            key={id}
            className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <h3 className="w-full border-t-2 border-t-[#FA461C] border-b border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-bold text-slate-800 sm:text-reg">
              {title}
            </h3>
            <ul className="w-full divide-y divide-slate-100 p-2 text-sm sm:text-reg">
              {downloads.map((d) => (
                <li key={d.label} className="text-sm sm:text-reg">
                  <a
                    href={d.link}
                    className="group flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    download
                  >
                    <FileDownload />
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};

export default DownloadResources;
