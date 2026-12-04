# Firefox desktop release preparation

The v1.3.2 source candidate prepares Firefox desktop support. No AMO listing, signed XPI, successful Firefox installation, or live YouTube test is claimed.

## Shared extension source

The same Manifest V3 source declares `activeTab`, `scripting` and `storage`, with no persistent host permission. Firefox MV3 supports the Promise-based `chrome` API calls used by this extension and the existing asynchronous message responses. The `browser_specific_settings.gecko` block supplies the stable proposed signing ID `playlist-deduper@wayri`, Firefox 140.0 minimum, and explicit `data_collection_permissions.required: ["none"]`. The ID becomes permanent once registered; check ownership/availability at AMO before the first signing. Android support is not enabled.

Chrome ignores the Gecko-specific block. No runtime polyfill, additional library or host permission is required by this initial assessment. This is source compatibility preparation, not browser-tested compatibility.

## Data and licensing

`none` describes the current absence of extension data transmission outside the browser: scan content remains in memory, preferences in local extension storage, and user-requested reports/links go to the clipboard or CSV. Cleanup invokes YouTube's own page controls and normal YouTube requests still occur. Explain these distinctions to Mozilla reviewers and reassess the declaration if data handling changes.

Use AMO's custom license option for **PolyForm Noncommercial 1.0.0** code. Retain **CC BY-NC 4.0** for documentation/original media and the existing notices. Firefox distribution does not require changing these licenses to MIT or another open-source license.

## Release gates

1. Confirm the current candidate source and matching package version; keep published v1.3.1 assets untouched. The existing Store ZIP layout has the root-level manifest needed by AMO. Matching v1.3.2 archives were built and independently checked on D: under the required reserve; installed-browser regression and signing are still pending.
2. Load this source temporarily using Firefox's `about:debugging` > This Firefox > Load Temporary Add-on > `manifest.json`. This can validate source before packaging; the available browser automation previously blocked internal browser pages, so manual assistance may be needed. Do not bypass that policy.
3. Test Firefox 140 ESR and current desktop Firefox plus Chrome: popup/layout and toolbar pinning; non-YouTube tabs; watch-to-playlist navigation and reopening; scan, selected links, clipboard rejection/CSV, preferences, cancellation/reopen, SPA navigation and stale scan rejection. On a disposable editable playlist test both keep modes, 3+ copies, selective groups and uneditable/ambiguous-menu refusal. Complete the relevant existing `TEST_PLAN.md` checks and record actual environment/results.
4. When drive reserves permit, package the exact tested source, independently inspect the ZIP, and submit it as a **listed** AMO add-on for discoverability. AMO accepts ZIPs without a new packaging dependency. Provide purpose, screenshots matching the version, privacy policy, custom license, and reviewer steps; never provide personal account credentials. A separate source upload is ordinarily unnecessary for this readable, unbundled code, but answer any reviewer request.
5. Mozilla signing is required for normal Firefox Release/Beta installation. Verify signed installation, consent and update behavior. Add an actual AMO URL to README only after one exists; mark pending review/public availability accurately.

## References

- [Mozilla: port a Chrome extension](https://extensionworkshop.com/documentation/develop/porting-a-google-chrome-extension/)
- [Mozilla: Gecko manifest metadata and data declaration](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings)
- [Mozilla: built-in data consent](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/)
- [Mozilla: packaging](https://extensionworkshop.com/documentation/publish/package-your-extension/)
- [Mozilla: signing and distribution](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/)
- [Mozilla: submission](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/)
