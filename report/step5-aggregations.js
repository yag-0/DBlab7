// Топ 10 авторів за кількістю постів
db.posts.aggregate([
  { $match: { status: "published" } },
  {
    $group: {
      _id: "$author.user_id",
      username: { $first: "$author.username" },
      posts_count: { $sum: 1 },
      total_views: { $sum: "$statistics.views" },
      total_likes: { $sum: "$statistics.likes" }
    }
  },
  { $sort: { posts_count: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      author_id: "$_id",
      username: 1,
      posts_count: 1,
      total_views: 1,
      total_likes: 1,
      avg_views_per_post: { $divide: ["$total_views", "$posts_count"] }
    }
  }
]);

// Популярні категорії
db.posts.aggregate([
  { $match: { status: "published" } },
  {
    $group: {
      _id: "$category.category_id",
      category_name: { $first: "$category.name" },
      posts_count: { $sum: 1 },
      total_views: { $sum: "$statistics.views" },
      avg_likes: { $avg: "$statistics.likes" }
    }
  },
  { $sort: { posts_count: -1 } },
  {
    $project: {
      _id: 0,
      category_name: 1,
      posts_count: 1,
      total_views: 1,
      avg_likes: { $round: ["$avg_likes", 2] }
    }
  }
]);

// Статистика коментарів
db.posts.aggregate([
  { $match: { status: "published" } },
  {
    $project: {
      title: 1,
      author: 1,
      comments_count: "$statistics.comments_count",
      views: "$statistics.views"
    }
  },
  {
    $group: {
      _id: null,
      total_posts: { $sum: 1 },
      total_comments: { $sum: "$comments_count" },
      avg_comments_per_post: { $avg: "$comments_count" },
      max_comments: { $max: "$comments_count" }
    }
  },
  {
    $project: {
      _id: 0,
      total_posts: 1,
      total_comments: 1,
      avg_comments_per_post: { $round: ["$avg_comments_per_post", 2] },
      max_comments: 1
    }
  }
]);

// Розподіл постів за тегами
db.posts.aggregate([
  { $match: { status: "published" } },
  { $unwind: "$tags" },
  {
    $group: {
      _id: "$tags",
      count: { $sum: 1 },
      avg_views: { $avg: "$statistics.views" }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      tag: "$_id",
      posts_count: "$count",
      avg_views: { $round: ["$avg_views", 0] }
    }
  }
]);