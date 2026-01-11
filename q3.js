const user = {
  id: 1,
  name: "Aarav",
  address: {
    city: "Delhi",
    country: "India"
  },
  skills: ["JS", "React"]
};
// 1. Destructuring
const { name, address: { city } } = user;

// 2. Add skill (immutably)
const updatedSkills = [...user.skills, "Node"];

// 3. New user object
const updatedUser = {
  ...user,
  skills: updatedSkills,
  isActive: true
};
function addSkills(...skills) {
  return skills;
}

console.log(addSkills("JS", "React", "Node"));
console.log(updatedSkills);
console.log(updatedUser);