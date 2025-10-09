import { Fragment, useState, type ReactNode } from "react";

interface HorizontalScrollProps {
    items: ReactNode[]; // array of elements to scroll
    names: string[]; // names of the bottom navigation bar
    hideAt?: "md" | "lg";
}

export default function HorizontalScroll({ items, names, hideAt = "md" }: HorizontalScrollProps) {
    const [current, setCurrent] = useState(0);

    return (
        <div className="flex-1 flex flex-col w-full overflow-hidden">
            {/* Scrollable container */}
            <div className="flex flex-1 transition-transform duration-300" style={{ transform: `translateX(-${current * 100}%)` }}>
                {items.map((item, idx) => (
                    <Fragment key={idx}>{item}</Fragment>
                ))}
            </div>

            {/* Navigation buttons (mobile-friendly) */}
            <div className={`flex ${hideAt === "md" ? "md:hidden" : "lg:hidden"}`}>
                {names.map((name, idx) => (
                    <button key={idx} type="button" className={`uppercase w-full py-2 cursor-pointer hover:bg-retro-green ${current === idx ? "bg-retro-green/40" : ""}`} onClick={() => setCurrent(idx)}>
                        {name}
                    </button>
                ))}
            </div>
        </div>
    );
}
