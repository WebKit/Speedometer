import { createRandom, hashString, makeId } from "./random.js";
import { avatarImage, communityIcon, sceneImage } from "./images.js";
import {
    COMMUNITIES,
    FLAIRS,
    LINK_DOMAINS,
    LINK_PATHS,
    OBJECT_FORMS,
    OPINIONS,
    PRICES,
    QUESTIONS,
    REACTIONS,
    RESULTS,
    RESULT_SENTENCES,
    STARTERS,
    SUBJECTS,
    TAILS,
    TITLE_ADJECTIVES,
    TITLE_TEMPLATES,
    USER_ADJECTIVES,
    USER_NOUNS,
    VERBS,
} from "./words.js";

// Timestamps are relative to a fixed instant, never to the real clock.
export const NOW = Date.UTC(2026, 0, 15, 12, 0, 0);
const MINUTE = 60 * 1000;

export const POSTS_PER_PAGE = 25;
export const FEED_PAGES = 10;

function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 48);
}

function makeUsers(random, count) {
    const users = [];
    const seen = new Set();
    while (users.length < count) {
        let name = random.pick(USER_ADJECTIVES) + random.pick(USER_NOUNS);
        if (random.chance(0.6))
            name += random.int(1, 9999);
        else if (random.chance(0.3))
            name = `${name}_`;
        if (seen.has(name))
            continue;
        seen.add(name);
        const seed = hashString(name);
        users.push({
            name,
            id: `t2_${makeId(random, 8)}`,
            karma: random.skewed(250000, 2) + 10,
            cakeDay: NOW - random.int(30, 4000) * 24 * 60 * MINUTE,
            avatar: avatarImage(seed),
        });
    }
    return users;
}

function makeCommunities(random) {
    return COMMUNITIES.map((community, index) => ({
        ...community,
        id: `t5_${makeId(random, 6)}`,
        members: random.skewed(4000000, 2) + 1200,
        online: random.int(20, 4000),
        icon: communityIcon(index, community.color),
        description: `A community for people who love ${community.topic}. Share your ${community.nouns[0]}s, ask questions, and help each other get better.`,
        created: NOW - random.int(400, 5000) * 24 * 60 * MINUTE,
    }));
}

function textParts(random, sentence) {
    // Splits a sentence into runs, a few of which get inline formatting.
    const words = sentence.split(" ");
    if (words.length < 6 || !random.chance(0.35))
        return [{ kind: "text", value: sentence }];
    const start = random.int(1, words.length - 3);
    const length = random.int(1, 3);
    const kind = random.pick(["strong", "em", "link", "code", "strong", "link"]);
    const parts = [{ kind: "text", value: `${words.slice(0, start).join(" ")} ` }];
    const middle = words.slice(start, start + length).join(" ");
    if (kind === "link")
        parts.push({ kind, value: middle, href: `https://${random.pick(LINK_DOMAINS)}/${random.pick(LINK_PATHS)}/${random.int(100, 9999)}` });
    else
        parts.push({ kind, value: middle });
    const rest = words.slice(start + length).join(" ");
    parts.push({ kind: "text", value: rest ? ` ${rest}` : "" });
    return parts;
}

function makeSentence(random, community) {
    const noun = random.pick(community.nouns);
    switch (random.int(0, 4)) {
        case 0:
        case 1: {
            const starter = random.pick(STARTERS);
            const subject = random.pick(SUBJECTS);
            const object = fill(random.pick(OBJECT_FORMS), { noun });
            const sentence = `${starter} ${subject} ${random.pick(VERBS)} ${object} ${random.pick(TAILS)}.`;
            return capitalize(sentence.trim());
        }
        case 2:
            return random.pick(RESULT_SENTENCES);
        case 3:
            return fill(random.pick(OPINIONS), { topic: community.topic });
        default:
            return fill(random.pick(QUESTIONS), { noun });
    }
}

