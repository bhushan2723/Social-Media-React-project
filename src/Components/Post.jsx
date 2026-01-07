import { useContext } from "react";
import { RiDeleteBin2Fill } from "react-icons/ri";
import { PostListContext } from "../Store/Post-List-Store";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostListContext);

  return (
    <div className="card post-card" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletePost(post.id)}
          >
            <RiDeleteBin2Fill />
          </span>
        </h5>

        <p className="card-text">{post.body}</p>

        {post.tags.map(tag => (
          <span key={tag} className="badge text-bg-primary hashtag">
            {tag}
          </span>
        ))}

        <div className="alert alert-success reaction">
          Reactions: {post.reactions}
        </div>
      </div>
    </div>
  );
};

export default Post;
