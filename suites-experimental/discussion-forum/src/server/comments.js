import { countDescendants, sortComments } from "../data/generate.js";
import { COMMENT_SORTS } from "../data/words.js";
import { iconSvg } from "../shared/icons.js";
import { attrs, escapeHtml, iso, renderBlocks } from "./html.js";

export const TOP_LEVEL_FIRST_PAGE = 10;
export const TOP_LEVEL_PAGE = 8;
// Below this many levels under the page's starting depth, a thread is cut
// off with a "Continue this thread" link.
const DEPTH_WINDOW = 4;
// How many replies are shown before a "more replies" button, by depth.
const VISIBLE_REPLIES = [3, 2, 2, 1];

function visibleReplies(depth) {
    return VISIBLE_REPLIES[Math.min(depth, VISIBLE_REPLIES.length - 1)];
}

function permalinkFor(post, comment) {
    return `${post.permalink}comment/${comment.id.slice(3)}/`;
}

function renderMoreReplies(post, comment, sort, offset, remaining) {
    return `
          <tl-partial loading="action" name="more-replies" src="/svc/replies/${post.shortId}/${comment.id}?sort=${sort}&amp;offset=${offset}" class="block">
            <button type="button" class="flex items-center gap-xs text-12 font-semibold text-tone2 bg-transparent border-0 px-xs py-xs cursor-pointer hover:underline">
              ${iconSvg("plusCircle", "w-4 h-4")}
              <span>${remaining} more ${remaining === 1 ? "reply" : "replies"}</span>
            </button>
            <div slot="loading" class="flex items-center gap-xs text-12 text-tone2 px-xs py-xs"><tl-loader size="small"></tl-loader><span>Loading replies</span></div>
          </tl-partial>`;
}

function renderChildren(post, comment, sort, depthLimit) {
    if (!comment.children.length)
        return "";
    if (comment.depth + 1 >= depthLimit) {
        return `
          <a href="${permalinkFor(post, comment)}" class="inline-flex items-center gap-xs text-12 font-semibold text-link no-underline px-xs py-xs hover:underline">${iconSvg("chevronRight", "w-4 h-4")}<span>Continue this thread</span></a>`;
    }
    const sorted = sortComments(comment.children, sort);
    const visible = visibleReplies(comment.depth);
    let out = "";
    for (let i = 0; i < sorted.length && i < visible; i++)
        out += renderComment(post, sorted[i], sort, depthLimit);
    if (sorted.length > visible) {
        let remaining = 0;
        for (let i = visible; i < sorted.length; i++)
            remaining += 1 + countDescendants(sorted[i]);
        out += renderMoreReplies(post, comment, sort, visible, remaining);
    }
    return out;
}

