import axios from "axios";

const API_URL = "http://localhost:1337/api";

// ✅ Get all blogs (with all relations + SEO)
export async function getBlogs() {
  const res = await axios.get(`${API_URL}/blogs?populate=*`);
  return res.data.data.map((item) => ({
    id: item.id,
    ...item, // keeps Title, slug, seo, coverImage, etc.
  }));
}

export async function getBlogBySlug(slug) {
  const res = await axios.get(
    `${API_URL}/blogs?filters[slug][$eq]=${slug}&populate=*`
  );
  return res.data.data[0];
}


