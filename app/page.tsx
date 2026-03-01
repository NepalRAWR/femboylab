import Link from "next/link";
import * as Layout from "@/app/components";

export default function Home() {
  return (
    <Layout.Frame>
          <h1 className=" text-6xl font-bold">welcome to femboy lab OwO</h1>
          <p>expect 404s and todos</p>
          <img src="media/construction_entity.jpg" className="h-60" />
        </Layout.Frame>
  );
}
