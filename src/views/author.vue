<template>
  <div class="author-dashboard">

    <!-- ======================= APP BAR ======================= -->
    <header class="appbar">
      <div class="appbar-container">

        <!-- Left Side: Tabs -->
        <nav class="tabs">
          <button 
            :class="{ active: activeTab === 'home' }" 
            @click="activeTab = 'home'"
          >Home</button>

          <button 
            :class="{ active: activeTab === 'create' }" 
            @click="activeTab = 'create'"
          >Create New Research</button>

          <button 
            :class="{ active: activeTab === 'myResearch' }" 
            @click="activeTab = 'myResearch'"
          >My Research</button>
        </nav>

        <!-- Right Side: Icons -->
        <div class="appbar-actions">
          <!-- Notifications -->
          <div class="notif-icon">
            <i class="fas fa-bell">🔔</i>
            <span class="notif-badge">3</span>
          </div>

          <!-- User Avatar -->
          <div class="user-avatar">
            <span>A</span>
            <div class="user-dropdown">
              <a href="#"><i class="fas fa-user"></i> Profile</a>
              <a href="#"><i class="fas fa-cog"></i> Settings</a>
              <a href="#"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
          </div>
        </div>

      </div>
    </header>

    <!-- ======================= HOME SECTION ======================= -->
    <div v-if="activeTab === 'home'">
      <div class="welcome-box">
        <div class="welcome-content">
          <h2>Welcome, '{Author Name}', to JUST Journal</h2>
          <p>Please review our publication policies below</p>
        </div>
        <div class="welcome-icon">
          <i class="fas fa-user-edit"></i>
        </div>
      </div>

      <div class="policies-section">
        <h3 class="section-title">
          <i class="fas fa-file-alt"></i> Publication Policies
        </h3>
        <div class="policies-grid">
          <div class="policy-card">
            <div class="card-header">
              <h4>There are several rules and conditions that researchers in scientific fields must follow and adhere to when they wish to write scientific papers and publish them in specialized scientific journals.</h4>
              <i class="fas fa-clipboard-list"></i>
            </div>
            <ul class="policy-list">
              <li>The research paper must be complete and all its components must be coherent and well-structured.</li>
              <li>The submitted research must be relevant to the journal’s scope and comply with its guidelines for publication approval.</li>
              <li>The researcher must take full responsibility for all content, including data, information, and scientific facts included in the research.</li>
              <li>The allowed citation percentage must be respected, ensuring the originality of the idea and guaranteeing that the research is free from plagiarism or violations of academic and intellectual rights.</li>
              <li>The researcher must ensure that the paper has not been previously published and is not simultaneously submitted to another journal during the review period.</li>
              <li>All information in the research must be documented and referenced from credible and scientifically approved sources.</li>
              <li>The research must undergo thorough analysis and peer review by specialists and editors within the journal.</li>
              <li>Upon acceptance of the research, all publication and ownership rights are transferred to the journal.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-file-upload"></i>
          </div>
          <div class="stat-content">
            <h4>5</h4>
            <p>Submitted Papers</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-clock"></i>
          </div>
          <div class="stat-content">
            <h4>2</h4>
            <p>Under Review</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <div class="stat-content">
            <h4>3</h4>
            <p>Published</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ======================= CREATE NEW RESEARCH FORM ======================= -->
    <CreateResearch v-if="activeTab === 'create'" />

    <!-- ======================= MY RESEARCH SECTION ======================= -->
    <div v-if="activeTab === 'myResearch'">
      <MyResearch />
    </div>

  </div>
</template>

<script>
import CreateResearch from '@/components/Author/CreateResearch.vue';
import MyResearch from '@/components/Author/MyResearch.vue';

export default {
  name: "AuthorDashboard",
  components: {
    CreateResearch,
    MyResearch
  },
  data() {
    return {
      activeTab: 'home'
    };
  }
};
</script>

<!-- <script>
export default {
  name: "AuthorDashboard",
};
</script> -->

<style scoped>
/* ===== Reset & Base ===== */
body, html {
  margin: 0;
  padding: 0;
  font-family: 'Arial', sans-serif;
  background: #f9f9f9;
  color: #333;
}

/* ===== AppBar ===== */
.appbar {
  background: #1b396a;
  color: #fff;
  padding: 12px 20px;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.appbar-container {
  max-width: 1400px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 20px;
}

.tab {
  color: #fff;
  text-decoration: none;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 5px;
  transition: background 0.3s;
}

.tab:hover {
  background: rgba(255,255,255,0.2);
}

.tab.home {
  font-weight: bold;
}

/* Actions */
.appbar-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.notif-icon {
  position: relative;
  font-size: 18px;
  cursor: pointer;
}

.notif-badge {
  position: absolute;
  top: -5px;
  right: -8px;
  background: #FF5722;
  color: #fff;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 5px;
  border-radius: 50%;
}

.user-avatar {
  position: relative;
  cursor: pointer;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #FF5722;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
}

.user-avatar:hover .user-dropdown {
  display: block;
}

.user-dropdown {
  display: none;
  position: absolute;
  top: 45px;
  right: 0;
  background: #fff;
  color: #333;
  border-radius: 6px;
  min-width: 150px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  overflow: hidden;
}

.user-dropdown a {
  display: block;
  padding: 10px 15px;
  color: #333;
  text-decoration: none;
}

.user-dropdown a:hover {
  background: #f1f1f1;
}

/* ===== Welcome Box ===== */
.welcome-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  margin: 20px auto;
  max-width: 1200px;
  padding: 20px 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.welcome-content h2 {
  margin: 0 0 10px;
  font-size: 22px;
}

.welcome-content p {
  margin: 0;
  color: #555;
}

.welcome-icon {
  font-size: 50px;
  color: #1b396a;
}

/* ===== Policies Section ===== */
.policies-section {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  margin-bottom: 15px;
}

.policies-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.policy-card {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.policy-card .card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.policy-list {
  padding-left: 20px;
  margin: 0;
  list-style: disc;
}

.policy-list li {
  margin-bottom: 8px;
  line-height: 1.5;
}

/* ===== Stats Section ===== */
.stats-section {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.stat-card {
  flex: 1;
  min-width: 150px;
  background: #fff;
  padding: 15px 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.stat-icon {
  font-size: 28px;
  color: #1b396a;
  margin-bottom: 8px;
}

.stat-content h4 {
  margin: 0;
  font-size: 22px;
}

.stat-content p {
  margin: 5px 0 0;
  color: #555;
}

</style>

<!-- Font Awesome for Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">