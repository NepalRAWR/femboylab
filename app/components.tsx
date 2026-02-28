import Link from "next/link";
import {ReactNode} from 'react'


export function Frame({children}:{children: ReactNode} ) {
    return (
        <div className="flex min-h-screen justify-center bg-red-50">
            <div className="flex max-w-[50em] flex-col w- h-full justify-between pt-8 px-16 bg-purple-200">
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
            <main className="flex flex-1 flex-col justify-start">
                {children}
            </main>
            <footer className="flex  flex-col">alpha 0.0.2</footer>
        </div>
    </div>
    );
}