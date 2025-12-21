import Image from "next/image";

export default function SchoolCard({ imageUrl, name, address, city }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200 hover:shadow-xl hover:shadow-gray-300/50 transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      <div className="relative overflow-hidden">
        <Image
          alt="school image"
          src={"/schoolImages/" + imageUrl}
          width={400}
          height={250}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <h2 className="text-base font-bold text-gray-900 mb-2 line-clamp-1">
          {name}
        </h2>
        <div className="flex items-start gap-2 text-gray-500 mb-1">
          <p className="text-sm line-clamp-2">{address}</p>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
            {city}
          </span>
        </div>
      </div>
    </div>
  );
}
