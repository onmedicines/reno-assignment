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
    <>
      {schools.schools.map((school) => (
        <SchoolCard
          key={school.id}
          name={school.name}
          imageUrl={school.image}
          address={school.address}
          city={school.city}
        />
      ))}
    </>
  );
}
