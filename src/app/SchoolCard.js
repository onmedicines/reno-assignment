import Image from "next/image";

export default function SchoolCard({ imageUrl, name, address, city }) {
  return (
    <div>
      <Image
        alt="school image"
        src={"/schoolImages/" + imageUrl}
        width={400}
        height={250}
      />
      <h1>{name}</h1>
      <p>{address}</p>
      <p>{city}</p>
    </div>
  );
}
