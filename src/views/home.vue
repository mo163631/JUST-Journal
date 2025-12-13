<template>
  <div class="home">
    <Navbar />
    <!-- ================= HERO SECTION ================= -->
    <section class="hero">
      <div class="hero-content">
        <h2>Welcome to JUST Journal</h2>
        <p>
          A leading scientific platform dedicated to publishing high-quality
          academic research across diverse disciplines. We aim to advance global
          knowledge through transparent, peer-reviewed, and innovative
          scientific work.
        </p>

        <!-- <router-link to="/research" class="hero-btn"
          >Explore Research</router-link
        > -->
      </div>
    </section>

    <!-- ================= RECENT RESEARCH ================= -->
    <section class="research">
      <div class="section-header">
        <h3>Recently Published Research</h3>
        <p>Explore the latest scientific findings</p>
      </div>

      <div class="cards">
        <div
          class="research-card"
          v-for="(item, index) in recentResearch"
          :key="index"
        >
          <div class="card-header">
            <span class="category">{{ item.category }}</span>
          </div>

          <h4 class="card-title">{{ item.title }}</h4>
          <p class="card-description">{{ item.description }}</p>

          <div class="card-author">
            <div class="avatar">{{ item.author.charAt(0) }}</div>
            <div>
              <strong>{{ item.author }}</strong>
              <span class="institution">{{ item.institution }}</span>
            </div>
          </div>

          <div class="card-footer">
            <span class="date">{{ item.date }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= STATISTICS SECTION ================= -->
    <section class="stats">
      <div class="stats-container">
        <div class="stat-item">
          <div class="stat-number">{{ stats.papers }}+</div>
          <div class="stat-label">Published Papers</div>
        </div>

        <div class="stat-item">
          <div class="stat-number">{{ stats.authors }}+</div>
          <div class="stat-label">Authors</div>
        </div>

        <div class="stat-item">
          <div class="stat-number">{{ stats.reviewers }}+</div>
          <div class="stat-label">Reviewers</div>
        </div>

        <div class="stat-item">
          <div class="stat-number">{{ stats.countries }}+</div>
          <div class="stat-label">Countries</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Navbar from "@/components/navbar.vue";
export default {
  name: "HomePage",
  components: {
    Navbar,
  },
  data() {
    return {
      recentResearch: [
        {
          title: "The Impact of Artificial Intelligence on Modern Education",
          description:
            "Exploring how AI technologies are transforming learning methodologies and educational outcomes.",
          author: "Dr. Ahmed Mohamed",
          institution: "Stanford University",
          date: "Jan 15, 2024",
          category: "AI & Education",
        },
        {
          title: "Blockchain Security in Financial Transactions",
          description:
            "Comprehensive analysis of blockchain applications in secure financial systems.",
          author: "Dr. Sarah Johnson",
          institution: "MIT",
          date: "Jan 12, 2024",
          category: "Blockchain",
        },
        {
          title: "Deep Learning Applications in Medical Imaging",
          description:
            "Revolutionary approaches in medical diagnosis using advanced deep learning algorithms.",
          author: "Dr. Maria Garcia",
          institution: "Johns Hopkins",
          date: "Jan 10, 2024",
          category: "Medical AI",
        },
        {
          title: "Deep Learning Applications in Medical Imaging",
          description:
            "Revolutionary approaches in medical diagnosis using advanced deep learning algorithms.",
          author: "Dr. Maria Garcia",
          institution: "Johns Hopkins",
          date: "Jan 10, 2024",
          category: "Medical AI",
        },
        {
          title: "Deep Learning Applications in Medical Imaging",
          description:
            "Revolutionary approaches in medical diagnosis using advanced deep learning algorithms.",
          author: "Dr. Maria Garcia",
          institution: "Johns Hopkins",
          date: "Jan 10, 2024",
          category: "Medical AI",
        },
      ],

      stats: {
        papers: 1250,
        authors: 850,
        reviewers: 320,
        countries: 65,
      },
    };
  },
};
</script>
<style>
/* ================= GLOBAL STYLES ================= */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Segoe UI", Roboto, sans-serif;
}

body {
  background: #f5f6fa;
  color: #222;
}

a {
  text-decoration: none;
  color: inherit;
}
/* ================= HERO SECTION ================= */
.hero {
  background: linear-gradient(to right, #eef3fc, #ffffff);
  padding: 20px 20px;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

.hero-content {
  max-width: 900px;
  margin: auto;
}

.hero h2 {
  font-size: 40px;
  color: #1b396a;
  margin-bottom: 15px;
}

.hero p {
  font-size: 18px;
  color: #444;
  line-height: 1.7;
  margin-bottom: 25px;
}

.hero-btn {
  background: #1b396a;
  color: white;
  padding: 12px 22px;
  border-radius: 6px;
  font-size: 16px;
  transition: 0.3s;
}

.hero-btn:hover {
  background: #152e55;
}

/* ================= RESEARCH SECTION ================= */
.research {
  padding: 20px 20px;
  max-width: 1400px;
  margin: auto;
}

.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-header h3 {
  font-size: 28px;
  color: #1b396a;
  margin-bottom: 5px;
}

.section-header p {
  color: #666;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 25px;
}

.research-card {
  background: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  transition: 0.3s;
  border: 1px solid #e8e8e8;
}

.research-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.category {
  background: #1b396a;
  color: white;
  padding: 5px 12px;
  border-radius: 5px;
  font-size: 12px;
  display: inline-block;
  margin-bottom: 10px;
}

.card-title {
  font-size: 20px;
  color: #222;
  margin: 10px 0;
}

.card-description {
  color: #555;
  margin-bottom: 20px;
  line-height: 1.6;
}

.card-author {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
}

.avatar {
  background: #1b396a;
  color: white;
  font-weight: bold;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
}

.institution {
  display: block;
  font-size: 13px;
  color: #777;
}

.date {
  font-size: 13px;
  color: #666;
}

/* ================= STATISTICS ================= */
.stats {
  background: #1b396a;
  color: white;
  padding: 60px 0;
  margin-top: 60px;
}

.stats-container {
  display: flex;
  justify-content: center;
  gap: 70px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 36px;
  font-weight: bold;
}

.stat-label {
  font-size: 14px;
  opacity: 0.8;
  margin-top: 5px;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 900px) {
  .nav-links {
    display: none; /* يمكن لاحقاً إضافتها كقائمة جانبية Mobile Menu */
  }

  .search-box input {
    width: 120px;
  }

  .hero h2 {
    font-size: 30px;
  }
}
</style>
