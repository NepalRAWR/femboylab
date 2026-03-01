import Link from "next/link";
import * as Layout from "@/app/components"
import { ReactNode } from "react";
import Card from "@/app/hcalendar/cards"


function DayCard({ dayNumber, monthNumber, children }: { dayNumber: number, monthNumber: number, children: ReactNode }) {
    return (
        <div className="h-[7em]">
            <h1 className="text-center">{String(dayNumber).padStart(2, '0')}</h1>
            {children}
        </div>
    )
}

const date = new Date();
const todayDay = date.getDate()
const todayMonth = date.getMonth()+1

export default function hcalendar() {
    const leadingSpaces = [3, 6, 6, 2, 4, 0, 2, 5, 1, 3, 6, 1]
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    let calendar = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].map((days, month) =>
        Array.from({ length: 42 }).map((_, day) => (
            (day < leadingSpaces[month]) ? <div /> : ((day-leadingSpaces[month]+1 > days) ?<div/>:
            ((day-leadingSpaces[month]+1 ==todayDay) && (month+1 == todayMonth))?
                <div className="text-white font-bold outline-4 outline-red-500 border-red-500"><Card day={day-leadingSpaces[month]+1} month={month+1} /></div>:
                <Card day={day-leadingSpaces[month]+1} month={month+1} />
            ))));



    return (
        <div className="flex min-h-screen  w-screen min-w-[50em]   justify-center bg-black text-red-500 ">
            <div className="flex w-[50em]  flex-col  h-full justify-between bg-zinc-900">
                <Layout.DarkHeader />
                <main className=" flex flex-1 flex-col justify-start px-[1em]">
                        <h1 className=" text-[2.5em] font-bold">calendar of historical songs</h1>

                        {
                            calendar.map((entry, i) => (
                                <div className="">
                                    <div className=" grid grid-cols-7 text-center  pb-[1em]">
                                        <p className="col-span-7 text-[2em] tracking-[0.5em] font-mono">{monthNames[i]}</p>
                                        <p>Monday</p>
                                        <p>Tuesday</p>
                                        <p>Wednesday</p>
                                        <p>Thursday</p>
                                        <p>Friday</p>
                                        <p>Saturday</p>
                                        <p>Sunday</p>
                                    </div>
                                    <div className="border-t border-l [&>*]:border-b [&>*]:border-r  grid grid-cols-7">
                                        {entry.map((day, i) => day
                                        )}
                                    </div>
                                </div>))}
                    
                </main>
                <Layout.DarkFooter />
            </div>
        </div>

    );
}
