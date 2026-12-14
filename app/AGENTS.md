# Application

- Follow [the architecture guide](../docs/ARCHITECTURE.md). Keep one stable record ID across the atlas, dossiers and Timeline. A display label, map coordinate or generated cell is never a replacement identity.
- Before changing `ChapterArchiveData`, `archive-data.ts` or any shared field, trace consumers through [storage](../storage/AGENTS.md), [API](api/AGENTS.md) and [canon rules](../docs/CANON.md). Keep unrelated records intact. Cover concurrent saves and permission failures.
- Use [Universe Engine guidance](../docs/UNIVERSE_ENGINE.md) for generators, simulations, trade and the Relay. Use [rendering guidance](../docs/RENDERING.md) for globe, chart, shaders and workers. Separate previews from reviewed data.
- Keep sign-in, guest access, active Admin Mode and server-side authorization intact until their replacements are separately implemented. Use English copy and preserve authored proper names.
