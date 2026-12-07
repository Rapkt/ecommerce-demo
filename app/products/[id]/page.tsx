import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getProductById } from "@/features/products/api";
import { getProductVariants } from "@/features/products/utils/variants";
import { ProductGallery } from "@/features/products/components/product-gallery";
import { ProductPurchasePanel } from "@/features/products/components/product-purchase-panel";
import type {Metadata} from "next";


export async function generateMetadata({
                                           params,
                                       }: PageProps<"/products/[id]">): Promise<Metadata> {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
        return { title: "Product Not Found" };
    }

    return {
        title: `${product.title} | Storefront`,
        description: product.description,
    };
}
export default async function ProductDetailPage({
                                                    params,
                                                }: PageProps<"/products/[id]">) {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    const variants = getProductVariants(product);

    return (
        <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8">
            <div>
                <Link
                    href="/products"
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                    ← Back to products
                </Link>
            </div>

            <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <ProductGallery
                    title={product.title}
                    images={product.images}
                    thumbnail={product.thumbnail}
                />
                <ProductPurchasePanel product={product} variants={variants} />
            </section>

            <section className="space-y-4 border-t pt-8">
                <h2 className="text-xl font-semibold">
                    Customer Reviews ({product.reviews.length})
                </h2>

                {product.reviews.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No reviews yet.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {product.reviews.map((review, index) => (
                            <Card key={`${review.reviewerEmail}-${index}`}>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {review.reviewerName}
                    </span>
                                        <span className="text-xs text-muted-foreground">
                      {review.rating} / 5
                    </span>
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                    {review.date.slice(0, 10)}
                  </span>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        {review.comment}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}