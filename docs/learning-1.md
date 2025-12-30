What You Tried to Build

A Products Page that:

fetches products from Prisma (Server work)

displays UI

has a Client Filter Component that needs interactivity

needs to pass onFilterChange() function

This mixes Server Components and Client Components.
And App Router has very strict rules about how that works.

❗ Core Concept: Server Components vs Client Components
1️⃣ Server Components (default in App Router)

Anything in app/ without "use client"
runs on server only.

They:

CAN be async

CAN fetch DB / Prisma

CANNOT have state, effects, event handlers

CANNOT pass functions to client components

2️⃣ Client Components

Files with "use client"

They:

run in browser

CAN have state (useState, useEffect, etc.)

CAN have event handlers (onClick, custom callbacks)

CANNOT be async components

CANNOT directly fetch from DB

🚨 The Two Errors Explained
❌ Error 1

When you added "use client" to the page:

<ProductsPage> is an async Client Component. Only Server Components can be async

Why?

Because:

export default async function ProductsPage()

"use client"
= 🚫 forbidden

Client components must render immediately
They cannot await DB calls.

So Next.js blocks it.

❌ Error 2

When you removed "use client":

Event handlers cannot be passed to Client Component props

This happened here:

<ProductFilter onFilterChange={(filters) => console.log(filters)} />

Why does Next.js reject this?

Because…

The page is a Server Component

ProductFilter is a Client Component

You are passing a function

Functions require serialization

Server → Client cannot serialize JS functions

So Next.js stops you

Server → Client props must be:

JSON

serializable (string, number, boolean, object, array)

Functions are NOT serializable
So they cannot cross the boundary.

This is fundamental App Router rule.

🧠 Key Rule to Remember

Server Components provide data

Client Components provide interactivity

They must be separated.

✅ Correct Architecture Pattern
✔ Keep Page as Server Component

Because it fetches Prisma data.

✔ Wrap UI logic inside a Client Component

Because it needs useState, filtering, event handlers.

This avoids passing functions across the boundary.

✅ Final Correct Structure
SERVER

app/products/page.tsx
(fetch DB + send data to client wrapper)

CLIENT

ProductsClient.tsx
(handle filtering + interactivity)

CLIENT

ProductFilter.tsx
(UI for filters)

✅ Why This Fix Works (The Theory)
Before ( ❌ Wrong Flow )

Server Page
⬇ passes function
Client Component

This breaks integrity rules.

After ( ✅ Correct Flow )

Server Page
⬇ passes data only
Client Component
⬇ handles UI + events internally

We moved interactivity under the client boundary.

No function travels from server → client anymore.
So Next.js is happy.

🎯 Alternative Valid Patterns (for knowledge)
Option 1 — Client Wrapper (what we used)

Best for local filtering.

Option 2 — URL Based Filters

Use:

useSearchParams()

Trigger server fetch based on URL.

This keeps filtering server-powered.

Option 3 — Server Actions

Form → submit → server filters → return UI

Option 4 — React Context Client Side

If UI heavy app — manage global filters in client state.

✅ Summary — in Plain English

Your page is async because it fetches from Prisma → must be Server Component

Server Components cannot send event handler functions to Client Components

Client Components cannot be async

Therefore:

Fetch data on Server

Move interactivity to Client Wrapper

Pass data not functions

Now everything aligns with App Router design.
