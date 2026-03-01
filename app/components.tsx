import Link from "next/link";
import { ReactNode } from 'react'
import * as globalConst from "@/app/constants"

export function Frame({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen w-screen min-w-[50em] justify-center bg-red-50">
            <div className="flex w-[50em]  flex-col w- h-full justify-between  bg-purple-200">
                <DarkHeader />
                <main className="flex flex-1 flex-col justify-start ">
                    {children}
                </main>
                <footer className="flex  flex-col">{globalConst.VERSION_NUMBER}</footer>
            </div>
        </div>
    );
}
export function DarkHeader() {
    return (

        <header className="pl-[2em] pr-[2em] py-[1em] border-b-1">
            <ul className="flex flex-row items-end justify-between">
                <li>
                    <Link href="/">
                    <div className="flex flex-col">
                        <img src="media/boykisser.png" className=" max-h-[3em] object-contain" />
                        <p>home</p>
                    </div>
                    </Link>
                </li>
                <li><Link href="/about">about</Link></li>
                <li><Link href="/ai">ai usage</Link></li>
                <li><Link href="/gallery">gallery</Link></li>
                <li><Link href="/femboys">femboys</Link></li>
                <li>
                    <Link href="/hcalendar">
                    <div className="flex flex-col">
                        <img src="media/schroedinger.png" className="max-h-[3em] object-contain" />
                        <p>history calendar</p>
                    </div>
                    </Link>
                </li>
                <li><Link href="/surprise">surprise</Link></li>
            </ul>
        </header>

    );
}
export function DarkFooter() {
    return (
        <footer className="pl-[2em] pt-[2em] h-[5em] flex flex-col">{globalConst.VERSION_NUMBER}</footer>
    );
}