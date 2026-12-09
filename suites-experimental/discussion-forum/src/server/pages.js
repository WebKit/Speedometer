import { POSTS_PER_PAGE, FEED_PAGES } from "../data/generate.js";
import { FEED_SORTS } from "../data/words.js";
import { iconSvg } from "../shared/icons.js";
import { renderCommentSection, renderSortDropdown } from "./comments.js";
import { attrs, escapeHtml } from "./html.js";
import { renderPost } from "./posts.js";

const LOGO = '<svg viewBox="0 0 32 32" class="w-8 h-8" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="currentColor"/><path d="M9 11h14M9 16h10M9 21h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';

function navLink(href, icon, label, extra = "") {
    return `
        <li class="m-0"><a href="${href}" class="flex items-center gap-md px-md py-sm rounded-lg text-14 text-tone1 no-underline hover:bg-surface-hover"${extra}>${iconSvg(icon)}<span>${label}</span></a></li>`;
}

function communityLink(community) {
    return `
          <li class="m-0"><a href="/c/${community.name}/" class="flex items-center gap-md px-md py-sm rounded-lg text-14 text-tone1 no-underline hover:bg-surface-hover"><img src="${community.icon}" alt="" width="24" height="24" class="w-6 h-6 rounded-full"><span class="truncate">c/${community.name}</span></a></li>`;
}

function navSection(title, body) {
    return `
      <details open class="group border-0 border-t border-solid border-divider py-sm">
        <summary class="list-none flex items-center justify-between px-md py-sm text-12 uppercase tracking-wide text-tone2 cursor-pointer">${title}${iconSvg("chevronDown", "w-4 h-4 group-open:rotate-180")}</summary>
        <ul class="list-none m-0 p-0">${body}
        </ul>
      </details>`;
}

export function renderShell(data) {
    const topics = ["Internet Culture", "Games", "Q&As", "Technology", "Pop Culture", "Movies & TV", "Hobbies", "Science", "Food & Drink", "Travel"];
    return `
<tl-app>
  <header slot="header" class="sticky top-0 z-50 h-14 flex items-center gap-md px-md bg-surface border-0 border-b border-solid border-divider">
    <button id="nav-toggle" type="button" class="xl:hidden flex items-center justify-center w-10 h-10 rounded-full bg-transparent border-0 text-tone1 cursor-pointer hover:bg-surface-hover" aria-label="Open navigation" aria-controls="left-nav">${iconSvg(
        "menu",
        "w-6 h-6"
    )}</button>
    <a id="home-link" href="/" class="flex items-center gap-xs text-brand no-underline" aria-label="Threadline home">${LOGO}<span class="hidden xs:inline text-20 font-bold tracking-tight text-tone1">threadline</span></a>
    <tl-search class="flex-1 min-w-0 max-w-[560px] mx-auto" placeholder="Search Threadline"></tl-search>
    <div class="flex items-center gap-xs shrink-0">
      <tl-button appearance="secondary" class="hidden l:inline-flex">${iconSvg("sparkle", "w-4 h-4")}<span>Get the app</span></tl-button>
      <tl-button appearance="primary" id="login-button">Log In</tl-button>
      <tl-overflow-menu kind="header" label="Open settings menu"></tl-overflow-menu>
    </div>
  </header>
  <tl-left-nav slot="nav" id="left-nav">
    <nav aria-label="Primary" class="px-sm py-md">
      <ul class="list-none m-0 p-0 pb-sm">${navLink("/", "home", "Home", ' id="nav-home"')}${navLink("/popular/", "popular", "Popular")}${navLink("/explore/", "explore", "Explore")}${navLink("/all/", "community", "All")}
      </ul>${navSection("Communities", data.communities.slice(0, 12).map(communityLink).join(""))}${navSection(
    "Topics",
    topics.map((topic) => navLink(`/t/${topic.toLowerCase().replace(/[^a-z]+/g, "-")}/`, "info", escapeHtml(topic))).join("")
)}${navSection("Resources", ["About Threadline", "Help", "Blog", "Careers", "Press", "Best of Threadline"].map((label) => navLink(`/r/${label.toLowerCase().replace(/[^a-z]+/g, "-")}/`, "external", label)).join(""))}
      <p class="px-md text-12 text-tone3">Threadline is a fictional community site. All content is generated.</p>
    </nav>
  </tl-left-nav>
  <div id="page" slot="main" class="min-w-0"></div>
</tl-app>`;
}

