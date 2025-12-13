<template>
  <div class="researcher-promotion">

    <h2 class="section-title">Researcher Promotion</h2>

    <table class="promotion-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Author Name</th>
          <th>Email</th>
          <th>Field</th>
          <th>Published Research</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(author, index) in authors" :key="author.id">
          <td>{{ index + 1 }}</td>
          <td>{{ author.name }}</td>
          <td>{{ author.email }}</td>
          <td>{{ author.field }}</td>
          <td>{{ author.published }}</td>
          <td>
            <span
              class="badge"
              :class="author.role === 'Reviewer' ? 'reviewer' : 'author'"
            >
              {{ author.role }}
            </span>
          </td>
          <td>
            <button
              class="btn promote"
              :disabled="author.role === 'Reviewer'"
              @click="promote(author)"
            >
              Promote to Reviewer
            </button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script>
export default {
  name: "ResearcherPromotion",
  data() {
    return {
      authors: [
        {
          id: 1,
          name: "Dr. Ahmed Ali",
          email: "ahmed@journal.com",
          field: "Artificial Intelligence",
          published: 5,
          role: "Author",
        },
        {
          id: 2,
          name: "Dr. Sara Hassan",
          email: "sara@journal.com",
          field: "Blockchain",
          published: 3,
          role: "Author",
        },
        {
          id: 3,
          name: "Dr. Omar Khaled",
          email: "omar@journal.com",
          field: "Data Science",
          published: 8,
          role: "Reviewer",
        },
      ],
    };
  },
  methods: {
    promote(author) {
      if (confirm(`Promote ${author.name} to Reviewer?`)) {
        author.role = "Reviewer";
        alert(`${author.name} is now a Reviewer ✅`);
        // لاحقًا: API call
      }
    },
  },
};
</script>

<style scoped>
.researcher-promotion {
  padding: 20px;
}

.section-title {
  margin-bottom: 20px;
  color: #1b396a;
}

/* ================= TABLE ================= */
.promotion-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.promotion-table th,
.promotion-table td {
  border: 1px solid #ddd;
  padding: 12px;
}

.promotion-table th {
  background: #f4f6f9;
  text-align: left;
}

/* ================= BADGES ================= */
.badge {
  padding: 6px 10px;
  border-radius: 14px;
  font-size: 13px;
  color: #fff;
}

.badge.author {
  background: #6c757d;
}

.badge.reviewer {
  background: #28a745;
}

/* ================= BUTTON ================= */
.btn.promote {
  padding: 6px 12px;
  background: #1b396a;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 13px;
}

.btn.promote:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
