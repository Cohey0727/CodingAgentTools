/**
 * Session affinity — put the session ID on every request to a model whose
 * `compat.sendSessionAffinityHeaders` is on.
 *
 * pi leaves the ID out of any request with prompt caching off, which is how it
 * sends compaction and branch summaries. An endpoint that requires the ID
 * answers those with an error, so a session on one could never be compacted.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
	pi.on("before_provider_headers", (event, ctx) => {
		const compat = ctx.model?.compat as { sendSessionAffinityHeaders?: boolean } | undefined;
		if (!compat?.sendSessionAffinityHeaders) return;
		event.headers["x-session-affinity"] ??= ctx.sessionManager.getSessionId();
	});
}
