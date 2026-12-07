# Project rules

- Global portal shortcuts use the shared keyboard guard to avoid interrupting editable fields, composition, or handled events.
- Activity heatmap cells use design-system buttons and tooltips with a persistent selected-day readout so keyboard and touch users can inspect the same data as pointer users.
- Portal live search uses the unified projects table and a cancellable hook; obsolete searches must not restore results after clearing or closing the palette.
- Public admin shortcuts reuse the portal palette, while portal layouts own their instance to prevent duplicate dialogs and keyboard handlers.- ProgressiveImage isolates its own stacking context so overlays, scrims and badges placed beside it always render above the photo.

- Photo viewers use Radix modal dialogs for focus containment/restoration and shared gallery-keyboard navigation for image selection; native button activation remains intact.
- Unified project galleries use RLS-enforced, security-invoker transactions for full-order saves and image replacement, so failed saves cannot leave partial ordering or a mismatched cover; replacing an image preserves its ID, caption and position.
- The public AI project brief assistant runs in the project-brief-assistant edge function, reads the live services_full list for recommendations, and hands its brief to Contact via router state so visitors still submit through the validated leads form.
- Public image grids avoid clip-path reveal wrappers (they left photos hidden when the in-view trigger missed); use FadeUp around ProgressiveImage with a thumbWidth so resized variants load instead of originals.

- ProgressiveImage observes its rendered image load/cache state instead of creating eager probes, so native lazy loading is respected; project detail gallery results publish independently and asset warming is restricted to the matching public pages.
