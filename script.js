// Array of tutor data
const tutors = [
  {
    name: "Alice Johnson",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    subjects: ["Math", "Physics"],
    rating: 4.8
  },
  {
    name: "John Smith",
    photo: "https://randomuser.me/api/portraits/men/46.jpg",
    subjects: ["Chemistry", "Biology"],
    rating: 4.5
  },
  {
    name: "Sophia Lee",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    subjects: ["English", "History"],
    rating: 4.9
  },
  {
    name: "Michael Brown",
    photo: "https://randomuser.me/api/portraits/men/65.jpg",
    subjects: ["Computer Science", "Math"],
    rating: 4.7
  }
];

// Function to render tutor cards
const tutorsSection = document.querySelector(".tutors");

tutors.forEach(tutor => {
  const card = document.createElement("div");
  card.classList.add("tutor-card");

  card.innerHTML = `
    <img src="${tutor.photo}" alt="${tutor.name}">
    <h3>${tutor.name}</h3>
    <p><strong>Subjects:</strong> ${tutor.subjects.join(", ")}</p>
    <p class="rating">⭐ ${tutor.rating}</p>
  `;

  tutorsSection.appendChild(card);
});
