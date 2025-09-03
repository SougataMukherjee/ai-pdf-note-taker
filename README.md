## Run Application
terminal 1: npm run dev
terminal 2: npx convex dev
and for dbs table:  https://dashboard.convex.dev/t/sougata-mukherjee/ai-pdf-note-taker-75bb7/oceanic-dolphin-278/data?table=notes



### Architectural Flow
```

                ┌─────────────────────────┐
                │          User           │
                │ (Access via Browser)    │
                └─────────────┬───────────┘
                              │
                              ▼
                ┌─────────────────────────┐
                │Next.js + Tailwind UI    │
                │(UI, Page Actions)       │
                └───────┬────────┬────────┘
        (Sign In)       │        │(UI Actions)
            ┌───────────┘        └──────┐
            ▼                           ▼
┌──────────────────┐          ┌──────────────────┐
│      Clerk       │          │   Next.js API    │
│(Authentication)  │          │ (Axios Requests) │
└──────────┬───────┘          └────────┬─────────┘
           │                           │
           ▼                           │
┌──────────────────┐                   ▼
│   Convex Storage │          ┌──────────────────┐
│(Store Uploaded PDF)│          │    Convex DB     │
└──────────┬───────┘          │ (Store Metadata, │
           │                  │    Notes)        │
           │                  └────────┬─────────┘
           ▼                           │
┌──────────────────┐                   ▼
│      LangChain   │          ┌──────────────────┐
│(Query, Retrieve) │          │     PayPal       │
└──────────┬───────┘          │(Payments)        │
           │                  └──────────────────┘
           ▼
┌──────────────────┐
│  Google Gemini   │
│(AI Model)        │
└──────────────────┘
```
