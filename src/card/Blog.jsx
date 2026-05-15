import "./Blog.css";

function Blog() {
  const title = "The Future of Artificial Intelligence";
  const author = "Sarah";
  const description =
    "Artificial Intelligence is transforming industries across the globe";
  const image = "/src/assets/hero.png";

  return (
    <div className="container">
      <img src={image} alt="Blog" className="blog-image"  />

      <h2 className="title">{title}</h2>

      <p className="author">By {author}</p>

      <p className="description">{description}</p>
    </div>
  );
}

export default Blog;