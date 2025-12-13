<!-- <template>
  <div class="final-decision">

    <h2 class="section-title">Final Decision</h2>

    <div class="card">
      <div class="row">
        <span class="label">Reviewer Name:</span>
        <span class="value">{{ decision.reviewerName }}</span>
      </div>

      <div class="row">
        <span class="label">Research Title:</span>
        <span class="value">{{ decision.researchTitle }}</span>
      </div>

      <div class="row">
        <span class="label">Research Description:</span>
        <p class="description">
          {{ decision.researchDescription }}
        </p>
      </div>
    </div>

    <div class="card">
      <h3>Reviewer Decision</h3>

      <div class="row">
        <span class="label">Decision:</span>
        <span
          class="badge"
          :class="decision.reviewerDecision === 'Accepted' ? 'accepted' : 'rejected'"
        >
          {{ decision.reviewerDecision }}
        </span>
      </div>

      <div class="row">
        <span class="label">Reviewer Notes:</span>
        <p class="description">
          {{ decision.reviewerNotes }}
        </p>
      </div>
    </div>

    <div class="card final-action">
      <h3>Final Editor Decision</h3>

      <div class="actions">
        <button class="btn publish" @click="publishResearch">
          Publish Research
        </button>

        <button class="btn reject" @click="rejectResearch">
          Reject Research
        </button>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "FinalDecision",
  data() {
    return {
      decision: {
        reviewerName: "Dr. Ahmed Ali",
        researchTitle: "Artificial Intelligence in Medical Diagnosis",
        researchDescription:
          "This research explores the use of AI models in improving medical diagnosis accuracy.",
        reviewerDecision: "Accepted", // Accepted | Rejected
        reviewerNotes:
          "The research is well-structured and scientifically sound. Minor revisions suggested.",
      },
    };
  },
  methods: {
    publishResearch() {
      alert("Research Published Successfully ✅");
      // هنا لاحقًا API call
    },
    rejectResearch() {
      alert("Research Rejected ❌");
      // هنا لاحقًا API call
    },
  },
};
</script>

<style scoped>
.final-decision {
  max-width: 900px;
  margin: 30px auto;
  font-family: Arial, sans-serif;
}

.section-title {
  margin-bottom: 20px;
  color: #1b396a;
}

.card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.row {
  margin-bottom: 12px;
}

.label {
  font-weight: bold;
  display: inline-block;
  width: 180px;
}

.value {
  color: #333;
}

.description {
  margin-top: 5px;
  color: #555;
}

.badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  color: #fff;
}

.badge.accepted {
  background: #28a745;
}

.badge.rejected {
  background: #dc3545;
}

.final-action .actions {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.btn.publish {
  background: #1b396a;
  color: #fff;
}

.btn.reject {
  background: #dc3545;
  color: #fff;
}
</style> -->
<template>
  <div class="final-decision">

    <h2 class="section-title">Final Decision</h2>

    <table class="decision-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Reviewer Name</th>
          <th>Research Title</th>
          <th>Description</th>
          <th>Reviewer Decision</th>
          <th>Final Decision</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in researches" :key="item.id">
          <td>{{ index + 1 }}</td>
          <td>{{ item.reviewerName }}</td>
          <td>{{ item.title }}</td>
          <td class="description">
            {{ item.description }}
          </td>
          <td>
            <span
              class="badge"
              :class="item.reviewerDecision === 'Accepted' ? 'accepted' : 'rejected'"
            >
              {{ item.reviewerDecision }}
            </span>
          </td>
          <td class="actions">
            <button
              class="btn publish"
              @click="publish(item.id)"
            >
              Publish
            </button>

            <button
              class="btn reject"
              @click="reject(item.id)"
            >
              Reject
            </button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script>
export default {
  name: "FinalDecision",
  data() {
    return {
      researches: [
        {
          id: 1,
          reviewerName: "Dr. Ahmed Ali",
          title: "AI in Medical Diagnosis",
          description:
            "Study on applying AI models to enhance diagnosis accuracy.",
          reviewerDecision: "Accepted",
        },
        {
          id: 2,
          reviewerName: "Dr. Sara Hassan",
          title: "Blockchain in Finance",
          description:
            "Analysis of blockchain applications in financial systems.",
          reviewerDecision: "Rejected",
        },
      ],
    };
  },
  methods: {
    publish(id) {
      alert(`Research ID ${id} published ✅`);
      // API call لاحقًا
    },
    reject(id) {
      alert(`Research ID ${id} rejected ❌`);
      // API call لاحقًا
    },
  },
};
</script>

<style scoped>
.final-decision {
  padding: 20px;
}

.section-title {
  margin-bottom: 20px;
  color: #1b396a;
}

/* ================= TABLE ================= */
.decision-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.decision-table th,
.decision-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
  vertical-align: top;
}

.decision-table th {
  background: #f4f6f9;
  font-weight: bold;
}

.description {
  max-width: 300px;
  font-size: 14px;
  color: #555;
}

/* ================= BADGES ================= */
.badge {
  padding: 6px 10px;
  border-radius: 14px;
  font-size: 13px;
  color: #fff;
}

.badge.accepted {
  background: #28a745;
}

.badge.rejected {
  background: #dc3545;
}

/* ================= ACTIONS ================= */
.actions {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 13px;
}

.btn.publish {
  background: #1b396a;
  color: #fff;
}

.btn.reject {
  background: #dc3545;
  color: #fff;
}
</style>
