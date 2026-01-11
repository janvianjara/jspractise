const visits = [
  "user1", "user2", "user1",
  "user3", "user2", "user4"
];

const uniqueUsers = [...new Set(visits)];
console.log(uniqueUsers);

const countObj = {};

for (let user of visits) {
  countObj[user] = (countObj[user] || 0) + 1;
}

console.log(countObj);

const countMap = new Map();

for (let user of visits) {
  countMap.set(user, (countMap.get(user) || 0) + 1);
}

console.log(countMap);