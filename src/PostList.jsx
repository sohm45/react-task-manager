import {useState, useEffect} from "react";

function PostList(){
    const [posts,setPosts] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        async function firstFivePost() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");
                const data = await response.json();

                setPosts(data.slice(0,5));
                setLoading(false);
            }catch(err){
                console.log(err);
                setLoading(false);
            }

        }
        firstFivePost();
    },[]
);

     if (loading) return <p>Loading posts...</p>;


    return (
    <div>
      <h2>Posts</h2>
      {posts.map(post => (
        <div key={post.id}>
          <p> {post.title} </p>
          <p> {post.body} </p>
        </div>
      ))}
    </div>
  );
}

export default PostList;
