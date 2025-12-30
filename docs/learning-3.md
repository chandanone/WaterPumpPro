Next.js Make Params a Promise?

Because:

1️⃣ Next.js is moving toward fully async routing
2️⃣ Route segments can now be resolved lazily / streamed
3️⃣ Works better with:

Edge runtime

Server Components

Route Groups

Parallel routes

So params sometimes must be awaited.

This warning is educating you that:

Dynamic route data may not always be instantly available

```
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;   // ⬅️ This is the key

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) notFound();
}

```
