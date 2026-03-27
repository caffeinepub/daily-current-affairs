import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Category = {
    #Politics;
    #Sports;
    #Science;
    #Technology;
    #World;
    #Analysis;
  };

  module Category {
    public func toText(category : Category) : Text {
      switch (category) {
        case (#Politics) { "Politics" };
        case (#Sports) { "Sports" };
        case (#Science) { "Science" };
        case (#Technology) { "Technology" };
        case (#World) { "World" };
        case (#Analysis) { "Analysis" };
      };
    };
  };

  type Article = {
    var title : Text;
    var excerpt : Text;
    var body : Text;
    var category : Category;
    var author : Text;
    var imageUrl : Text;
    var publishedAt : Time.Time;
    var readTime : Nat;
    var featured : Bool;
    var viewCount : Nat;
  };

  module Article {
    public func compare(article1 : Article, article2 : Article) : Order.Order {
      Int.compare(article2.publishedAt, article1.publishedAt);
    };
  };

  func compareByRenderedArticle(article1 : RenderedArticle, article2 : RenderedArticle) : Order.Order {
    Int.compare(article2.publishedAt, article1.publishedAt);
  };

  type RenderedArticle = {
    id : Nat;
    title : Text;
    excerpt : Text;
    body : Text;
    category : Text;
    author : Text;
    imageUrl : Text;
    publishedAt : Time.Time;
    readTime : Nat;
    featured : Bool;
    viewCount : Nat;
  };

  type RenderedInputArticle = {
    title : Text;
    excerpt : Text;
    body : Text;
    category : Text;
    author : Text;
    imageUrl : Text;
    readTime : Nat;
    featured : Bool;
  };

  func renderArticle(id : Nat, article : Article) : RenderedArticle {
    {
      id;
      title = article.title;
      excerpt = article.excerpt;
      body = article.body;
      category = Category.toText(article.category);
      author = article.author;
      imageUrl = article.imageUrl;
      publishedAt = article.publishedAt;
      readTime = article.readTime;
      featured = article.featured;
      viewCount = article.viewCount;
    };
  };

  let articles = Map.empty<Nat, Article>();
  var nextId = 1;

  func getArticleInternal(id : Nat) : Article {
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) { article };
    };
  };

  // Queries

  public query ({ caller }) func listAllArticles() : async [RenderedArticle] {
    articles.entries().map(func((id, article)) { renderArticle(id, article) }).toArray().sort(compareByRenderedArticle);
  };

  public query ({ caller }) func listArticlesByCategory(category : Text) : async [RenderedArticle] {
    articles.entries()
      .filter(
        func((_, article)) { Category.toText(article.category) == category }
      )
      .map(func((id, article)) { renderArticle(id, article) }).toArray().sort(compareByRenderedArticle);
  };

  public shared ({ caller }) func getArticle(id : Nat) : async RenderedArticle {
    let article = getArticleInternal(id);
    article.viewCount += 1;
    renderArticle(id, article);
  };

  public query ({ caller }) func getFeaturedArticle() : async ?RenderedArticle {
    let featured = articles.entries().find(func((_, article)) { article.featured });
    switch (featured) {
      case (null) { null };
      case (?(id, article)) { ?renderArticle(id, article) };
    };
  };

  // Mutations

  public shared ({ caller }) func addArticle(input : RenderedInputArticle) : async Nat {
    if (input.featured) {
      for ((_, article) in articles.entries()) {
        article.featured := false;
      };
    };
    let article : Article = {
      var title = input.title;
      var excerpt = input.excerpt;
      var body = input.body;
      var category = switch (input.category) {
        case ("Politics") { #Politics };
        case ("Sports") { #Sports };
        case ("Science") { #Science };
        case ("Technology") { #Technology };
        case ("World") { #World };
        case ("Analysis") { #Analysis };
        case (_) { #World };
      };
      var author = input.author;
      var imageUrl = input.imageUrl;
      var publishedAt = Time.now();
      var readTime = input.readTime;
      var featured = input.featured;
      var viewCount = 0;
    };
    articles.add(nextId, article);
    let currentId = nextId;
    nextId += 1;
    currentId;
  };

  public shared ({ caller }) func updateArticle(id : Nat, input : RenderedInputArticle) : async () {
    let article = getArticleInternal(id);
    if (input.featured) {
      for ((id, otherArticle) in articles.entries()) {
        if (id != id) {
          otherArticle.featured := false;
        };
      };
    };
    article.title := input.title;
    article.excerpt := input.excerpt;
    article.body := input.body;
    article.category := switch (input.category) {
      case ("Politics") { #Politics };
      case ("Sports") { #Sports };
      case ("Science") { #Science };
      case ("Technology") { #Technology };
      case ("World") { #World };
      case ("Analysis") { #Analysis };
      case (_) { #World };
    };
    article.author := input.author;
    article.imageUrl := input.imageUrl;
    article.readTime := input.readTime;
    article.featured := input.featured;
  };

  public shared ({ caller }) func deleteArticle(id : Nat) : async () {
    if (not articles.containsKey(id)) { Runtime.trap("Article not found") };
    articles.remove(id);
  };

  // Seed with sample articles
  system func preupgrade() { };

  system func postupgrade() {
    articles.clear();
    nextId := 1;

    let sampleArticles : [RenderedInputArticle] = [
      {
        title = "Political Turmoil in Government";
        excerpt = "A deep dive into current political issues.";
        body = "Long article body about politics...";
        category = "Politics";
        author = "John Doe";
        imageUrl = "https://example.com/politics.jpg";
        readTime = 5;
        featured = true;
      },
      {
        title = "Latest Football Match Results";
        excerpt = "Summary of the latest football games.";
        body = "All about sports events...";
        category = "Sports";
        author = "Jane Smith";
        imageUrl = "https://example.com/sports.jpg";
        readTime = 3;
        featured = false;
      },
      {
        title = "New Scientific Discovery";
        excerpt = "Scientists have made a breakthrough.";
        body = "Details about science...";
        category = "Science";
        author = "Alice Brown";
        imageUrl = "https://example.com/science.jpg";
        readTime = 4;
        featured = false;
      },
      {
        title = "Tech Advances in AI";
        excerpt = "How AI is changing the world.";
        body = "Tech focused article...";
        category = "Technology";
        author = "Bob White";
        imageUrl = "https://example.com/tech.jpg";
        readTime = 6;
        featured = false;
      },
      {
        title = "Global Economic Shifts";
        excerpt = "An overview of current economic trends.";
        body = "World news article...";
        category = "World";
        author = "Paul Green";
        imageUrl = "https://example.com/world.jpg";
        readTime = 5;
        featured = false;
      },
      {
        title = "In-Depth Analysis: Market Trends";
        excerpt = "Experts weigh in on market trends.";
        body = "Analysis article body...";
        category = "Analysis";
        author = "Sarah Black";
        imageUrl = "https://example.com/analysis.jpg";
        readTime = 8;
        featured = false;
      },
      {
        title = "Health Benefits of Sports";
        excerpt = "Why sports are important for health.";
        body = "Sports and health article...";
        category = "Sports";
        author = "David Blue";
        imageUrl = "https://example.com/health.jpg";
        readTime = 4;
        featured = false;
      },
      {
        title = "Political Campaign Strategies";
        excerpt = "The latest strategies in politics.";
        body = "Political analysis article...";
        category = "Politics";
        author = "Laura Red";
        imageUrl = "https://example.com/campaign.jpg";
        readTime = 7;
        featured = false;
      },
    ];

    let currentTime = Time.now();
    var i = 0;
    for (input in sampleArticles.values()) {
      let article : Article = {
        var title = input.title;
        var excerpt = input.excerpt;
        var body = input.body;
        var category = switch (input.category) {
          case ("Politics") { #Politics };
          case ("Sports") { #Sports };
          case ("Science") { #Science };
          case ("Technology") { #Technology };
          case ("World") { #World };
          case ("Analysis") { #Analysis };
          case (_) { #World };
        };
        var author = input.author;
        var imageUrl = input.imageUrl;
        var publishedAt = currentTime - (i * 1000000000);
        var readTime = input.readTime;
        var featured = input.featured;
        var viewCount = 0;
      };
      articles.add(nextId, article);
      nextId += 1;
      i += 1;
    };
  };
};
