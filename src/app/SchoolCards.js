import SchoolCard from "./SchoolCard";

async function getSchools() {
  const res = await fetch("http://localhost:3000/api/schools", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch schools");
  }

  return res.json();
}

export default async function SchoolCards() {
  const schools = await getSchools();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {schools.schools.map((school) => (
        <SchoolCard
          key={school.id}
          name={school.name}
          imageUrl={school.image}
          address={school.address}
          city={school.city}
        />
      ))}
    </div>
  );
}
