import PostComment from "../data-objects/comment";
import Post from "../data-objects/post";
import BlogPostComment from "./PostComment";

export default function CommentsSection(
  post: Post,
  onComment?: (content: string) => void
) {
  let commentText = "";

  return (
    <div>
      {post.comments.length == 0 && <span>No comments yet...</span>}
      {post.comments.map((x) => BlogPostComment(x))}
      <div className="base-box new-comm">
        <input
          type="text"
          placeholder="Type your comment..."
          onChange={(e) => (commentText = e.target.value)}
        />
        <button
          className="post-footer-card"
          onClick={onComment ? (e) => onComment(commentText) : undefined}
        >
          Post
        </button>
      </div>
    </div>
  );
}