export function renderComment(post, comment, sort, depthLimit) {
    const author = escapeHtml(comment.author.name);
    const permalink = permalinkFor(post, comment);
    const hostAttributes = attrs({
        "thing-id": comment.id,
        "post-id": comment.postId,
        "parent-id": comment.parentId,
        author: comment.author.name,
        depth: comment.depth,
        score: comment.score,
        created: iso(comment.created),
        permalink,
        "award-count": comment.awards,
        "content-type": "text",
        "is-op": comment.isOp,
        edited: comment.edited,
        "reply-permalink": `${permalink}?reply=1`,
        "aria-label": `Comment by ${comment.author.name}`,
        class: "block",
    });
    return `
  <tl-comment${hostAttributes}>
    <details open class="group">
      <summary class="list-none flex items-center gap-sm cursor-pointer py-xs min-h-8">
        <a href="/u/${author}/" class="shrink-0 relative z-10"><tl-image-observer><img src="${comment.author.avatar}" alt="" width="32" height="32" class="${comment.depth === 0 ? "w-8 h-8" : "w-6 h-6"} rounded-full block"></tl-image-observer></a>
        <span class="flex items-center gap-xs text-12 min-w-0">
          <tl-tracker noun="user" source="comment">
            <tl-hovercard kind="user" name="${author}">
              <a href="/u/${author}/" class="font-semibold text-tone1 no-underline hover:underline truncate">${author}</a>
            </tl-hovercard>
          </tl-tracker>
          <tl-comment-badges${attrs({ op: comment.isOp, edited: comment.edited, awards: comment.awards || null })}></tl-comment-badges>
          <span class="text-tone3" aria-hidden="true">•</span>
          <tl-timeago ts="${iso(comment.created)}" class="text-tone2 whitespace-nowrap"></tl-timeago>
          <tl-distinguished-tag${attrs({ kind: comment.distinguished })}></tl-distinguished-tag>
        </span>
      </summary>
      <div class="ps-10 xs:ps-[40px]">
        <div id="${comment.id}-comment-rtjson-content" class="md text-14 text-tone1">${renderBlocks(comment.body)}
        </div>
        <tl-comment-action-row${attrs({ "thing-id": comment.id, score: comment.score, author: comment.author.name, permalink, "award-count": comment.awards, depth: comment.depth })}></tl-comment-action-row>
        <div class="comment-children">${renderChildren(post, comment, sort, depthLimit)}
        </div>
      </div>
    </details>
  </tl-comment>`;
}

export function renderTopLevelPage(post, tree, sort, offset, count) {
    const sorted = sortComments(tree.topLevel, sort);
    let out = "";
    const end = Math.min(sorted.length, offset + count);
    for (let i = offset; i < end; i++)
        out += renderComment(post, sorted[i], sort, DEPTH_WINDOW);
    if (end < sorted.length) {
        out += `
  <tl-partial loading="lazy" name="more-comments" src="/svc/more-comments/${post.shortId}?sort=${sort}&amp;offset=${end}" class="block">
    <div slot="loading" class="flex items-center justify-center gap-sm text-12 text-tone2 py-md"><tl-loader></tl-loader><span>Loading more comments</span></div>
  </tl-partial>`;
    }
    return out;
}

export function renderReplies(post, tree, commentId, sort, offset) {
    const comment = tree.byId.get(commentId);
    const sorted = sortComments(comment.children, sort);
    let out = "";
    for (let i = offset; i < sorted.length; i++)
        out += renderComment(post, sorted[i], sort, sorted[i].depth + DEPTH_WINDOW);
    return out;
}

export function renderSortDropdown(id, sorts, value, label) {
    const selected = sorts.find((sort) => sort.value === value);
    const items = sorts
        .map(
            (sort) => `
      <li data-value="${sort.value}" class="m-0"><div role="menuitem" tabindex="-1" class="flex items-center justify-between gap-md px-lg py-sm text-14 text-tone1 cursor-pointer hover:bg-surface-hover"${
    sort.value === value ? ' aria-checked="true"' : ""
}><span>${sort.label}</span></div></li>`
        )
        .join("");
    return `
    <tl-sort-dropdown id="${id}" value="${value}" label="${escapeHtml(label)}" telemetry-source="${id.replace("-", "_")}">
      <span slot="selected">${selected.label}</span>
      <ul slot="items" role="menu" class="m-0 p-0 py-xs list-none">${items}
      </ul>
    </tl-sort-dropdown>`;
}

export function renderCommentSection(post, tree, sort) {
    return `
    <div class="flex items-center gap-sm my-sm text-12 text-tone2">
      <span>Sort by:</span>${renderSortDropdown("comment-sort", COMMENT_SORTS, sort, "Sort comments")}
      <tl-comment-search post-id="${post.id}" class="ms-sm"></tl-comment-search>
    </div>
    <tl-comment-tree post-id="${post.id}" sort="${sort}" total-comments="${post.commentCount}" class="block pb-xl">${renderTopLevelPage(post, tree, sort, 0, TOP_LEVEL_FIRST_PAGE)}
    </tl-comment-tree>`;
}