function renderFeedPosts(data, page) {
    let out = "";
    const start = (page - 1) * POSTS_PER_PAGE;
    for (let i = start; i < start + POSTS_PER_PAGE; i++)
        out += renderPost(data.posts[i]);
    if (page < FEED_PAGES) {
        out += `
<tl-partial loading="lazy" name="feed-page" src="/svc/feed?page=${page + 1}" class="block">
  <div slot="loading" class="flex flex-col gap-sm py-md">
    <tl-loader></tl-loader>
  </div>
</tl-partial>`;
    } else {
        out += '\n<p class="text-center text-14 text-tone2 py-xl">You\'ve reached the end of the feed.</p>';
    }
    return out;
}

export function renderFeedPage(data, page) {
    return renderFeedPosts(data, page);
}

function renderCommunityCard(community, compact) {
    return `
      <li class="m-0 flex items-center gap-sm px-md py-sm">
        <img src="${community.icon}" alt="" width="32" height="32" class="w-8 h-8 rounded-full shrink-0">
        <span class="flex flex-col min-w-0 flex-1">
          <a href="/c/${community.name}/" class="text-14 font-semibold text-tone1 no-underline truncate hover:underline">c/${community.name}</a>
          <span class="text-12 text-tone2"><tl-number number="${community.members}"></tl-number> members</span>
        </span>${compact ? "" : `\n        <tl-join-button community="${community.name}" community-id="${community.id}" size="small"></tl-join-button>`}
      </li>`;
}

function renderRecentPost(post) {
    return `
      <li class="m-0 px-md py-sm border-0 border-b border-solid border-divider">
        <a href="/c/${post.community.name}/" class="flex items-center gap-xs text-12 text-tone2 no-underline"><img src="${post.community.icon}" alt="" width="20" height="20" class="w-5 h-5 rounded-full"><span>c/${post.community.name}</span></a>
        <a href="${post.permalink}" class="block text-14 font-semibold text-tone1 no-underline my-xs hover:underline line-clamp-2">${escapeHtml(post.title)}</a>
        <span class="text-12 text-tone2"><tl-number number="${post.score}"></tl-number> upvotes · <tl-number number="${post.commentCount}"></tl-number> comments</span>
      </li>`;
}

function renderHomeRail(data) {
    return `
  <aside class="hidden l:block w-[316px] shrink-0 py-md" aria-label="Popular communities">
    <section class="sticky top-[72px] bg-surface-alt rounded-2xl overflow-hidden">
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Popular communities</h2>
      <ul class="list-none m-0 p-0">${data.communities
        .slice(0, 10)
        .map((community) => renderCommunityCard(community, false))
        .join("")}
      </ul>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Recent posts</h2>
      <ul class="list-none m-0 p-0">${data.posts.slice(40, 46).map(renderRecentPost).join("")}
      </ul>
    </section>
  </aside>`;
}

export function renderHome(data) {
    return `
<div class="flex gap-lg justify-center px-sm xs:px-md">
  <main id="main-content" class="w-full max-w-[756px] min-w-0">
    <div class="flex items-center gap-sm py-sm text-12 text-tone2">${renderSortDropdown("feed-sort", FEED_SORTS, "best", "Sort posts")}
      <tl-view-switcher value="card" class="ms-auto"></tl-view-switcher>
    </div>
    <hr class="border-0 border-b border-solid border-divider m-0">
    <tl-feed id="home-feed" feed="home" sort="best" class="block">${renderFeedPosts(data, 1)}
    </tl-feed>
  </main>${renderHomeRail(data)}
</div>`;
}

