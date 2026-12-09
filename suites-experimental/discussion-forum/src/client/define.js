import { TlCommentActionRow, TlComment, TlCommentSearch, TlCommentTree, TlComposerTrigger } from "./components/comments.js";
import { TlCurrentTime, TlGallery, TlPlayer, TlProgressBar, TlZoomableImage } from "./components/media.js";
import { TlOverflowMenu, TlShareButton, TlSortDropdown, TlViewSwitcher } from "./components/menus.js";
import { TlPartial } from "./components/partial.js";
import { TlActionBar, TlAwardButton, TlBackButton, TlJoinButton, TlPost, TlTextBody, TlVoteButtons } from "./components/post.js";
import {
    TlButton,
    TlCommentBadges,
    TlHovercard,
    TlLinkPreview,
    TlLoader,
    TlNumber,
    TlPopper,
    TlPostFlair,
    TlPostTags,
    TlSrText,
    TlTimeago,
    TlTooltip,
    TlTracker,
    TlVoteBurst,
    TlDistinguishedTag,
    TlAffiliateTag,
    TlImageObserver,
    TlFeature,
} from "./components/primitives.js";
import { TlApp, TlFeed, TlLeftNav, TlSearch } from "./components/shell.js";

const ELEMENTS = {
    "tl-app": TlApp,
    "tl-left-nav": TlLeftNav,
    "tl-search": TlSearch,
    "tl-feed": TlFeed,
    "tl-partial": TlPartial,
    "tl-post": TlPost,
    "tl-action-bar": TlActionBar,
    "tl-vote-buttons": TlVoteButtons,
    "tl-award-button": TlAwardButton,
    "tl-join-button": TlJoinButton,
    "tl-text-body": TlTextBody,
    "tl-back-button": TlBackButton,
    "tl-zoomable-image": TlZoomableImage,
    "tl-gallery": TlGallery,
    "tl-player": TlPlayer,
    "tl-progress-bar": TlProgressBar,
    "tl-current-time": TlCurrentTime,
    "tl-link-preview": TlLinkPreview,
    "tl-overflow-menu": TlOverflowMenu,
    "tl-sort-dropdown": TlSortDropdown,
    "tl-share-button": TlShareButton,
    "tl-view-switcher": TlViewSwitcher,
    "tl-comment-tree": TlCommentTree,
    "tl-comment": TlComment,
    "tl-comment-action-row": TlCommentActionRow,
    "tl-comment-badges": TlCommentBadges,
    "tl-composer-trigger": TlComposerTrigger,
    "tl-comment-search": TlCommentSearch,
    "tl-button": TlButton,
    "tl-hovercard": TlHovercard,
    "tl-loader": TlLoader,
    "tl-number": TlNumber,
    "tl-post-flair": TlPostFlair,
    "tl-sr-text": TlSrText,
    "tl-timeago": TlTimeago,
    "tl-tracker": TlTracker,
    "tl-tooltip": TlTooltip,
    "tl-popper": TlPopper,
    "tl-post-tags": TlPostTags,
    "tl-vote-burst": TlVoteBurst,
    "tl-distinguished-tag": TlDistinguishedTag,
    "tl-affiliate-tag": TlAffiliateTag,
    "tl-image-observer": TlImageObserver,
    "tl-feature": TlFeature,
};

export function defineElements() {
    for (const [name, constructor] of Object.entries(ELEMENTS))
        customElements.define(name, constructor);
}
