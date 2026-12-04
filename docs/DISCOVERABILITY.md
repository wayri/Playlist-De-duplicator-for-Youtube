# Discoverability audit — 5 December 2026

## Observed state

The public [Chrome Web Store listing](https://chromewebstore.google.com/detail/playlist-deduper-for-yout/gljlcpejifgfjkehhebekclcgoemggna) identifies v1.3.1, updated 2 November 2026. Public search returns that listing for targeted queries. This establishes that it is published and findable; it does not establish its position in a user's personalized/localized Google results. Store user counts vary between crawls, so this audit does not treat them as exact analytics.

GitHub's default branch still had v1.3.0 documentation saying Store publication was pending, no homepage and no topics. PR #1 remains a draft containing v1.3.1 source; the latest public GitHub release remains v1.3.0. Store approval does not prove that the GitHub draft's runtime bytes exactly match the uploaded package. Reconcile the released source before the next package submission rather than claiming an audit of installed Store bytes.

## Changes applied to the public repository

- README directly links the confirmed live Chrome listing and accurately distinguishes it from the GitHub/offline baseline.
- Intro and FAQ explain duplicate video removal, exact-ID matching, first/last retention, editable playlist requirements and regular YouTube versus YouTube Music.
- Repository description uses the user's task language, homepage points to the Store, and focused YouTube/playlist/duplicate-removal topics are present. The repository was not renamed.
- The confirmed main CI failure was a non-executable Bash packaging script; the workflow now calls Bash explicitly.

## Candidate listing improvements

The v1.3.2 manifest proposes **Playlist Deduper: YouTube Duplicate Remover** (43 characters), retaining the brand while making the purpose explicit. The 124-character summary begins “Remove duplicate videos from YouTube playlists.” These changes are prepared in source, not claimed to be live Store metadata. The detailed listing should start with the same clear task, describe the three-step workflow and required editable playlist, then permissions/privacy and compatibility limits. Avoid repetitive keyword lists and unsupported performance, rating or user-count claims.

Google documents title/summary/description quality and listing metadata as discovery inputs. This supports improving the wording, but it does not guarantee a Google rank, Store rank or index refresh date. Source: [listing guidance](https://developer.chrome.com/docs/webstore/best-listing), [discovery guidance](https://developer.chrome.com/docs/webstore/discovery).

## Next priorities

1. Finish the release/source reconciliation and current browser regression; publish a version-matched Firefox listing once tested and signed. Add its actual URL alongside Chrome.
2. Produce a short real walkthrough of scan, first/last selection and confirmation on a disposable playlist. Match screenshots/video to the shipping version and label sample data. Do not use store approval as evidence of deletion correctness.
3. If a product homepage is added, give it one useful guide titled “How to remove duplicate videos from a YouTube playlist”, direct Chrome/Firefox install links, screenshots, privacy and troubleshooting. Set it as the Store homepage and request indexing only after ownership verification. No site or Search Console access has been created in this change.
4. Share a concise demonstration in relevant communities where promotion is permitted. No posts, outreach or review requests have been sent. Ask actual users for honest feedback; never manufacture or incentivize positive ratings.
5. Compare dashboard impressions, detail views and installs before and after listing changes over a consistent 2–4 week window. Measure actual Store analytics and search queries over time where available, rather than extension telemetry. Record a fixed set of queries and locale; do not mistake one search snapshot for a rank trend. Rankings and indexing dates cannot be guaranteed.

## Product priorities after the small update

The candidate adds copying selected duplicate-video links and clipboard error recovery. Next consider explicit “Select visible” behavior when search hides selected groups, actionable local diagnostics, and localized removal labels verified against actual YouTube menus. Preserve exact IDs and refusal of uncertain deletion. Fuzzy music/reupload matching, general playlist bulk management and promised undo without a verified restoration path would expand risk and scope.
