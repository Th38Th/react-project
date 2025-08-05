import Post from "../data-objects/post";
import "./BlogPost.css";
import "../styles.css";
import HeartIcon from "./HeartIcon";
import CommentIcon from "./CommentIcon";
import { useState } from "react";
import CommentsSection from "./CommentsSection";

export default function BlogPost(initPost: Post, cuId: number) {
  const [showComments, setShowComments] = useState(false);
  const [post, setPost] = useState(initPost);

  function toggleComments() {
    setShowComments(!showComments);
  }

  function likedAlready() {
    return post.likes.some((x) => x.authorId == cuId);
  }

  function likePost() {
    if (!likedAlready()) {
      setPost({
        ...post,
        likes: [
          ...post.likes,
          {
            authorId: cuId,
            authorName: "UrMom",
          },
        ],
      });
    } else {
      setPost({
        ...post,
        likes: post.likes.filter((x) => x.authorId != cuId),
      });
    }
  }

  function postComment(content: string) {
    setPost({
      ...post,
      comments: [
        ...post.comments,
        {
          authorId: cuId,
          authorName: "UrMom",
          content: content,
        },
      ],
    });
  }

  return (
    <article className="base-box blog-post">
      <h2>{post.title}</h2>
      <div className="post-content">{post.content}</div>
      <div className="post-footer">
        <button
          className={`base-box post-footer-card post-likes ${
            likedAlready() ? "liked" : ""
          }`}
          onClick={likePost}
        >
          {post.likes.length}
          <HeartIcon />
        </button>
        <button
          onClick={toggleComments}
          className={`base-box post-footer-card post-comms ${
            showComments ? "toggled-on" : ""
          }`}
        >
          {post.comments.length}
          <CommentIcon />
        </button>
      </div>
      {showComments && CommentsSection(post, postComment)}
    </article>
  );
}
