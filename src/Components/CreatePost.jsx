import { useContext, useRef } from "react";
import { PostListContext } from "../Store/Post-List-Store";

const CreatePost = () => {

  const { addPost } = useContext(PostListContext);

  const userId = useRef();
  const postTitle = useRef();
  const postBody = useRef();
  const reactions = useRef();
  const tags = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    const newPost = {
      id: Date.now().toString(),
      title: postTitle.current.value,
      body: postBody.current.value,
      reactions: Number(reactions.current.value),
      userId: userId.current.value,
      tags: tags.current.value.split(" "),
    };

    addPost(newPost);

  
    userId.current.value = "";
    postTitle.current.value = "";
    postBody.current.value = "";
    reactions.current.value = "";
    tags.current.value = "";
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>

      <div className="mb-3">
        <label className="form-label">Enter Your userId</label>
        <input ref={userId} type="text" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Post Title</label>
        <input ref={postTitle} type="text" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Post Content</label>
        <textarea ref={postBody} rows="4" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Number of reactions</label>
        <input ref={reactions} type="number" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Hashtags</label>
        <input
          ref={tags}
          type="text"
          className="form-control"
          placeholder="react js frontend"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};

export default CreatePost;