function renderPostRail(data, post) {
    const community = post.community;
    const related = data.posts.filter((other) => other.community === community && other !== post).slice(0, 5);
    const rules = ["Be kind and stay on topic", "No spam or self-promotion", "Credit the original creator", "Use descriptive titles", "Flair your posts"];
    return `
  <aside class="hidden l:block w-[316px] shrink-0 py-md" aria-label="About c/${community.name}">
    <section class="bg-surface-alt rounded-2xl overflow-hidden">
      <div class="h-12" style="background-color:${community.color}"></div>
      <div class="px-md pb-md">
        <div class="flex items-center gap-sm -mt-md">
          <img src="${community.icon}" alt="" width="48" height="48" class="w-12 h-12 rounded-full border-4 border-solid border-surface-alt">
          <h2 class="m-0 mt-md text-16 font-bold">c/${community.name}</h2>
        </div>
        <p class="text-14 text-tone1">${escapeHtml(community.description)}</p>
        <div class="flex gap-xl text-12 text-tone2">
          <span class="flex flex-col"><strong class="text-16 text-tone1"><tl-number number="${community.members}"></tl-number></strong>Members</span>
          <span class="flex flex-col"><strong class="text-16 text-tone1"><tl-number number="${community.online}"></tl-number></strong>Online</span>
        </div>
        <tl-join-button community="${community.name}" community-id="${community.id}" class="block mt-md"></tl-join-button>
      </div>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Rules</h2>
      <ol class="m-0 px-md pb-md ps-xl text-14 text-tone1">${rules.map((rule) => `\n        <li class="py-xs">${rule}</li>`).join("")}
      </ol>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">More from c/${community.name}</h2>
      <ul class="list-none m-0 p-0">${related.map(renderRecentPost).join("")}
      </ul>
    </section>
  </aside>`;
}

export function renderPostPage(data, post, sort) {
    const tree = data.getCommentTree(post);
    return `
<div class="flex gap-lg justify-center px-sm xs:px-md">
  <main id="main-content" class="w-full max-w-[756px] min-w-0 py-sm">${renderPost(post, { view: "post-detail" })}
    <tl-composer-trigger post-id="${post.id}" class="block my-md"></tl-composer-trigger>${renderCommentSection(post, tree, sort)}
  </main>${renderPostRail(data, post)}
</div>`;
}

export function renderShareMenu(postId) {
    const items = [
        ["copy", "Copy link"],
        ["crosspost", "Crosspost"],
        ["embed", "Embed"],
        ["link", "Share via message"],
    ];
    return `
<ul role="menu" class="list-none m-0 p-0 py-xs min-w-[200px]" data-thing-id="${postId}">${items
    .map(
        ([icon, label]) =>
            `\n  <li class="m-0"><div role="menuitem" tabindex="-1" data-action="${icon}" class="flex items-center gap-md px-lg py-sm text-14 text-tone1 cursor-pointer hover:bg-surface-hover">${iconSvg(icon)}<span>${label}</span></div></li>`
    )
    .join("")}
</ul>`;
}

export function renderHovercard(data, kind, name) {
    if (kind === "community") {
        const community = data.communities.find((candidate) => candidate.name === name);
        if (!community)
            return "";
        return `
<div class="w-[280px] p-md">
  <div class="flex items-center gap-sm"><img src="${community.icon}" alt="" width="40" height="40" class="w-10 h-10 rounded-full"><strong class="text-16">c/${community.name}</strong></div>
  <p class="text-14 text-tone1">${escapeHtml(community.description)}</p>
  <p class="text-12 text-tone2"><tl-number number="${community.members}"></tl-number> members · <tl-number number="${community.online}"></tl-number> online</p>
</div>`;
    }
    const user = data.users.find((candidate) => candidate.name === name);
    if (!user)
        return "";
    return `
<div class="w-[260px] p-md">
  <div class="flex items-center gap-sm"><img src="${user.avatar}" alt="" width="40" height="40" class="w-10 h-10 rounded-full"><strong class="text-16">u/${escapeHtml(user.name)}</strong></div>
  <p class="text-12 text-tone2"${attrs({ "data-karma": user.karma })}><tl-number number="${user.karma}"></tl-number> karma</p>
</div>`;
}

export { renderPost };
