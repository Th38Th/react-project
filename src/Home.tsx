import "./styles.css";
import { useState } from "react";
import BlogPost from "./components/BlogPost";
import NavBar from "./components/NavBar";

export default function Home() {
  const [user, setUser] = useState(11);
  const [posts, setPosts] = useState([
    {
      title: "Hello Worl!",
      content: "Hi, this is the app speaking.",
      likes: Array.from({ length: 10 }, (_, i) => {
        return {
          authorId: i,
          authorName: `User${i}`,
        };
      }),
      comments: Array.from({ length: 5 }, (_, i) => {
        return {
          authorId: i,
          authorName: `User${i}`,
          content: `Sample comment ${i}.`,
        };
      }),
    },
  ]);

  return (
    <div className="Home">
      <NavBar></NavBar>
      <h1>Hello CodeSandbox</h1>
      {posts.length > 0 && posts.map((p) => BlogPost(p, user))}
      {posts.length == 0 && <div>No posts yet...</div>}
    </div>
  );
}
