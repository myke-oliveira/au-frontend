interface Props {
  title: string,
  description: string,
  status: string
}

export default function HistoryTaskCard({ title, description, status }: Props) {
  return <div className="p-6 flex items-center justify-between bg-indigo-50/30">
    <div>
      <h4 className="font-bold text-gray-900">{title}</h4>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">{status}</span>
  </div>
}