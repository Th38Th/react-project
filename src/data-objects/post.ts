import PostLike from "./like";
import PostComment from "./comment";

export default interface Post {
  title: String;
  content: String;
  likes: PostLike[];
  comments: PostComment[];
}
