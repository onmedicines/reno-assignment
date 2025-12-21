import SchoolCard from "./SchoolCard";
import pool from "@/lib/db";

async function getSchools() {
  const [rows] = await pool.query("SELECT * FROM schools")
  if (!rows) {
    throw new Error("Failed to fetch schools");
  }

  return rows;
}

export default async function SchoolCards() {
  const schools = await getSchools();

  return schools?.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {schools.map((school) => (
        <SchoolCard
          key={school.id}
          name={school.name}
          imageUrl={school.image}
          address={school.address}
          city={school.city}
        />
      ))}
    </div>
  ) : (
    <div className="flex items-center justify-center min-h-[50vh]">
      <p className="text-gray-500 text-center">
        Seems like there are no schools yet. Add one to get started.
      </p>
    </div>
  );
}
