import { attrs, escapeHtml, iso, renderBlocks } from "./html.js";

function renderCreditBar(post, detail) {
    const community = post.community;
    const back = detail ? '\n      <tl-back-button class="me-xs" label="Back"></tl-back-button>' : "";
    const author = detail
        ? `
      <span class="text-tone3" aria-hidden="true">•</span>
      <tl-tracker noun="user" source="post_credit_bar">
        <tl-hovercard kind="user" name="${escapeHtml(post.author.name)}">
          <a href="/u/${escapeHtml(post.author.name)}/" class="text-tone2 no-underline hover:underline">u/${escapeHtml(post.author.name)}</a>
        </tl-hovercard>
      </tl-tracker>`
        : "";
    return `
    <span slot="credit-bar" class="flex items-center gap-xs text-12 min-w-0 relative z-10">${back}
      <tl-tracker noun="community" source="post_credit_bar">
        <tl-hovercard kind="community" name="${community.name}">
          <a href="/c/${community.name}/" class="flex items-center gap-xs font-semibold text-tone1 no-underline hover:text-link">
            <tl-image-observer><img src="${community.icon}" alt="" class="w-6 h-6 rounded-full shrink-0" width="24" height="24"></tl-image-observer>
            <span class="truncate">c/${community.name}</span>
          </a>
        </tl-hovercard>
      </tl-tracker>
      <span class="text-tone3" aria-hidden="true">•</span>
      <tl-timeago ts="${iso(post.created)}" class="text-tone2 whitespace-nowrap"></tl-timeago>
      <tl-distinguished-tag${attrs({ kind: post.distinguished })}></tl-distinguished-tag>
      <tl-affiliate-tag${attrs({ brand: post.affiliate })}></tl-affiliate-tag>${author}
    </span>`;
}

function renderMedia(post) {
    const media = post.media;
    const title = escapeHtml(post.title);
    if (media.images && post.type === "image") {
        const image = media.images[0];
        return `
    <div slot="media" class="relative mt-sm rounded-2xl overflow-hidden bg-surface-alt z-10">
      <tl-tracker noun="media" source="post">
        <tl-zoomable-image width="${image.width}" height="${image.height}" class="block">
          <tl-image-observer><img src="${image.src}" alt="${title}" width="${image.width}" height="${image.height}" class="block mx-auto max-h-[540px] w-auto max-w-full object-contain" decoding="async"></tl-image-observer>
        </tl-zoomable-image>
      </tl-tracker>
    </div>`;
    }
    if (media.images) {
        const slides = media.images
            .map(
                (image, index) => `
      <figure slot="slide" class="m-0 shrink-0 w-full flex flex-col items-center justify-center" data-index="${index}">
        <tl-image-observer><img src="${image.src}" alt="${title}, image ${index + 1}" width="${image.width}" height="${image.height}" class="block max-h-[480px] w-auto max-w-full object-contain" decoding="async"></tl-image-observer>${
    image.caption ? `\n        <figcaption class="text-12 text-tone2 py-xs">${escapeHtml(image.caption)}</figcaption>` : ""
}
      </figure>`
            )
            .join("");
        return `
    <tl-gallery slot="media" count="${media.images.length}" class="block relative mt-sm rounded-2xl overflow-hidden bg-surface-alt z-10">${slides}
    </tl-gallery>`;
    }
    if (media.link) {
        const link = media.link;
        return `
    <tl-link-preview slot="media" href="${link.url}" domain="${link.domain}" class="block mt-sm relative z-10">
      <a href="${link.url}" target="_blank" rel="noopener nofollow ugc" class="flex items-center justify-between gap-md p-md rounded-2xl border border-solid border-divider no-underline text-tone2 hover:bg-surface-hover">
        <span class="flex flex-col min-w-0">
          <span class="text-12 truncate">${link.domain}</span>
          <span class="text-14 text-link truncate">${escapeHtml(link.url)}</span>
        </span>
        <tl-image-observer><img src="${link.thumbnail}" alt="" width="140" height="100" class="w-[140px] h-[100px] rounded-lg object-cover shrink-0"></tl-image-observer>
      </a>
    </tl-link-preview>`;
    }
    if (media.video) {
        const video = media.video;
        return `
    <tl-player slot="media" duration="${video.duration}" width="${video.width}" height="${video.height}" class="block relative mt-sm rounded-2xl overflow-hidden bg-black z-10">
      <tl-image-observer slot="poster"><img src="${video.poster}" alt="" width="${video.width}" height="${video.height}" class="block w-full h-auto"></tl-image-observer>
    </tl-player>`;
    }
    return "";
}

