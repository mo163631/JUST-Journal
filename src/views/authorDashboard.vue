<template>
  <div class="author-dashboard">

    <!-- ======================= APP BAR ======================= -->
    <header class="appbar">
      <div class="appbar-container">

        <!-- Left Side: Tabs -->
        <nav class="tabs">
          <a href="#" class="tab home">Home</a>
          <a href="#" class="tab">Create New Research</a>
          <a href="#" class="tab">My Research</a>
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

    <!-- ======================= WELCOME HEADER ======================= -->
    <div class="welcome-box">
      <div class="welcome-content">
        <h2>Welcome, '{Author Name}', to JUST Journal</h2>
        <p>Please review our publication policies below</p>
        <!-- <div class="welcome-actions">
          <button class="btn-primary">
            <i class="fas fa-plus"></i> Create New Research
          </button>
          <button class="btn-secondary">
            <i class="fas fa-book"></i> View My Research
          </button>
        </div> -->
      </div>
      <div class="welcome-icon">
        <i class="fas fa-user-edit"></i>
      </div>
    </div>

    <!-- ======================= POLICIES SECTION ======================= -->
    <div class="policies-section">
      <h3 class="section-title">
        <i class="fas fa-file-alt"></i> Publication Policies
      </h3>
      
      <div class="policies-grid">
        <!-- General Policies Card -->
        <div class="policy-card">
          <div class="card-header">
            <!-- <h4>General Submission Policies</h4> -->
            <h4>There are several rules and conditions that researchers in scientific fields must follow and adhere to when they wish to write scientific papers and publish them in specialized scientific journals. Among the most important requirements for publication in peer-reviewed scientific journals are the following:</h4>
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

    <!-- ======================= STATS SECTION ======================= -->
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
</template>

<script>
export default {
  name: "AuthorDashboard",
};
</script>

<style scoped>
/* GENERAL PAGE LAYOUT */
.author-dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px;
  font-family: "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: #f8fafc;
  min-height: 100vh;
}

/* ==================== APP BAR ==================== */
.appbar {
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 12px 0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.appbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 30px;
}

.tab {
  font-size: 15px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 8px 0;
  position: relative;
}

.tab:hover {
  color: #1b396a;
}

/* .tab.active {
  color: #1b396a;
  font-weight: 600;
} */

.tab.home::after {
  content: '';
  position: absolute;
  bottom: -13px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #1b396a, #3b82f6);
  border-radius: 2px;
}

/* Right side: Notification + Avatar */
.appbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Bell Icon */
.notif-icon {
  font-size: 18px;
  color: #64748b;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.notif-icon:hover {
  color: #1b396a;
}

.notif-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

/* Avatar */
.user-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1b396a, #3b82f6);
  color: white;
  font-weight: bold;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  position: relative;
  transition: transform 0.3s;
}

.user-avatar:hover {
  transform: scale(1.05);
}

.user-avatar:hover .user-dropdown {
  display: block;
}

.user-dropdown {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  width: 180px;
  padding: 8px 0;
  margin-top: 10px;
  z-index: 10;
}

.user-dropdown a {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  color: #475569;
  font-size: 14px;
  transition: background 0.2s;
}

.user-dropdown a:hover {
  background: #f1f5f9;
  color: #1b396a;
}

.user-dropdown i {
  margin-right: 10px;
  width: 16px;
  text-align: center;
}

/* ==================== BREADCRUMB ==================== */
.breadcrumb {
  color: #64748b;
  margin: 20px 0 30px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.breadcrumb .current {
  color: #1b396a;
  font-weight: 500;
}

.breadcrumb i {
  font-size: 10px;
}

/* ==================== WELCOME TEXT ==================== */
.welcome-box {
  background: linear-gradient(135deg, #1b396a, #3b82f6);
  color: white;
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.welcome-content h2 {
  font-size: 28px;
  margin-bottom: 8px;
  font-weight: 600;
}

.welcome-content p {
  opacity: 0.9;
  margin-bottom: 20px;
  font-size: 16px;
}

.welcome-actions {
  display: flex;
  gap: 12px;
}

.btn-primary, .btn-secondary {
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.btn-primary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-primary:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.welcome-icon {
  font-size: 80px;
  opacity: 0.2;
}

/* ==================== POLICIES SECTION ==================== */
.policies-section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 22px;
  color: #1b396a;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title i {
  color: #3b82f6;
}

.policies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 24px;
}

.policy-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: transform 0.3s, box-shadow 0.3s;
}


.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.card-header h4 {
  font-size: 18px;
  color: #1b396a;
  margin: 0;
}

.card-header i {
  font-size: 24px;
  color: #3b82f6;
}

.policy-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.policy-list li {
  margin-bottom: 12px;
  padding-left: 20px;
  position: relative;
  color: #475569;
  line-height: 1.6;
}

.policy-list li::before {
  content: "•";
  color: #3b82f6;
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* ==================== STATS SECTION ==================== */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: transform 0.3s;
}

.stat-card:hover {
  transform: translateY(-3px);
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 10px;
  background: linear-gradient(135deg, #1b396a, #3b82f6);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.stat-content h4 {
  font-size: 24px;
  color: #1b396a;
  margin: 0 0 4px;
}

.stat-content p {
  color: #64748b;
  margin: 0;
  font-size: 14px;
}

/* ==================== RESPONSIVE DESIGN ==================== */
@media (max-width: 768px) {
  .author-dashboard {
    padding: 0 15px 30px;
  }
  
  .appbar-container {
    padding: 0 15px;
  }
  
  .tabs {
    gap: 15px;
  }
  
  .welcome-box {
    flex-direction: column;
    text-align: center;
    padding: 25px 20px;
  }
  
  .welcome-actions {
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .welcome-icon {
    margin-top: 20px;
    font-size: 60px;
  }
  
  .policies-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-section {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 480px) {
  .tabs {
    gap: 10px;
  }
  
  .tab {
    font-size: 14px;
  }
  
  .welcome-content h2 {
    font-size: 24px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .policy-card {
    padding: 20px 16px;
  }
}
</style>

<!-- Font Awesome for Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">