function makeParagraph(random, community, sentences) {
    const parts = [];
    for (let i = 0; i < sentences; i++) {
        if (i > 0)
            parts.push({ kind: "text", value: " " });
        parts.push(...textParts(random, makeSentence(random, community)));
    }
    return { kind: "p", parts };
}

function makeBody(random, community, paragraphs) {
    const blocks = [];
    for (let i = 0; i < paragraphs; i++) {
        const roll = random.next();
        if (i > 0 && roll < 0.12)
            blocks.push({ kind: "quote", parts: makeParagraph(random, community, random.int(1, 2)).parts });
        else if (i > 0 && roll < 0.22)
            blocks.push({ kind: "list", items: Array.from({ length: random.int(2, 4) }, () => textParts(random, makeSentence(random, community))) });
        else
            blocks.push(makeParagraph(random, community, random.int(1, 4)));
    }
    return blocks;
}

function makeCommentBody(random, community) {
    const roll = random.next();
    if (roll < 0.3)
        return [{ kind: "p", parts: [{ kind: "text", value: random.pick(REACTIONS) }] }];
    if (roll < 0.75)
        return [makeParagraph(random, community, random.int(1, 3))];
    return makeBody(random, community, random.int(2, 3));
}

function makeTitle(random, community) {
    return fill(random.pick(TITLE_TEMPLATES), {
        noun: random.pick(community.nouns),
        n: random.int(2, 14),
        price: random.pick(PRICES),
        adj: random.pick(TITLE_ADJECTIVES),
        result: random.pick(RESULTS),
        year: 2026,
    });
}

const POST_TYPES = ["text", "text", "text", "text", "image", "image", "image", "gallery", "link", "link", "video"];

function makeMedia(random, type, seed) {
    if (type === "image") {
        const width = random.pick([640, 800, 720]);
        const height = random.pick([480, 600, 800, 540]);
        return { images: [{ src: sceneImage(seed, width, height), width, height }] };
    }
    if (type === "gallery") {
        const count = random.int(3, 6);
        const images = [];
        for (let i = 0; i < count; i++)
            images.push({ src: sceneImage(seed + i * 7919, 640, 640), width: 640, height: 640, caption: random.chance(0.5) ? `Photo ${i + 1} of ${count}` : "" });
        return { images };
    }
    if (type === "link") {
        const domain = random.pick(LINK_DOMAINS);
        return { link: { url: `https://${domain}/${random.pick(LINK_PATHS)}/${random.int(1000, 99999)}`, domain, thumbnail: sceneImage(seed, 140, 100) } };
    }
    if (type === "video") {
        const duration = random.int(8, 600);
        return { video: { duration, poster: sceneImage(seed, 640, 360), width: 640, height: 360 } };
    }
    return {};
}

function makePost(random, index, communities, users) {
    const community = random.pick(communities);
    const author = random.pick(users);
    // The second post of the first page is the one the benchmark opens, so
    // give it a busy text thread.
    const featured = index === 1;
    const type = featured ? "text" : random.pick(POST_TYPES);
    const id = makeId(random);
    const title = makeTitle(random, community);
    const seed = hashString(id);
    const commentCount = featured ? 1874 : random.skewed(3000, 3) + random.int(0, 40);
    return {
        id: `t3_${id}`,
        shortId: id,
        index,
        featured,
        community,
        author,
        title,
        slug: slugify(title),
        permalink: `/c/${community.name}/comments/${id}/${slugify(title)}/`,
        type,
        body: type === "text" ? makeBody(random, community, featured ? 5 : random.int(1, 4)) : type === "link" || random.chance(0.6) ? null : makeBody(random, community, 1),
        flair: random.chance(0.55) ? random.pick(FLAIRS) : null,
        score: featured ? 14873 : random.skewed(40000, 3) + random.int(1, 60),
        upvoteRatio: (random.int(62, 99) / 100).toFixed(2),
        commentCount,
        created: NOW - random.int(4, 60 * 22) * MINUTE,
        awards: random.chance(0.3) ? random.int(1, 9) : 0,
        spoiler: random.chance(0.05),
        originalContent: random.chance(0.12),
        locked: random.chance(0.03),
        language: "en",
        media: makeMedia(random, type, seed),
        distinguished: seed % 31 === 0 ? "moderator" : null,
        affiliate: type === "link" && seed % 3 === 0 ? community.name : null,
    };
}

