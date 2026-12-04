import Link from "next/link";
import Image from "next/image";
import { getHomeText } from "@/lib/homeCache";

export default async function Home() {
  const text = await getHomeText();

  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>{text.heading1}</h1>
      <p className="description"></p>
      <div className="card">
        <h2>{text.heading2}</h2>
        <p>{text.introduction}</p>
        <div className="homeCard">
          <div>
            <Link href={`/productsList`} className="link">
              <h3>{text.viewLink}</h3>
            </Link>
            <p>{text.viewParagraph}</p>
          </div>
          
          <div>
            <Image src="https://inventory1.b-cdn.net/homeImage1.jpg" alt="Laptop" width={150} height={100} className="homeImage"></Image>
          </div>
        </div>
        <div className="homeCard">
          <div>
            <Link href={`/addProduct`} className="link">
              <h3>{text.addLink}</h3>
            </Link>
            <p>{text.addParagraph}</p>
          </div>

          <div>
            <Image src="https://inventory1.b-cdn.net/homeImage2.jpg" alt="Inventory" width={150} height={100} className="homeImage"></Image>
          </div>
        </div>
      </div>
      <div style={{ height: "20px" }} />
    </section>
  );
}