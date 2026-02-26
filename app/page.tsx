import Link from "next/link";

export default function Home() {
  return (
    <div className="flex h-screen justify-center bg-red-50">
      <div className="flex flex-col h-full justify-between pt-8 px-16 bg-purple-200">
        <header className="bg-purple-50">
          <ul className="flex flex-row justify-between">
            <li><Link href="/about">about</Link></li>
            <li><Link href="/ai">ai usage</Link></li>
            <li><Link href="/gallery">gallery</Link></li>
            <li><Link href="/femboys">femboys</Link></li>
            <li><Link href="/hcalendar">history calendar</Link></li>
            <li><Link href="/surprise">surprise</Link></li>
            
          </ul>
        </header>

        <main className="flex flex-col">
        <h1 className=" text-6xl font-bold">welcome to femboy lab OwO</h1>
        <p>expect 404s and todos</p>
        <img src="construction_entity.jpg" className="h-60"/>
        </main>
        <footer className="flex  flex-col">alpha 0.0.1</footer>
      </div>
    </div>
  );
}
