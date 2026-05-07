import Image from "next/image";

interface PropsInterface {
  title: string;
  description: string;
  date: Date;
}

export default function TaskCard({ title, description, date }: PropsInterface) {
  return <div
    className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
    <h4 className="font-bold text-gray-800 mb-2">{title}</h4>
    <p className="text-gray-600 text-sm mb-4">{description}</p>
    <div className="flex items-center text-xs text-gray-400 font-medium">
      <Image src="calendar.svg" alt="" className="w-3.5 h-3.5 mr-1.5" width={0} height={0} />
      {date.toLocaleDateString()}
    </div>
  </div>
}