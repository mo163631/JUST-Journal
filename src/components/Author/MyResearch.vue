<template>
  <div class="my-research">
    <h3>My Research</h3>

    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Type</th>
          <th>Field</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(research, index) in researches" :key="index">
          <td>{{ research.title }}</td>
          <td>{{ research.type }}</td>
          <td>{{ research.field }}</td>
          <td>{{ research.status }}</td>
          <td>
            <button @click="editResearch(index)">Edit</button>
            <button @click="deleteResearch(index)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "MyResearch",
  data() {
    return {
      researches: [
        { title: "Research 1", type: "Type A", field: "Field X", status: "Submitted" },
        { title: "Research 2", type: "Type B", field: "Field Y", status: "Under Review" },
        // يمكن إضافة بيانات تجريبية إضافية
      ],
    };
  },
  methods: {
    editResearch(index) {
      alert(`Edit research: ${this.researches[index].title}`);
      // هنا يمكن فتح فورم لتعديل البحث
    },
    deleteResearch(index) {
      if (confirm("Are you sure you want to delete this research?")) {
        this.researches.splice(index, 1);
      }
    },
  },
};
</script>

<style>
.my-research {
  margin-top: 20px;
}

.my-research table {
  width: 100%;
  border-collapse: collapse;
}

.my-research th,
.my-research td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

.my-research th {
  background-color: #f0f0f0;
}

.my-research button {
  margin-right: 5px;
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.my-research button:hover {
  opacity: 0.8;
}
</style>
