# Chrome Web Store Publishing Plan

The Chrome Web Store publicly lists v1.3.1 (updated 2 November 2026). This branch prepares v1.3.2; its source, metadata and Firefox support have not been submitted. See `STORE_LISTING.md` for candidate copy, privacy disclosures, URLs and reviewer notes, and `docs/FIREFOX.md` for the additional Firefox signing/review gates.

1. Complete `TEST_PLAN.md` on the exact release commit, including a disposable editable playlist and current Chrome/English YouTube UI. Record real results; live Chrome regression is pending until performed.
2. Follow `docs/RELEASING.md` to validate, package and manually dispatch the GitHub release only after the final head is validated. Retain the exact Store ZIP and source commit.
3. Review listing, permissions, locally processed page content, clipboard/CSV behavior, and no remote code against the current Dashboard. Confirm public support and privacy URLs and publisher contact details.
4. Review the assets in `store-assets/README.md` and current Store requirements. Upload the Store ZIP as a draft, resolve validation warnings and complete listing, privacy and distribution sections before submitting.
5. After approval, monitor support and retest when YouTube changes its interface.
