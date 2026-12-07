import { Skeleton } from "@/components/ui/skeleton";

export default function CartLoading() {
    return (
        <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
            <Skeleton className="h-9 w-40" />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="h-28 w-full rounded-lg" />
                    ))}
                </div>
                <Skeleton className="h-60 w-full rounded-lg" />
            </div>
        </main>
    );
}