<template>
  <div class="send-review">

    <h3 class="section-title">Send Research for Review</h3>

    <!-- ================= RESEARCH TABLE ================= -->
    <table class="data-table">
      <thead>
        <tr>
          <th>Select Research</th>
          <th>Research Title</th>
          <th>Research Type</th>
          <th>Research Field</th>
          <th>Research Description</th>
          <th>Research Presentation</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="research in researches" :key="research.id">
          <td>
            <input
              type="radio"
              name="selectedResearch"
              :value="research.id"
              v-model="selectedResearch"
            />
          </td>
          <td>{{ research.title }}</td>
          <td>{{ research.type }}</td>
          <td>{{ research.field }}</td>
          <td>{{ research.description }}</td>
          <td>
            <a :href="research.file" target="_blank">View</a>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- ================= REVIEWER TABLE ================= -->
    <h3 class="section-title">Select Reviewer</h3>

    <table class="data-table">
      <thead>
        <tr>
          <th>Select Reviewer</th>
          <th>Reviewer Name</th>
          <th>Reviewer’s Certificate</th>
          <th>Reviewer’s Workplace</th>
          <th>Reviewer’s Email</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="reviewer in reviewers" :key="reviewer.id">
          <td>
            <input
              type="radio"
              name="selectedReviewer"
              :value="reviewer.id"
              v-model="selectedReviewer"
            />
          </td>
          <td>{{ reviewer.name }}</td>
          <td>{{ reviewer.certificate }}</td>
          <td>{{ reviewer.workplace }}</td>
          <td>{{ reviewer.email }}</td>
        </tr>
      </tbody>
    </table>

    <!-- ================= SUBMIT ================= -->
    <div class="submit-box">
      <button class="btn-primary" @click="submitForReview">
        Submit
      </button>
    </div>

  </div>
</template>

<script>
export default {
  name: "SendResearchForReview",
  data() {
    return {
      selectedResearch: null,
      selectedReviewer: null,

      // بيانات تجريبية
      researches: [
        {
          id: 1,
          title: "AI in Education",
          type: "Scientific",
          field: "Computer Science",
          description: "Study about AI usage in education",
          file: "#",
        },
        {
          id: 2,
          title: "Renewable Energy",
          type: "Review",
          field: "Engineering",
          description: "Renewable energy sources",
          file: "#",
        },
      ],

      reviewers: [
        {
          id: 1,
          name: "Dr. Ahmed Ali",
          certificate: "PhD",
          workplace: "JUST University",
          email: "ahmed@just.edu",
        },
        {
          id: 2,
          name: "Dr. Sara Hassan",
          certificate: "PhD",
          workplace: "Tech University",
          email: "sara@tech.edu",
        },
      ],
    };
  },
  methods: {
    submitForReview() {
      if (!this.selectedResearch || !this.selectedReviewer) {
        alert("Please select both research and reviewer");
        return;
      }

      alert(
        `Research ID ${this.selectedResearch} sent to Reviewer ID ${this.selectedReviewer}`
      );

      // هنا لاحقًا تربطه مع API
    },
  },
};
</script>

<style scoped>
.send-review {
  margin-top: 30px;
}

.section-title {
  margin: 20px 0 10px;
  color: #1b396a;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.data-table th,
.data-table td {
  border: 1px solid #ccc;
  padding: 10px;
  text-align: center;
}

.data-table th {
  background: #f5f7fa;
  font-weight: 600;
}

.submit-box {
  text-align: left;
  margin-top: 15px;
}

.btn-primary {
  padding: 8px 20px;
  background: #1b396a;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>