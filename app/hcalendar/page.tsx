import Link from "next/link";
import * as Layout from "@/app/components"
import { ReactNode } from "react";

function DayCard({ dayNumber, monthNumber, children }: { dayNumber: number, monthNumber: number, children: ReactNode }) {
    return (
        <div className="h-[7em]">
            <h1 className="text-center">{String(dayNumber).padStart(2, '0')}</h1>
            {children}
        </div>
    )
}

export default function hcalendar() {
    const leadingSpaces = [3, 6, 6, 2, 4, 0, 2, 5, 1, 3, 6, 1]
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    let calendar = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].map((days, month) =>
        Array.from({ length: days + leadingSpaces[month] }).map((_, day) => (
            (day < leadingSpaces[month]) ? <div /> :
                <DayCard dayNumber={day + 1 - leadingSpaces[month]} monthNumber={month + 1} key={day}><p className="text-center">Empty</p></DayCard>
        )));



    return (
        <Layout.Frame>
            <div className="text-red-500 bg-black">
                <h1 className=" text-[2.5em] font-bold">calendar of historical songs</h1>

                {
                    calendar.map((entry, i) => (
                        <div >
                            <div className="bg-black grid grid-cols-7 text-center  pb-[1em]">
                                <p className="col-span-7 text-[2em] tracking-[0.5em] font-mono">{monthNames[i]}</p>
                                <p>Monday</p>
                                <p>Tuesday</p>
                                <p>Wednesday</p>
                                <p>Thursday</p>
                                <p>Friday</p>
                                <p>Saturday</p>
                                <p>Sunday</p>
                            </div>
                            <div className="grid grid-cols-7">
                                {entry.map((day, i) => day
                                )}
                            </div>
                        </div>))}
            </div>
        </Layout.Frame>

    );
}
