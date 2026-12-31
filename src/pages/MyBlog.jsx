import ArticleList from "../components/ArticleList.jsx";
import Profile from "../components/Profile.jsx";

export default function MyBlog() {
  return (
    <section className="page">
      <Profile
        title="My Blog"
        subtitle="Software Developer"
        hot_title="LinkedIn"
        hotlink="https://www.linkedin.com/in/abellmanuell/"
      />

      {/**************************
       * RECENT ARTICLES
       ***************************/}

      <article>
        <h2 className="section-title">All Blog post</h2>
        <ArticleList />
      </article>
    </section>
  );
}
