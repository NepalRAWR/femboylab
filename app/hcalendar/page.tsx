import Link from "next/link";
import * as Layout from "@/app/components"

function Day ({dayNumber} : {dayNumber:number}) {
    return (
        <div className="h-[7em] border-1 border-blue-500">
            <h1>{dayNumber}</h1>
            <p>lorem ipsum dolor sit amet</p>
        </div>
    )
}

export default function hcalendar() {
    return (
        <Layout.Frame>
                      <h1 className=" text-6xl font-bold">calendar of historical songs</h1>

            <div className="grid grid-cols-7 border-1 border-red-500">
                {Array.from({length:31}).map((_, index) =>(
                     <Day dayNumber={index} key={index}/>
                ))}
            </div>
        </Layout.Frame>

    );
}
