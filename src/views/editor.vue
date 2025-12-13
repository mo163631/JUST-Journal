<!-- <template>
  <div class="editor-dashboard">

    <header class="appbar">
      <div class="appbar-container">

        <nav class="tabs">
          <a href="#" class="tab home">Home</a>
          <a href="#" class="tab">View All Research</a>
          <a href="#" class="tab">Send Research for Review</a>
          <a href="#" class="tab">Final Decision</a>
          <a href="#" class="tab">Researcher Promotion</a>
          <a href="#" class="tab">Visitor Reviews</a>
        </nav>

        <div class="appbar-actions">
          <div class="notif-icon">
            <i class="fas fa-bell"></i>
            <span class="notif-badge">5</span>
          </div>
          <div class="user-avatar">E</div>
        </div>

      </div>
    </header>

    <div class="welcome-box">
      <div class="welcome-content">
        <h2>Welcome, Editor, to JUST Journal</h2>
        <p>You have the following main responsibilities:</p>
        <ul class="responsibilities-list">
          <li>Receive research submissions from publishers.</li>
          <li>Send research papers for peer review.</li>
          <li>Receive reviewers' decisions and comments on the research.</li>
          <li>Give final decisions on research submissions.</li>
          <li>Promote researchers to reviewers within the journal.</li>
        </ul>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "EditorDashboard",
};
</script> -->
<template>
  <div class="editor-dashboard">
    <!-- ==================== APP BAR ==================== -->
    <header class="appbar">
      <div class="appbar-container">
        <!-- Left Side: Tabs -->
        <nav class="tabs">
          <button
            class="tab"
            :class="{ active: activeTab === 'home' }"
            @click="activeTab = 'home'"
          >
            Home
          </button>

          <button
            class="tab"
            :class="{ active: activeTab === 'view' }"
            @click="activeTab = 'view'"
          >
            View All Research
          </button>

          <button
            class="tab"
            :class="{ active: activeTab === 'send' }"
            @click="activeTab = 'send'"
          >
            Send Research for Review
          </button>

          <button
            class="tab"
            :class="{ active: activeTab === 'final' }"
            @click="activeTab = 'final'"
          >
            Final Decision
          </button>

          <button
            class="tab"
            :class="{ active: activeTab === 'promotion' }"
            @click="activeTab = 'promotion'"
          >
            Researcher Promotion
          </button>

          <button
            class="tab"
            :class="{ active: activeTab === 'visitor' }"
            @click="activeTab = 'visitor'"
          >
            Visitor Reviews
          </button>
        </nav>

        <!-- Right Side -->
        <div class="appbar-actions">
          <div class="notif-icon">
            <i class="fas fa-bell"></i>
            <span class="notif-badge">5</span>
          </div>
          <div class="user-avatar">E</div>
        </div>
      </div>
    </header>

    <!-- ==================== HOME ==================== -->
    <div v-if="activeTab === 'home'" class="welcome-box">
      <div class="welcome-content">
        <h2>Welcome, Editor, to JUST Journal</h2>
        <p>You have the following main responsibilities:</p>
        <ul class="responsibilities-list">
          <li>Receive research submissions from publishers.</li>
          <li>Send research papers for peer review.</li>
          <li>Receive reviewers' decisions and comments on the research.</li>
          <li>Give final decisions on research submissions.</li>
          <li>Promote researchers to reviewers within the journal.</li>
        </ul>
      </div>
    </div>

    <!-- ==================== SEND FOR REVIEW ==================== -->
    <SendForReview v-if="activeTab === 'send'" />

    <!-- ==================== PLACEHOLDERS ==================== -->
    <div v-if="activeTab === 'view'">View All Research</div>
    <FinalDecision v-if="activeTab === 'final'" />
    <ResearcherPromotion v-if="activeTab === 'promotion'" />
    <div v-if="activeTab === 'visitor'">Visitor Reviews</div>
  </div>
</template>

<script>
import SendForReview from "@/components/editor/SendResearchForReview.vue";
import FinalDecision from "@/components/editor/FinalDecision.vue";
import ResearcherPromotion from "@/components/editor/ResearcherPromotion.vue";

export default {
  name: "EditorDashboard",
  components: {
    SendForReview,
    FinalDecision,
    ResearcherPromotion,
  },
  data() {
    return {
      activeTab: "home",
    };
  },
};
</script>

<style scoped>
/* ===== Reset & Base ===== */
body,
html {
  margin: 0;
  padding: 0;
  font-family: "Arial", sans-serif;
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
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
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
  flex-wrap: wrap;
  gap: 15px;
}

.tab {
  /* color: #fff; */
  text-decoration: none;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 5px;
  transition: background 0.3s;
}

.tab:hover {
  background: rgba(255, 255, 255, 0.2);
}

.tab.home {
  font-weight: bold;
}

/* AppBar Actions */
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
  background: #ff5722;
  color: #fff;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 5px;
  border-radius: 50%;
}

.user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #ff5722;
  color: #fff;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

/* ===== Welcome Box ===== */
.welcome-box {
  max-width: 1200px;
  margin: 20px auto;
  background: #fff;
  padding: 25px 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.welcome-content h2 {
  margin: 0 0 10px;
  font-size: 22px;
  color: #1b396a;
}

.welcome-content p {
  margin: 0 0 15px;
  color: #555;
}

/* Responsibilities List */
.responsibilities-list {
  padding-left: 20px;
  list-style: disc;
  line-height: 1.6;
  color: #333;
}

.responsibilities-list li {
  margin-bottom: 8px;
}

/* ===== Responsive adjustments ===== */
@media screen and (max-width: 900px) {
  .tabs {
    flex-direction: column;
  }
  .welcome-box {
    padding: 20px;
  }
}
</style>

<!-- Font Awesome for Icons -->
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
/>
