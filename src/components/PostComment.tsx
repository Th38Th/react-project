import PostComment from "../data-objects/comment";
import CommentIcon from "./CommentIcon";

export default function BlogPostComment(comment: PostComment) {
  return (
    <div className="base-box post-comment">
      <CommentIcon style={{ color: "transparent" }} />
      <div>
        <h3 className="comment-author">{comment.authorName}</h3>
        <div className="comment-content">{comment.content}</div>
      </div>
    </div>
  );
}