const CHILDREN_BY_DEPTH = [
    [0, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6],
    [0, 0, 0, 1, 1, 2, 2, 3, 4],
    [0, 0, 0, 1, 1, 2, 3],
    [0, 0, 0, 1, 1, 2],
];

function makeCommentTree(post, users, topLevelCount) {
    const random = createRandom(hashString(`${post.id}:comments`));
    const byId = new Map();
    function makeComment(depth, parent) {
        const author = random.chance(0.04) ? post.author : random.pick(users);
        const created = (parent ? parent.created : post.created) + random.int(1, 240) * MINUTE;
        const score = depth === 0 ? random.skewed(9000, 4) - random.int(0, 12) : random.skewed(1500, 4) - random.int(0, 8);
        const comment = {
            id: `t1_${makeId(random, 9)}`,
            postId: post.id,
            parentId: parent ? parent.id : post.id,
            author,
            isOp: author === post.author,
            depth,
            score,
            created: Math.min(created, NOW - MINUTE),
            controversy: random.next(),
            awards: random.chance(0.08) ? random.int(1, 4) : 0,
            edited: random.chance(0.06),
            body: makeCommentBody(random, post.community),
            children: [],
        };
        if (comment.score % 47 === 0)
            comment.distinguished = comment.score % 94 === 0 ? "admin" : "moderator";
        byId.set(comment.id, comment);
        if (depth < 9) {
            const table = CHILDREN_BY_DEPTH[Math.min(depth, CHILDREN_BY_DEPTH.length - 1)];
            const childCount = random.pick(table);
            for (let i = 0; i < childCount; i++)
                comment.children.push(makeComment(depth + 1, comment));
        }
        return comment;
    }
    const topLevel = [];
    for (let i = 0; i < topLevelCount; i++)
        topLevel.push(makeComment(0, null));
    return { topLevel, byId };
}

export function sortComments(comments, sort) {
    const sorted = comments.slice();
    switch (sort) {
        case "top":
            sorted.sort((a, b) => b.score - a.score);
            break;
        case "new":
            sorted.sort((a, b) => b.created - a.created);
            break;
        case "old":
            sorted.sort((a, b) => a.created - b.created);
            break;
        case "controversial":
            sorted.sort((a, b) => b.controversy - a.controversy);
            break;
        default:
            // A blend of score and age, so "best" differs from "top".
            sorted.sort((a, b) => b.score / (1 + (NOW - b.created) / 3600000) - a.score / (1 + (NOW - a.created) / 3600000));
    }
    return sorted;
}

export function countDescendants(comment) {
    let count = comment.children.length;
    for (const child of comment.children)
        count += countDescendants(child);
    return count;
}

export function createForumData() {
    const random = createRandom(0x5eed1234);
    const users = makeUsers(random, 240);
    const communities = makeCommunities(random);
    const posts = [];
    for (let i = 0; i < POSTS_PER_PAGE * FEED_PAGES; i++)
        posts.push(makePost(random, i, communities, users));
    const postsById = new Map(posts.map((post) => [post.shortId, post]));
    const trees = new Map();
    return {
        users,
        communities,
        posts,
        featuredPost: posts[1],
        viewer: { loggedIn: false, name: null },
        getPost(shortId) {
            return postsById.get(shortId);
        },
        getCommentTree(post) {
            let tree = trees.get(post.id);
            if (!tree) {
                tree = makeCommentTree(post, users, post.featured ? 80 : Math.max(3, Math.min(40, Math.ceil(post.commentCount / 25))));
                trees.set(post.id, tree);
            }
            return tree;
        },
    };
}
