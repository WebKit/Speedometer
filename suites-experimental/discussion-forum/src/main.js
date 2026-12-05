import "./styles.css";
import { createForumData } from "./data/generate.js";
import { ForumServer } from "./server/server.js";
import { defineElements } from "./client/define.js";
import { createLocale } from "./client/core/format.js";
import { parseFragment } from "./client/core/partials.js";
import { services } from "./client/core/services.js";
import { Telemetry } from "./client/core/telemetry.js";
import { ViewportService } from "./client/core/viewport.js";

const data = createForumData();
const server = new ForumServer(data);
server.prerender();

services.server = server;
services.viewport = new ViewportService();
services.telemetry = new Telemetry({ app: "threadline-web", release: "2026.01.15", viewer: "anonymous" });
services.locale = createLocale("en-US");
services.session = { loggedIn: false, votes: new Map(), joined: new Set() };
services.experiments = { voteAnimation: true, hydrationMargin: 0.5, features: { awards: true } };

defineElements();
document.body.prepend(parseFragment(server.renderShell()));

// Opened on its own rather than in the benchmark frame, show the feed.
if (window.top === window)
    document.querySelector("tl-app").navigate("/");