function renderBody(post, view) {
    if (!post.body)
        return "";
    return `
    <tl-text-body slot="text-body" view="${view}" class="block relative z-10">
      <tl-tracker noun="body" source="post">
        <div id="${post.id}-post-rtjson-content" class="md text-14 text-tone1">${renderBlocks(post.body)}
        </div>
      </tl-tracker>
    </tl-text-body>`;
}

export function renderPost(post, { view = "feed" } = {}) {
    const community = post.community;
    const detail = view === "post-detail";
    const hostAttributes = attrs({
        id: post.id,
        permalink: post.permalink,
        "content-href": post.media.link ? post.media.link.url : `https://threadline.example${post.permalink}`,
        "view-context": view,
        "comment-count": post.commentCount,
        "feed-index": post.index,
        "award-count": post.awards,
        "created-timestamp": iso(post.created),
        domain: post.media.link ? post.media.link.domain : `self.${community.name}`,
        "post-title": post.title,
        "post-type": post.type,
        "post-language": post.language,
        score: post.score,
        "upvote-ratio": post.upvoteRatio,
        "community-id": community.id,
        "community-name": community.name,
        "community-prefixed-name": `c/${community.name}`,
        "author-id": post.author.id,
        author: post.author.name,
        icon: community.icon,
        spoiler: post.spoiler,
        "original-content": post.originalContent,
        locked: post.locked,
        "is-awardable": true,
        "is-embeddable": post.type !== "link",
        "item-state": "unmoderated",
        "recommendation-source": detail ? null : "popular",
        class: detail ? "block relative px-md pt-sm pb-xs" : "block relative bg-surface hover:bg-surface-hover xs:rounded-2xl px-md py-xs my-xs",
    });
    const fullPostLink = detail ? "" : `\n    <a slot="full-post-link" href="${post.permalink}" class="absolute inset-0 z-0" tabindex="-1"><tl-sr-text>${escapeHtml(post.title)}</tl-sr-text></a>`;
    const join = detail ? "" : `\n    <tl-join-button slot="join" community="${community.name}" community-id="${community.id}"></tl-join-button>`;
    const title = detail
        ? `\n    <h1 slot="title" id="post-title-${post.id}" class="text-20 xs:text-24 font-semibold text-tone1 m-0 mt-xs mb-xs [overflow-wrap:anywhere]">${escapeHtml(post.title)}</h1>`
        : `\n    <a slot="title" id="post-title-${post.id}" href="${
            post.permalink
        }" class="block text-16 xs:text-18 font-semibold text-tone1 no-underline mt-xs mb-xs relative z-10 [overflow-wrap:anywhere] visited:text-tone2">\n      <tl-tracker noun="title" source="post">${escapeHtml(
            post.title
        )}</tl-tracker>\n    </a>`;
    const tags = `\n    <tl-post-tags slot="tags"${attrs({ spoiler: post.spoiler, "original-content": post.originalContent, locked: post.locked })}></tl-post-tags>`;
    const flair = post.flair
        ? `\n    <tl-post-flair slot="flair" text="${escapeHtml(post.flair.text)}"><span class="inline-block text-12 font-medium px-sm py-2xs rounded-full" style="background-color:${post.flair.color};color:${post.flair.ink}">${escapeHtml(
            post.flair.text
        )}</span></tl-post-flair>`
        : "";
    return `
<article class="w-full m-0" aria-label="${escapeHtml(post.title)}" data-post-id="${post.id}">
  <tl-post${hostAttributes}>${fullPostLink}${renderCreditBar(post, detail)}${join}
    <tl-overflow-menu slot="overflow" thing-id="${post.id}" kind="post" class="relative z-10"></tl-overflow-menu>${title}${tags}${flair}${renderBody(post, view)}${renderMedia(post)}
  </tl-post>
  <hr class="border-0 border-b border-solid border-divider m-0">
</article>`;
}
