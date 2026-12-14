<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the site cursor as a native CSS image cursor with its hotspot aligned to the visible pointer tip, so clicks remain precise without a JavaScript overlay.
- Encode uploaded background footage as H.264 MP4 with faststart and baked-in fades, keeping looping playback compatible across browsers.
- Keep automatic opening playback in OpeningIntro after hydration with unmuted audio at full volume and no sound-activation button; browser autoplay rejection must not interrupt the animation.
- Keep opening-visit state in OpeningVisitProvider above the keyed route frame so home navigation does not restart the intro and SSR requests stay isolated.
- Render HotflixLogo text in Navbar on all paths, preserving the home link and consistent branding.
- Keep the featured catalog record's legacy ID stable while presenting its updated identity across catalog, details and playback, so existing links and saved-list entries remain valid.
- Use the uploaded featured cover pointer with a presentation-only brightness filter, preserving the original image.
- Share MeganPlayer between home and featured details, mounting the Vimeo iframe only after Assistir is clicked to preserve the existing playback window and avoid preloading external media.
- Use useMeganPlayback to mount and request container fullscreen synchronously in the click gesture; keep full-viewport playback as the fallback when fullscreen is denied.
- Load Vimeo SDK only in MeganPlayer's effect and use chromeless Vimeo with local playback controls, so settings and captions controls never appear.
- Keep ranking-specific locks and cover overrides in TopTenRow, using native disabled buttons instead of links for locked positions so pointer and keyboard activation cannot navigate without changing the rest of the catalog.
- Render the locked Top 10 slots from a fixed count instead of catalog records, so removing a title from the catalog cannot shrink the ranking row.
- Keep details-only cover overrides keyed by stable catalog ID in the title details route, falling back to the catalog image so ranking posters remain independent.
- Keep catalog IDs stable for saved lists and map public slugs separately; redirect legacy title slugs to their canonical URLs.
- TitlePreview attempts audible playback, falls back to muted playback on browser rejection, respects reduced motion and unmounts on completion to reveal the details cover.
- Gate TitlePreview with the current canonical title pathname; pause on cleanup and cancel delayed autoplay retries so departed pages cannot keep playing audio.

- Use compact navigation until the desktop header has room, and keep search outside the header flow on intermediate widths to prevent clipped profile controls.
- Hide catalog controls only on hover-capable devices and reveal them on keyboard focus, so touch and keyboard visitors can use the same actions.
