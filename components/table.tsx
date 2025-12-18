import clsx from "clsx";

export function Table({ children }: { children: React.ReactNode }) {
    return (
        <div className="overflow-x-auto rounded-2xl border">
            <table className="min-w-full">
                {children}
            </table>
        </div>
    );
}

export function TableHeaderRow({ children, className, ...props }: {
    children: React.ReactNode;
    className?: string;
    [key: string]: any;
}) {
    return <tr className={clsx(
        "font-inter font-semibold text-base text-left leading-none tracking-normal text-[#92929D] bg-[#F8F9FB] font-semibold",
        className)}
        {...props}>
        {children}
    </tr>;
}

export function TableBodyRow({ children, className, ...props }: {
    children: React.ReactNode;
    className?: string;
    [key: string]: any;
}) {
    return <tr className={clsx("hover:bg-gray-50", className)}
        {...props}>
        {children}
    </tr>;
}

export function TableHeader({ children, className, ...props }: {
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
}) {
    return <th className={clsx("py-4 px-4", className)}
        {...props}>
        {children}
    </th>;
}

export function TableCell({ children, className, ...props }: {
    children: React.ReactNode;
    className?: string;
    [key: string]: any;
}) {
    return <td className={clsx("px-4 py-2", className)}
        {...props}>
        {children}
    </td>;
}