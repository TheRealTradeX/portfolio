# Visual Assets Manifest

Every committed product visual and where it came from. Raw captures stay
outside the repository. Every image was reviewed by eye at full size before
commit, and the page text of each capture was scanned for restricted names.

Data labels: **Fictional** means the application rendered data invented for
the capture. **Synthetic** means a real capture with its values and identities
replaced. **Anonymized** means a real capture with identifying details masked.
**None** means a public capture or the author's own data with nothing sensitive
visible.

## CORE (`public/work/core/`)

The workstation client ran in an isolated browser with a neutral demo initiative
and empty in-memory records. No private server, user profile, research archive
or market feed was connected. The application supplies its own import modal
backdrop. No screenshot was masked or retouched. The captures passed DOM,
visual and local OCR review. Lossless WebP conversion preserved the source pixels.

| File | Size | Data | Placement |
|---|---|---|---|
| `research-board.webp` | 1360×810 | Empty demo | Home, work, case study |
| `market-import.webp` | 1360×810 | Empty form | Case study |
| `study-setup.webp` | 1360×810 | Empty setup | Case study |

## ResolveOS (`public/work/resolveos/`)

The real staging build at commit `5e2d5cb`, served locally against a synthetic
backend, so no hosted environment or customer data was involved. Organization,
people, businesses, clients, amounts, and priority ranges are all invented.
Captured at 1440 by 960 at 2x, and phones at 393 by 852 at 3x. The model layer
is unconfigured, so nothing on these screens was written by a model.

| File | Dimensions | Data | Used in |
|---|---|---|---|
| `command-center.webp` | 2880×1920 | Fictional | Homepage, work index, case-study hero |
| `home.webp` | 2880×1920 | Fictional | Case study |
| `phone-home.webp` | 1179×2556 | Fictional | Homepage and index on phones, case study |
| `account-workspace.webp` | 2880×1920 | Fictional | Case study |
| `offer-desk.webp` | 2880×1920 | Fictional | Case study |
| `phone-portal.webp` | 1179×2556 | Fictional | Case study |
| `reports.webp` | 2880×1920 | Fictional | Case study |
| `ledger.webp` | 2880×1920 | Fictional, processor and bank feed simulated | Case study |
| `ask.webp` | 2880×1426 | Fictional, answer from the product's deterministic logic | Homepage, case study |

## RIVYX (`public/work/rivyx/`)

The real application at commit `de586c9`, run locally on an isolated stack with
the repository's fabricated Northwind Futures seed. The seed's dates were moved
seven weeks and the application clock set to match, so charts and risk tiers
show a coherent scenario. The demo firm's trading destination uses a neutral
label. Captured at 1440 by 960 at 2x, and phones at 393 by 852 at 3x.

| File | Dimensions | Data | Used in |
|---|---|---|---|
| `account-risk.webp` | 2880×1920 | Fictional | Homepage, work index, case-study hero |
| `trader-dashboard.webp` | 2880×1920 | Fictional | Case study |
| `phone-dashboard.webp` | 1179×2556 | Fictional | Homepage and index on phones, case study |
| `account-detail.webp` | 2880×1920 | Fictional | Case study |
| `trader-payouts.webp` | 2880×1920 | Fictional | Case study |
| `admin-payouts.webp` | 2880×1920 | Fictional | Case study |
| `diagnostics.webp` | 2880×1040 | Fictional, cropped to the firm snapshot and metering table | Case study |

## PLATE (`public/work/plate/`)

The app's Expo web export at commit `10fc704`, at 393 by 852 at 3x, with a
fictional household and a fictional store on the app's synthetic development
price table. No retailer data appears. Web builds use opaque fallbacks, so
native liquid-glass materials are not shown.

| File | Dimensions | Data | Used in |
|---|---|---|---|
| `welcome.webp` | 1179×2556 | None | Homepage, work index, case study |
| `plan.webp` | 1179×2556 | Fictional | Homepage, work index, case study |
| `recipe.webp` | 1179×2556 | Fictional | Homepage, work index, case study |
| `grocery.webp` | 1179×2556 | Fictional | Homepage, case study |
| `household.webp` | 1179×2556 | Fictional | Case study |
| `your-week.webp` | 1179×2556 | Fictional | Case study |
| `ready.webp` | 1179×2556 | Fictional | Case study |
| `plan-meals.webp` | 1179×2556 | Fictional | Case study |

## Velocity Platform (`public/work/velocity/`)

Captured before the production database was paused, so these cannot be retaken.

| File | Dimensions | Data | Used in |
|---|---|---|---|
| `command-center.webp` | 1600×775 | Synthetic | Homepage, work index, case-study hero |
| `trader-dashboard.webp` | 1600×797 | Anonymized, the author's account | Case study |
| `account-detail.webp` | 1600×795 | Anonymized, the author's account | Case study |
| `retention-intelligence.webp` | 1600×790 | Synthetic | Case study |
| `velocity-intelligence.webp` | 1600×792 | None, the author's account | Homepage, case study |
| `vi-pulse.webp` | 1600×787 | None, the author's account | Case study |

## velocityfunds.io (`public/work/velocityfunds-site/`)

| File | Dimensions | Data | Used in |
|---|---|---|---|
| `homepage-overview.webp` | 1600×1000 | None, public site | Case study |
| `product-story.webp` | 1600×1000 | None, public site | Case study |
| `mobile-experience.webp` | 780×1650 | None, public site | Case study |

## Retired

The original ResolveOS captures are no longer used. The Velocity Email Hub and
Trading Rules captures were retired because they showed tooling more than
product.

Alt text and captions live at the point of use. `src/data/content.test.ts`
checks that every project image exists with dimensions and real alt text.
