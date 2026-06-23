//we use it as fake database
 export const users = [
  {
    id: "1",
    name: "Amina Student",
    email: "student@example.com",
    password: "student123",
    role: "student",
    image: "https://api.dicebear.com/8.x/initials/svg?seed=Amina%20Student"
  },
  {
    id: "2",
    name: "Omid Instructor",
    email: "teacher@example.com",
    password: "teacher123",
    role: "teacher",
    image: "https://api.dicebear.com/8.x/initials/svg?seed=Omid%20Instructor"
  }
];

export function findUserByEmail(email) {
  return users.find(
    (user) =>  user.email.toLowerCase() === email.toLowerCase() 
  )
}

