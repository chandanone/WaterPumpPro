Why Prisma–React Typing Problems Happen

Prisma returns strict database-accurate types like:

number | null

JsonValue

Date

optional fields

nullable fields

React UI often expects:

number | undefined

plain JS objects instead of JsonValue

serialized strings instead of Date

required values

→ This mismatch leads to TypeScript errors even though runtime works.

🔥 Issue #1 — null vs undefined
Prisma
b2bPrice Float?

Prisma generates:

b2bPrice: number | null

Your UI expected
b2bPrice?: number // means number | undefined

❌ TypeScript error
Type 'number | null' is not assignable to type 'number | undefined'

✅ Fix (Best)

Match Prisma

b2bPrice: number | null;

✅ Or Normalize Before Passing to UI
b2bPrice: product.b2bPrice ?? undefined

⭐ Best Practice

👉 Don’t manually write Product interfaces
Use Prisma’s generated type:

import type { Product } from "@prisma/client";

🔥 Issue #2 — JsonValue not assignable to object

Prisma JSON field:

specifications Json?

Returns:

specifications: Prisma.JsonValue | null

React code expects:

Record<string, any>

❌ Error
JsonValue is not assignable to Record<string, any>

Why?

Because JsonValue can also be:

string

number

boolean

null

array

✅ Fix Option A — Proper Typed JSON

If you know shape:

type Specs = {
hp: string;
voltage: string;
phase: string;
}

specifications: Specs | null;

Convert safely:

const specs = product.specifications as Specs | null;

✅ Fix Option B — Allow JSON
import type { Prisma } from "@prisma/client";
specifications: Prisma.JsonValue | null;

🔥 Issue #3 — Async + Client Component Typing

Server Components can be async.
Client Components cannot.

If you do:

"use client";

export default async function ProductsPage() {
const products = await prisma.product.findMany();
}

❌ You get:

<ProductsPage> is an async Client Component

✅ Fix

Make page server component (async allowed)

export default async function ProductsPage() {
const products = await prisma.product.findMany();
return <ProductGrid products={products} />
}

And make UI components client:

"use client";
export default function ProductGrid() { ... }

🔥 Issue #4 — Passing Functions to Server Components

You saw this error:

Event handlers cannot be passed to Client Component props

Meaning:

Server Component renders

You pass callback

React cannot serialize functions to browser

Example error code:

<ProductFilter onFilterChange={() => {...}} />

✅ Fix — Move interaction to client boundary

Server component:

import ProductClient from "./ProductClient";

export default async function ProductsPage() {
const products = await prisma.product.findMany();
return <ProductClient products={products} />;
}

Client wrapper:

"use client";
export default function ProductClient({ products }) {
const [filters, setFilters] = useState({});
return (
<>
<ProductFilter onFilterChange={setFilters} />
<ProductGrid products={products} />
</>
)
}

Now functions stay client-side 👍

🔥 Issue #5 — Date Fields in Client Components

Prisma returns actual Date objects.

Client components receive JSON (serialized)
So Next.js converts Date → string.

If your UI expects:

createdAt: Date

But receives:

string

You get runtime bugs.

✅ Fix

Convert in client:

createdAt: new Date(product.createdAt)

or always type as string in UI layers.

🔥 Issue #6 — Selecting Auto-Tight Types

If you only fetch specific fields but still use full Product type:

const products = await prisma.product.findMany({
select: { id: true, name: true }
});

But you type:

Product[]

❌ Boom — Type mismatch.

✅ Fix

Use Prisma validator

const products = await prisma.product.findMany(
Prisma.validator<Prisma.ProductFindManyArgs>()({
select: { id: true, name: true }
})
);

OR infer type from Prisma result

const products = await prisma.product.findMany();
type ProductType = typeof products[number];

🚀 Golden Best Practices (Production Proven)
✅ 1️⃣ Always import Prisma-generated types
import type { Product } from "@prisma/client";

✅ 2️⃣ Keep DB types separate from UI-friendly types

Create:

DB type (Prisma)

UI type (processed)

✅ 3️⃣ Normalize null/undefined early

Unify:

all pricing

optional fields

✅ 4️⃣ Use Client Boundaries

Server = data + heavy processing
Client = interactivity only

✅ 5️⃣ Use Zod if transforming data

Prevents runtime bugs.

🎁 Simple Template Architecture
app/products/page.tsx <-- Server
components/ProductClient.tsx <-- Client
components/ProductGrid.tsx <-- Client
lib/types.ts <-- Shared safe UI types

🎯 Summary

Most Prisma–React typing bugs come from:
1️⃣ null vs undefined
2️⃣ JsonValue mismatch
3️⃣ async Client components
4️⃣ function props crossing server boundary
5️⃣ Date serialization
6️⃣ select() mismatching Product type

Fix by:

Using Prisma types

Normalizing structure

Correct server/client boundaries
