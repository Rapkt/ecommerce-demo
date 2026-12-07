import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailLoading() {
    return (
        <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8">
            <Skeleton className="h-8 w-36" />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-4">
                    <Skeleton className="aspect-square w-full rounded-lg" />
                    <div className="flex gap-2">
                        <Skeleton className="h-20 w-20 rounded-md" />
                        <Skeleton className="h-20 w-20 rounded-md" />
                        <Skeleton className="h-20 w-20 rounded-md" />
                    </div>
                </div>

                <div className="space-y-4">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-9 w-3/4" />
                    <Skeleton className="h-8 w-28" />
                    <Skeleton className="h-20 w-full" />
                    <div className="grid grid-cols-3 gap-2">
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                </div>
            </div>
        </main>
    );
}