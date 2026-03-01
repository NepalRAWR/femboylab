import { ReactNode } from "react";

export function GenericCard({ dayNumber, monthNumber, children }: { dayNumber: number, monthNumber: number, children: ReactNode }) {
    return (
        <div className="h-[9em]">
            <h1 className="text-left p-[0.2em]">{String(dayNumber).padStart(2, '0')}.</h1>
            {children}
        </div>
    )
}


const cards: Record<string, React.ComponentType> = {
    "7-28": ()=> (<GenericCard dayNumber={28} monthNumber={7}>Great War</GenericCard>),
    "9-1": ()=> (<GenericCard dayNumber={1} monthNumber={9}>WW2 -Europe-</GenericCard>),
    "7-31": () => (<GenericCard dayNumber={1} monthNumber={9}><p className="text-[0.85em]">Battle of Passchendaele</p></GenericCard>),
    "2-14": () => (<div className="bg-[url('/media/bismarck.png')] bg-[length:8em] bg-bottom-left h-[9em]">
            <h1 className="text-white text-left p-[0.2em]">14.02.1939</h1>
           <p className="text-white pt-[4.5em] text-[0.9em]">Bismarck (Ship) launched</p>
        </div>),

};

export default function Card({day, month}:{day:number, month:number}) {
    const CardComponent = cards[`${month}-${day}`];
    if (!CardComponent){return <GenericCard dayNumber={day} monthNumber={month}> </GenericCard>;}
    return <CardComponent/>
}