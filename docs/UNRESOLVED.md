# Unresolved issues and decisions for review

1. **Dataset vs brief.** The page follows the reel's approved dataset (Xoxoday ×2, no Aviate), not the brief's preliminary table. See `docs/VERIFICATION.md`. Confirm the published reel shows the same six roles in this order. The reel caption was still marked "Draft" on 18 Dec.
2. **Aviate / Xoxoday CTO.** Likely the same vacancy but not confirmed. The card relies only on Xoxoday's own listing and does not mention Aviate.
3. **Company logos.** None used: no confirmation that using the employers' marks is appropriate. Cards use clean text company names.
4. **Real-device testing.** Tested in headless Chromium at 320/375/390/430/768/1440. Not tested in the actual Instagram in-app browser or in WebKit/Safari.
5. **Footer.** Uses the dark JazzHQ footer from the Buyer's Guide repo (Chennai's page uses a light footer). Only social profiles from the reference footers are linked. The logo is not linked to jazzhq.ai and Privacy/Terms are omitted, because no approved destinations exist. Trust badges and the AI-summary block were not carried over.
6. **Indexing.** `noindex,nofollow` until `NEXT_PUBLIC_ALLOW_INDEXING=true` is set.
7. **No social preview image.** Only title and description metadata. The Buyer's Guide preview image is for another product.
8. **Posting dates.** Xoxoday shows no posting date, so none is displayed. Wipro's page shows 12/2/26, while a search snippet suggested 21 Sep 2026. The card shows the employer's own date.
9. **Uniphore** also lists Chennai as an additional location. The card says Bangalore only, per the brief.
10. **Not deployed.** Vercel-ready, but no Vercel project has been created.
